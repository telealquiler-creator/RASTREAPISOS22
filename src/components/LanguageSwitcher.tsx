import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, RefreshCw, RotateCcw, Search, X } from 'lucide-react';
import {
  LanguageItem,
  applyGoogleTranslateLanguage,
  filterLanguages,
  getDefaultLanguageList,
  getLanguageMeta,
  getSavedPreferredLanguage,
  loadGoogleTranslateElement,
  mergeWithGoogleOptions,
  normalizeLanguageCode,
} from '../lib/googleTranslate';
import {
  applyKlingonDomTranslation,
  restoreKlingonDomTranslation,
} from '../lib/klingonTranslate';

function FlagBadge({
  flagCode,
  label,
  size = 'sm',
}: {
  flagCode: string | null;
  label: string;
  size?: 'xs' | 'sm' | 'md';
}) {
  const sizeClass =
    size === 'md'
      ? 'h-4 w-[22px] text-[11px]'
      : size === 'xs'
      ? 'h-[11px] w-[15px] text-[9px]'
      : 'h-3.5 w-[18px] text-[10px]';

  if (flagCode === 'klingon') {
    return (
      <span
        role="img"
        aria-label="Emblema de Klingon"
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[2px] bg-[#140507] shadow-[0_0_0_1px_rgba(6,20,61,0.28)] ${sizeClass}`}
      >
        <svg
          viewBox="0 0 24 18"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="24" height="18" fill="#140507" />
          <circle cx="12" cy="9.5" r="7.2" fill="#991b1b" />
          <circle cx="12" cy="9.5" r="6.4" fill="none" stroke="#f59e0b" strokeWidth="0.9" />
          {/* Iconic three-bladed Klingon trefoil crest */}
          <path
            d="M12 1.8 L13.7 8.4 L19.6 11.4 L13.2 10.6 L12 15.8 L10.8 10.6 L4.4 11.4 L10.3 8.4 Z"
            fill="#0b0b0f"
            stroke="#f8fafc"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  if (!flagCode) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-[2px] border border-[#cbd5e1] bg-[#eef2f6] text-[#475569] ${sizeClass}`}
      >
        <Globe className="h-3 w-3" />
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={`Bandera de ${label}`}
      className={`fi fi-${flagCode} shrink-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_rgba(6,20,61,0.14)] ${sizeClass}`}
      style={{ backgroundSize: 'cover', backgroundPosition: 'center' }}
    />
  );
}

export function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState<string>(() =>
    getSavedPreferredLanguage()
  );
  const [languages, setLanguages] = useState<LanguageItem[]>(() =>
    getDefaultLanguageList()
  );
  const [engineState, setEngineState] = useState<'loading' | 'ready' | 'error'>(
    'loading'
  );
  const [retryToken, setRetryToken] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Load Google Translate hidden widget and discover all available world languages
  useEffect(() => {
    setEngineState('loading');
    const cleanup = loadGoogleTranslateElement(
      (domOptions) => {
        const merged = mergeWithGoogleOptions(domOptions);
        setLanguages(merged);
        setEngineState('ready');
      },
      () => {
        setEngineState('error');
      }
    );
    return cleanup;
  }, [retryToken]);

  // Apply built-in Klingon dictionary immediately when restored from saved preference
  useEffect(() => {
    if (normalizeLanguageCode(selectedCode) === 'tlh') {
      applyKlingonDomTranslation();
    }
  }, [selectedCode]);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!open) return;
    const handlePointer = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('keydown', handleKey);
    const focusTimer = window.setTimeout(() => {
      searchRef.current?.focus();
    }, 30);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('keydown', handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const activeItem = useMemo(() => {
    const normalized = normalizeLanguageCode(selectedCode);
    return (
      languages.find((l) => normalizeLanguageCode(l.code) === normalized) ||
      getLanguageMeta(normalized)
    );
  }, [languages, selectedCode]);

  const filteredLanguages = useMemo(
    () => filterLanguages(languages, query),
    [languages, query]
  );

  const handleSelectLanguage = (item: LanguageItem) => {
    const normalized = normalizeLanguageCode(item.code);
    setSelectedCode(normalized);
    setFeedback(null);

    if (normalized === 'tlh') {
      const result = applyGoogleTranslateLanguage(item.code);
      setOpen(false);
      setQuery('');
      if (result === 'klingon-local') {
        applyKlingonDomTranslation();
        setFeedback(
          'tlhIngan Hol activado (diccionario integrado; Google Translate no incluye klingon).'
        );
        window.setTimeout(() => setFeedback(null), 5000);
      }
      return;
    }

    // Restore original Spanish DOM before applying Spanish or any Google Translate language
    restoreKlingonDomTranslation();
    const result = applyGoogleTranslateLanguage(item.code);
    setOpen(false);
    setQuery('');

    if (result === 'queued') {
      setFeedback('Aplicando traducción en cuanto cargue Google...');
      window.setTimeout(() => setFeedback(null), 3000);
    }
  };

  const isTranslated = normalizeLanguageCode(selectedCode) !== 'es';

  return (
    <div
      ref={wrapperRef}
      translate="no"
      className="notranslate relative shrink-0"
    >
      <button
        type="button"
        data-testid="language-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        title={`Cambiar idioma (actual: ${activeItem.label})`}
        aria-label={`Cambiar idioma de la web (actual: ${activeItem.label})`}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-9 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-lg border px-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2342] ${
          isTranslated
            ? 'border-[#7dd3fc] bg-[#e0f2fe] text-[#0c4a6e] hover:bg-[#bae6fd]'
            : 'border-[#d6dee8] bg-white text-[#0f2342] hover:border-[#ff4d36]'
        }`}
      >
        <FlagBadge flagCode={activeItem.flagCode} label={activeItem.label} size="md" />
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#475569] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {feedback && !open && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-[60] max-w-sm rounded-lg border border-[#7dd3fc] bg-[#06143d] px-3 py-2 text-[11.5px] font-semibold text-white shadow-xl"
        >
          {feedback}
        </div>
      )}

      {open && (
        <>
          {/* Mobile dimmed backdrop */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[#06143d]/45 sm:hidden"
            onClick={() => setOpen(false)}
          />

          <div
            role="dialog"
            aria-label="Seleccionar idioma de la web"
            data-testid="language-switcher-panel"
            className="fixed inset-x-3 top-14 z-50 flex max-h-[82vh] flex-col overflow-hidden rounded-xl bg-white text-[#0f2342] shadow-[0_18px_48px_rgba(6,20,61,0.28)] ring-1 ring-[#cbd5e1]/80 sm:inset-x-auto sm:left-1/2 sm:top-[60px] sm:max-h-[calc(100vh-72px)] sm:w-[min(98vw,1412px)] sm:-translate-x-1/2"
          >
            {/* Single compact navy header with inline search (no extra divider lines) */}
            <div className="flex flex-wrap items-center gap-2 bg-[#06143d] px-3 py-2 text-white sm:flex-nowrap">
              <div className="flex shrink-0 items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                <span className="text-xs font-extrabold whitespace-nowrap">
                  Seleccionar idioma
                </span>
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-[#e2e8f0] tabular-nums whitespace-nowrap">
                  {query.trim()
                    ? `${filteredLanguages.length} / ${languages.length}`
                    : `${languages.length} idiomas`}
                </span>
              </div>

              <div className="relative order-3 w-full sm:order-none sm:mx-2 sm:flex-1 sm:max-w-md">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]"
                  aria-hidden="true"
                />
                <input
                  ref={searchRef}
                  type="text"
                  role="searchbox"
                  data-testid="language-search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar idioma (inglés, árabe, catalán, klingon...)"
                  className="h-7 w-full rounded-md bg-white pl-8 pr-7 text-[11.5px] font-semibold text-[#06143d] placeholder:font-normal placeholder:text-[#64748b] focus:outline-2 focus:outline-[#38bdf8]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#64748b] hover:text-[#06143d]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="ml-auto flex shrink-0 items-center gap-1.5">
                {isTranslated && (
                  <button
                    type="button"
                    onClick={() => handleSelectLanguage(getLanguageMeta('es'))}
                    className="inline-flex h-7 items-center gap-1 rounded-md bg-white/15 px-2 text-[11px] font-bold text-white transition-colors hover:bg-white/25 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Español (original)</span>
                    <span className="sm:hidden">Español</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar selector de idiomas"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#cbd5e1] transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {engineState === 'error' && (
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fffbeb] px-3 py-1.5 text-[11px] font-semibold text-[#92400e]">
                <span>
                  No se pudo cargar Google Translate en este momento (puede haber un bloqueador o corte de red).
                </span>
                <button
                  type="button"
                  onClick={() => setRetryToken((t) => t + 1)}
                  className="inline-flex h-6 items-center gap-1 rounded bg-[#d97706] px-2 text-[10px] font-bold text-white hover:bg-[#b45309]"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>Reintentar</span>
                </button>
              </div>
            )}

            {engineState === 'loading' && (
              <div className="bg-[#f8fafc] px-3 py-1 text-[10.5px] font-medium text-[#64748b]">
                Sincronizando todos los idiomas de Google Translate...
              </div>
            )}

            {/* Full world languages compact grid — fits all 249 languages on desktop without scroll */}
            <div className="min-h-0 flex-1 overflow-y-auto px-2 py-1.5 lg:overflow-visible">
              {filteredLanguages.length === 0 ? (
                <div className="py-6 text-center text-xs font-semibold text-[#64748b]">
                  No se encontraron idiomas para «{query}».
                </div>
              ) : (
                <div
                  role="listbox"
                  aria-label="Lista de todos los idiomas con bandera"
                  className="grid grid-cols-2 gap-x-1 gap-y-0 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 xl:grid-cols-12"
                >
                  {filteredLanguages.map((item) => {
                    const active =
                      normalizeLanguageCode(item.code) ===
                      normalizeLanguageCode(selectedCode);
                    return (
                      <button
                        key={item.code}
                        role="option"
                        aria-selected={active}
                        type="button"
                        title={item.label}
                        data-lang-code={item.code}
                        onClick={() => handleSelectLanguage(item)}
                        className={`flex h-[22px] w-full items-center gap-1 rounded px-1 text-left text-[10.5px] leading-none transition-colors ${
                          active
                            ? 'bg-[#e0f2fe] font-extrabold text-[#0c4a6e] ring-1 ring-[#0073b7]/40'
                            : 'font-medium text-[#0f2342] hover:bg-[#eff6ff] hover:text-[#005a91]'
                        }`}
                      >
                        <FlagBadge
                          flagCode={item.flagCode}
                          label={item.label}
                          size="xs"
                        />
                        <span className="min-w-0 flex-1 truncate">
                          {item.label}
                        </span>
                        {active && (
                          <Check
                            className="h-3 w-3 shrink-0 text-[#0073b7]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#f8fafc] px-3 py-1 text-[10px] font-medium text-[#64748b]">
              <span>
                Google Translate · Klingon (tlhIngan Hol) con diccionario integrado de RastreaPisos.
              </span>
              <span className="font-semibold text-[#475569]">
                Actual: {activeItem.label}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
