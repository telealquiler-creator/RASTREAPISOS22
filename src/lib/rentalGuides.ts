export type RentalGuideId =
  | 'anti-estafa'
  | 'documentos'
  | 'encontrar-habitacion'
  | 'motivos-rechazo'
  | 'cuanto-ganar';

export interface GuidePoint {
  title: string;
  detail: string;
  tag?: string;
}

export interface GuideChecklistItem {
  id: string;
  label: string;
  hint?: string;
}

export interface GuideCopyScript {
  id: string;
  title: string;
  context: string;
  text: string;
}

export interface GuideComparisonRow {
  problem: string;
  solution: string;
}

export interface RentalGuide {
  id: RentalGuideId;
  buttonLabel: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readingTime: string;
  accent: 'amber' | 'blue' | 'emerald' | 'coral' | 'violet';
  keyRule: string;
  sections: {
    heading: string;
    points: GuidePoint[];
  }[];
  comparisons?: {
    heading: string;
    rows: GuideComparisonRow[];
  };
  scripts: GuideCopyScript[];
  checklistTitle: string;
  checklist: GuideChecklistItem[];
}

export const GUIDE_CHECKS_STORAGE_KEY = 'rastreapisos_guide_checks_v1';

export const RENTAL_GUIDES: readonly RentalGuide[] = [
  {
    id: 'anti-estafa',
    buttonLabel: '¡VER GUÍA PARA ALQUILAR SIN QUE TE ESTAFEN!',
    shortTitle: 'Evitar estafas',
    title: 'Guía para alquilar sin que te estafen',
    subtitle:
      'Reglas claras de calle para detectar anuncios falsos, reservas trampa y cobros adelantados en menos de 2 minutos.',
    readingTime: '3 min',
    accent: 'amber',
    keyRule:
      'Regla de oro: nunca envíes ni 1 € (ni Bizum, ni fianza, ni "reserva reembolsable") antes de entrar físicamente al piso, ver la habitación y comprobar quién es el propietario.',
    sections: [
      {
        heading: 'Las 5 señales rojas que delatan una estafa',
        points: [
          {
            title: 'Precio demasiado bueno para el barrio',
            detail:
              'Si en la misma zona todo cuesta 450–550 € y un piso reformado sale a 290 € con gastos incluidos, desconfía antes de escribir.',
            tag: 'Alerta alta',
          },
          {
            title: 'Propietario "en el extranjero" que usa intermediarios raros',
            detail:
              'La historia típica: "Estoy trabajando en Londres/Alemania y te envío las llaves por Airbnb, Booking o mensajería si pagas antes". Es 100 % estafa.',
            tag: 'Muy común',
          },
          {
            title: 'Te meten prisa para pagar "hoy mismo"',
            detail:
              'Frases como "hay 6 personas detrás esperando para hacer el Bizum ahora" buscan que actúes sin comprobar nada.',
          },
          {
            title: 'Te piden foto del DNI sin haber visitado el piso',
            detail:
              'Los estafadores usan DNI reales robados de otras víctimas para engañar a la siguiente. Si mandas el tuyo antes de tiempo, marca encima "SOLO PARA ALQUILER PISO" y la fecha.',
          },
          {
            title: 'Fotos de revista sin detalles reales ni calle',
            detail:
              'Suelen ser imágenes sacadas de pisos turísticos. Si dudas, pregunta algo concreto que no salga en la foto (orientación, tipo de calentador o ruido de la calle).',
          },
        ],
      },
      {
        heading: 'Cómo comprobar en 60 segundos que el anuncio es real',
        points: [
          {
            title: 'Pide videollamada rápida desde dentro de la habitación',
            detail:
              'Quien tiene el piso real puede enseñarte el balcón, la cocina y la cerradura en 30 segundos. Quien estafa pondrá excusas.',
          },
          {
            title: 'Comprueba la titularidad antes de firmar y pagar',
            detail:
              'En un alquiler serio puedes pedir ver un recibo de IBI/comunidad o una Nota Simple (cuesta menos de 10 € en registradores.org) para confirmar que el nombre del contrato coincide con el dueño.',
          },
          {
            title: 'Paga siempre con rastro bancario',
            detail:
              'Transferencia bancaria indicando concepto ("Fianza habitación calle X + mes") o recibo firmado en el acto. Nunca tarjetas regalo, Western Union ni criptomonedas.',
          },
          {
            title: 'Fotografía todo al entrar',
            detail:
              'Haz un vídeo y fotos de paredes, colchón, grifos, electrodomésticos y contadores el mismo día que te entregan las llaves para proteger tu fianza.',
          },
        ],
      },
    ],
    scripts: [
      {
        id: 'anti-estafa-reserva',
        title: 'Respuesta si te piden dinero antes de ver el piso',
        context: 'Corta el intento de estafa con educación y firmeza.',
        text: 'Hola, gracias por responder. Por política personal no realizo ninguna reserva ni envío dinero antes de visitar la habitación en persona y revisar el contrato. Si te parece bien, coordinamos una visita esta semana y lo cerramos allí mismo. ¡Gracias!',
      },
      {
        id: 'anti-estafa-dni',
        title: 'Respuesta si te piden foto del DNI demasiado pronto',
        context: 'Protege tu documentación antes de conocer al dueño.',
        text: 'Hola, prefiero mostrarte mi documentación en persona el día de la visita o enviarte una copia con marca de agua una vez confirmemos el contrato. Si quieres te cuento ahora mismo mi situación laboral y solvencia. ¿Qué día te viene bien enseñarla?',
      },
    ],
    checklistTitle: 'Checklist antes de pagar un solo euro',
    checklist: [
      {
        id: 'as-1',
        label: 'He entrado físicamente al piso y comprobado que la llave abre',
      },
      {
        id: 'as-2',
        label: 'He verificado que el dueño/arrendador coincide con el contrato',
        hint: 'DNI visible y, si es piso completo, Nota Simple o recibo de IBI.',
      },
      {
        id: 'as-3',
        label: 'El contrato incluye precio, fianza, gastos, duración y condiciones de salida',
      },
      {
        id: 'as-4',
        label: 'Tengo comprobante bancario o recibo firmado del pago',
      },
      {
        id: 'as-5',
        label: 'He hecho fotos/vídeo del estado de la habitación y contadores',
      },
    ],
  },
  {
    id: 'documentos',
    buttonLabel: '¡VER GUÍA DOCUMENTOS QUE TE PIDE EL PROPIETARIO!',
    shortTitle: 'Documentos',
    title: 'Guía de documentos que te pide el propietario',
    subtitle:
      'Prepara tu "Carpeta de Inquilino" en un solo PDF para responder en 10 segundos y adelantarte al resto de candidatos.',
    readingTime: '2 min',
    accent: 'blue',
    keyRule:
      'Truco ganador: lleva un único PDF ligero (menos de 5 MB) con portada de 4 líneas y tus papeles con marca de agua. Los propietarios eligen antes a quien les facilita la vida.',
    sections: [
      {
        heading: 'Según tu perfil, esto es lo que suelen pedir',
        points: [
          {
            title: 'Trabajador/a por cuenta ajena',
            detail:
              'DNI/NIE, contrato de trabajo indefinido (o temporal con antigüedad), 2–3 últimas nóminas y, a veces, vida laboral actualizada.',
            tag: 'Perfil más rápido',
          },
          {
            title: 'Autónomo/a',
            detail:
              'DNI/NIE, última Declaración de la Renta (Modelo 100), últimos trimestres de IVA/IRPF (303/130) y certificado de estar al corriente con Hacienda.',
          },
          {
            title: 'Estudiante o primer trabajo',
            detail:
              'Matrícula del curso o carta de admisión, DNI/NIE y aval solidario de padres/tutores (con sus 2–3 últimas nóminas) o justificante de beca/ahorros.',
            tag: 'Con aval',
          },
          {
            title: 'Extranjero/a sin nómina española aún',
            detail:
              'Pasaporte/NIE, carta de oferta laboral o contrato en origen traducido, extracto de ahorros suficientes y referencias de alquiler anterior si las tienes.',
          },
        ],
      },
      {
        heading: 'Trucos para proteger tus documentos al enviarlos',
        points: [
          {
            title: 'Pon siempre una marca de agua en el DNI',
            detail:
              'Escribe en diagonal sobre la imagen: "Solo alquiler calle X · 29/12/2026" y ponla en blanco y negro. Así nadie puede reutilizar tu documento.',
          },
          {
            title: 'No envíes 9 fotos sueltas por WhatsApp',
            detail:
              'Un PDF llamado "Candidatura_TuNombre.pdf" transmite seriedad, orden y estabilidad desde el primer segundo.',
          },
          {
            title: 'Añade un mini resumen al principio del PDF',
            detail:
              'Nombre, edad, profesión, ingresos aproximados, no fumador/a, fecha de entrada y duración estimada en 5 líneas.',
          },
        ],
      },
    ],
    scripts: [
      {
        id: 'docs-carpeta',
        title: 'Mensaje para ofrecer tu carpeta de solvencia',
        context: 'Perfecto para enviar tras una primera respuesta positiva.',
        text: '¡Genial! Para facilitarte todo, ya tengo preparada mi carpeta de documentación en PDF (identidad, contrato laboral y últimas nóminas). Te la puedo enviar por correo o mostrarla el mismo día de la visita, como prefieras. ¿Qué horario te va mejor para verlo?',
      },
    ],
    checklistTitle: 'Tu Carpeta de Inquilino lista para enviar',
    checklist: [
      {
        id: 'doc-1',
        label: 'DNI / NIE / Pasaporte vigente (copia en blanco y negro con marca de agua)',
      },
      {
        id: 'doc-2',
        label: 'Contrato laboral, matrícula de estudios o alta de autónomo',
      },
      {
        id: 'doc-3',
        label: 'Últimas 2–3 nóminas, trimestres o extracto de ahorros/aval',
      },
      {
        id: 'doc-4',
        label: 'Vida laboral actualizada o carta de recomendación de anterior casero',
        hint: 'Opcional, pero te hace destacar muchísimo frente a otros candidatos.',
      },
      {
        id: 'doc-5',
        label: 'Todo reunido en un único PDF de menos de 5 MB',
      },
    ],
  },
  {
    id: 'encontrar-habitacion',
    buttonLabel: 'GUÍA CÓMO ENCONTRAR UNA HABITACIÓN DE ALQUILER ¡SIN MORIR EN EL INTENTO!',
    shortTitle: 'Encontrar habitación',
    title: 'Cómo encontrar habitación ¡sin morir en el intento!',
    subtitle:
      'Método realista para conseguir visitas rápido cuando cada habitación buena recibe 40 mensajes en la primera hora.',
    readingTime: '3 min',
    accent: 'emerald',
    keyRule:
      'No gana quien manda más mensajes, gana quien escribe primero, con el perfil claro, sin parecer desesperado y listo para visitar hoy o mañana.',
    sections: [
      {
        heading: 'Plan práctico en 4 pasos para conseguir llaves antes',
        points: [
          {
            title: '1. Prioriza anuncios recién publicados y particulares',
            detail:
              'Usa el filtro de fecha de publicación para escribir en las primeras horas. Los anuncios con más de 10 días suelen estar casi cerrados o muy saturados.',
            tag: 'Clave #1',
          },
          {
            title: '2. Mensaje corto, humano y completo a la primera',
            detail:
              'Nunca pongas solo "¿sigue disponible?". En 4 líneas di: quién eres, a qué te dedicas, cuánto tiempo te quedas y que puedes verla esta semana.',
          },
          {
            title: '3. Haz seguimiento 1 sola vez (y a buena hora)',
            detail:
              'Si no te contestan en 24 h, envía un recordatorio breve a las 10:30 o 18:30. Si tampoco responden, márcalo en "No contesta" y sigue adelante sin quemarte.',
          },
          {
            title: '4. Convierte la visita en un "sí" en los primeros 5 minutos',
            detail:
              'Sé puntual, saluda mirando a los ojos, lleva tus datos a mano y haz 2 preguntas inteligentes sobre convivencia (horarios, gastos, limpieza) en vez de regatear el precio.',
          },
        ],
      },
      {
        heading: 'Errores que te hacen perder habitaciones buenas',
        points: [
          {
            title: 'Esperar a que baje el precio en pisos bien ubicados',
            detail:
              'En zonas demandadas, si el precio está en la media (color verde o azul), esperar un día suele significar perderla.',
          },
          {
            title: 'No tener claro tu presupuesto real con gastos',
            detail:
              'Pregunta siempre si luz, agua, gas, internet y limpieza están incluidos o cuánto suele pagarse al mes de media.',
          },
          {
            title: 'Ocultar detalles básicos (mascota, pareja, teletrabajo)',
            detail:
              'Es mucho mejor ser claro desde el minuto uno: ahorras visitas inútiles y encuentras compañeros compatibles de verdad.',
          },
        ],
      },
    ],
    scripts: [
      {
        id: 'hab-primer-contacto',
        title: 'Plantilla corta de primer mensaje con alta tasa de respuesta',
        context: 'Directa, educada y pensada para leerse entera en el móvil.',
        text: 'Hola [Nombre], soy [Tu nombre], tengo [edad] años y trabajo/estudio de [profesión/estudios]. Me interesa mucho la habitación de [barrio] para entrar en [fecha] y quedarme [duración]. Soy persona tranquila, limpia, no fumadora y tengo solvencia demostrable. ¿Sigue libre? Me adapto para ir a verla cuando te venga bien. ¡Gracias!',
      },
      {
        id: 'hab-seguimiento',
        title: 'Recordatorio educado tras 24 h sin respuesta',
        context: 'Rescata anuncios donde tu primer mensaje quedó enterrado.',
        text: 'Hola [Nombre], te escribo solo para confirmar si sigue disponible la habitación de [barrio]. Sigo muy interesado/a y tengo documentación lista y disponibilidad para verla esta semana. ¡Un saludo!',
      },
    ],
    checklistTitle: 'Rutina diaria de búsqueda sin agobiarte',
    checklist: [
      {
        id: 'hab-1',
        label: 'Tengo filtrada mi zona, precio máximo real (con gastos) y fecha reciente',
      },
      {
        id: 'hab-2',
        label: 'Tengo guardada mi plantilla de presentación personalizada (sin corchetes)',
      },
      {
        id: 'hab-3',
        label: 'Apunto cada piso como Contactado, No contesta o Descartado para no repetir',
      },
      {
        id: 'hab-4',
        label: 'Antes de visitar, tengo apuntadas mis preguntas (gastos, fianza, empadronamiento)',
      },
    ],
  },
  {
    id: 'motivos-rechazo',
    buttonLabel: 'VER GUÍA MOTIVOS POR LOS QUE NO ALQUILAN LOS PROPIETARIOS ¡Y SOLUCIONES!',
    shortTitle: 'Motivos y soluciones',
    title: 'Por qué no alquilan los propietarios ¡y soluciones!',
    subtitle:
      'Los miedos reales que frenan a un dueño particular antes de decir "sí" y cómo darle tranquilidad desde el primer mensaje.',
    readingTime: '3 min',
    accent: 'coral',
    keyRule:
      'Un propietario particular no busca al inquilino perfecto: busca a quien le dé menos problemas, menos impagos y mejor convivencia.',
    sections: [
      {
        heading: 'Qué está pensando el propietario cuando te descarta',
        points: [
          {
            title: 'Miedo al impago o ingresos justos',
            detail:
              'La regla habitual es que el alquiler no supere el 35–40 % de tus ingresos netos. Si vas justo, necesitas un refuerzo claro.',
          },
          {
            title: 'Incertidumbre sobre la convivencia',
            detail:
              'En habitaciones compartidas, el casero teme discusiones por limpieza, ruido, visitas o facturas. Demuestra hábitos sencillos y claros.',
          },
          {
            title: 'Mensajes impersonales o sin datos básicos',
            detail:
              'Cuando recibe 30 WhatsApps iguales diciendo "Info?" o "Disponible?", responde primero a los 3 que explican quiénes son.',
          },
        ],
      },
    ],
    comparisons: {
      heading: 'Motivo real → Solución práctica que funciona',
      rows: [
        {
          problem: '"Es que todavía no tienes contrato indefinido / llevas poco tiempo"',
          solution:
            'Presenta un avalista familiar solvente, vida laboral previa que demuestre continuidad o propone 1–2 meses de garantía adicional legal.',
        },
        {
          problem: '"Prefiero alquilar a alguien de larga estancia"',
          solution:
            'Aclara tu fecha exacta de entrada y compromiso mínimo real (6–12 meses). Si eres estudiante o temporal, indícalo sin rodeos.',
        },
        {
          problem: '"Me da miedo que haya problemas con los compañeros"',
          solution:
            'Destaca que eres de trato tranquilo, cumples turnos de limpieza, respetas horarios de descanso y no haces fiestas en casa.',
        },
        {
          problem: '"Tu mensaje era demasiado largo o demasiado vago"',
          solution:
            'Usa 4 frases claras: nombre + ocupación + duración + disponibilidad para visita. Deja los detalles técnicos para la visita o llamada.',
        },
        {
          problem: '"Te ven inseguro o con prisa por negociar el precio"',
          solution:
            'No pidas rebaja en el primer WhatsApp. Primero muestra encaje y solvencia; solo plantea ajustes de precio con respeto si hay una razón real en la visita.',
        },
      ],
    },
    scripts: [
      {
        id: 'motivos-solvencia',
        title: 'Cómo responder si dudan de tu estabilidad o contrato',
        context: 'Convierte una objeción en confianza inmediata.',
        text: 'Entiendo perfectamente tu preocupación, es lógico buscar tranquilidad. Aunque mi contrato actual es [temporal / reciente], tengo ingresos estables y ahorros demostrables; además cuento con el respaldo/aval de [familiar] si te da mayor seguridad. ¿Te parece si revisamos la documentación sin compromiso?',
      },
    ],
    checklistTitle: 'Repaso rápido para multiplicar tus respuestas',
    checklist: [
      {
        id: 'mr-1',
        label: 'Mi primer mensaje dice mi ocupación, duración estimada y disponibilidad',
      },
      {
        id: 'mr-2',
        label: 'Tengo un "plan B" de solvencia preparado (aval, ahorros o referencias)',
      },
      {
        id: 'mr-3',
        label: 'Cuido mi tono: cercano, claro, puntual y sin faltas de ortografía',
      },
      {
        id: 'mr-4',
        label: 'No intento regatear el precio antes de haber visto el piso en persona',
      },
    ],
  },
  {
    id: 'cuanto-ganar',
    buttonLabel: 'GUÍA ¿CUÁNTO TIENES QUE GANAR PARA QUE EL PROPIETARIO TE ACEPTE?',
    shortTitle: 'Cuánto ganar',
    title: '¿Cuánto tienes que ganar para que el propietario te acepte?',
    subtitle:
      'Las cuentas exactas del 35 % y 40 % que usan los seguros de impago y los particulares en España, con calculadora y soluciones si vas justo.',
    readingTime: '3 min',
    accent: 'violet',
    keyRule:
      'Regla real del alquiler en España: la cuota no debería superar el 35 % de tus ingresos netos (criterio estricto de seguro de impago) ni el 40 % (particular flexible). Eso equivale a ganar entre 2,5 y 3 veces el alquiler.',
    sections: [
      {
        heading: 'Tabla rápida: cuánto pide el propietario según el precio',
        points: [
          {
            title: 'Habitación de 400 €/mes',
            detail:
              'Seguro de impago (35 %): ~1.145 € netos/mes · Particular flexible (40 %): ~1.000 € netos/mes.',
            tag: 'Habitación',
          },
          {
            title: 'Habitación de 500 €/mes',
            detail:
              'Seguro de impago (35 %): ~1.430 € netos/mes · Particular flexible (40 %): ~1.250 € netos/mes.',
            tag: 'Habitación',
          },
          {
            title: 'Estudio / 1 hab. de 750 €/mes',
            detail:
              'Seguro de impago (35 %): ~2.145 € netos/mes · Particular flexible (40 %): ~1.875 € netos/mes.',
            tag: 'Piso',
          },
          {
            title: 'Piso de 950 €/mes (pareja o 2 hab.)',
            detail:
              'Seguro de impago (35 %): ~2.715 € netos/mes · Particular flexible (40 %): ~2.375 € netos/mes sumando los dos sueldos.',
            tag: 'Piso',
          },
          {
            title: 'Piso de 1.200 €/mes (familia o compartir)',
            detail:
              'Seguro de impago (35 %): ~3.430 € netos/mes · Particular flexible (40 %): ~3.000 € netos/mes entre todos los titulares.',
            tag: 'Piso',
          },
        ],
      },
      {
        heading: 'Qué suma (y qué NO cuenta) como ingreso válido',
        points: [
          {
            title: 'Tus 14 pagas prorrateadas SÍ suben tu ratio',
            detail:
              'Muchos inquilinos enseñan solo su nómina de 1.200 € cuando en realidad cobran 14 pagas (= 1.400 € netos/mes al año ÷ 12). Calcula siempre tu media mensual anual.',
            tag: 'Truco clave',
          },
          {
            title: 'Suma de pareja o compañeros en el mismo contrato',
            detail:
              'Si dos personas firman como titulares solidarios, el casero y el seguro suman ambos ingresos netos para pasar el filtro del 35–40 %.',
          },
          {
            title: 'Autónomos, becas y pensiones acreditadas',
            detail:
              'Se acepta el rendimiento neto acreditado (Renta, trimestres 303/130, certificado de pensión o beca oficial). El dinero en efectivo sin declarar no cuenta.',
          },
          {
            title: 'Antigüedad laboral cuando hay seguro de impago',
            detail:
              'Además del sueldo, las aseguradoras suelen pedir contrato indefinido o más de 1 año en la empresa/sector. Si eres reciente, lleva un aval listo.',
          },
        ],
      },
    ],
    comparisons: {
      heading: 'Si todavía no llegas al mínimo → Solución real',
      rows: [
        {
          problem: 'Cobras en 14 pagas y tu nómina mensual parece corta',
          solution:
            'Indica en tu presentación el neto anual dividido entre 12 y adjunta el contrato o certificado de retenciones.',
        },
        {
          problem: 'No llegas solo al 35 % en un piso entero',
          solution:
            'Firma en conjunto con pareja/compañero solvente o busca habitación en rango verde mientras subes ingresos.',
        },
        {
          problem: 'Tienes contrato temporal o poco tiempo en el puesto',
          solution:
            'Ofrece un avalista familiar solvente (sus 3 últimas nóminas) o plantea 1–2 meses de garantía adicional legal.',
        },
        {
          problem: 'Eres autónomo y tu cuota declarada fluctúa',
          solution:
            'Acompaña la Renta con tus últimos 6 meses de extractos bancarios de ingresos recurrentes y certificados al corriente.',
        },
      ],
    },
    scripts: [
      {
        id: 'cg-s1',
        title: 'Cómo aclarar tus 14 pagas para pasar el filtro',
        context: 'Te sube la capacidad mensual un 16 % de forma 100 % real.',
        text: 'Hola [Nombre], para que te resulte fácil valorarlo: en mi nómina mensual figuran [X] €, pero tengo 14 pagas anuales, así que mi ingreso neto medio es de [X×14÷12] €/mes. El alquiler representa solo el [Y] % de mis ingresos y tengo estabilidad laboral. Puedo enviarte contrato y últimas nóminas cuando quieras.',
      },
      {
        id: 'cg-s2',
        title: 'Cómo ofrecer aval o garantía si vas justo',
        context: 'Convierte un posible rechazo en una visita confirmada.',
        text: 'Hola [Nombre], con mi nómina actual estoy un poco justo respecto al criterio habitual del seguro, pero tengo ahorros demostrables y cuento con aval familiar solvente (contrato indefinido y nóminas) para darte total tranquilidad. ¿Te parece si revisamos la documentación y te confirmo visita?',
      },
    ],
    checklistTitle: 'Prepara tu solvencia antes de escribir',
    checklist: [
      {
        id: 'cg-1',
        label: 'He calculado mi ingreso neto real mensual (incluyendo pagas extra ÷ 12)',
      },
      {
        id: 'cg-2',
        label: 'El alquiler que busco no supera el 35–40 % de mis ingresos netos (o de los titulares)',
      },
      {
        id: 'cg-3',
        label: 'También he sumado gastos (luz, agua, gas, internet) para comprobar que voy cómodo',
      },
      {
        id: 'cg-4',
        label: 'Si voy justo o tengo contrato reciente, tengo preparado aval familiar o ahorros',
      },
      {
        id: 'cg-5',
        label: 'No miento ni altero ninguna cifra: presento datos claros y comprobables',
        hint: 'Los seguros detectan inconsistencias enseguida y los propietarios valoran la honestidad.',
      },
    ],
  },
];

export interface IncomeRequirementResult {
  rentMonthly: number;
  strictMinNet: number;
  flexibleMinNet: number;
  ratioPercent: number | null;
  status: 'none' | 'ideal' | 'acceptable' | 'tight';
}

export function calculateIncomeRequirement(
  rentMonthly: number,
  netIncomeMonthly?: number | null
): IncomeRequirementResult {
  const safeRent = Number.isFinite(rentMonthly) && rentMonthly > 0 ? rentMonthly : 0;
  const strictMinNet = Math.ceil(safeRent / 0.35);
  const flexibleMinNet = Math.ceil(safeRent / 0.4);
  const hasIncome =
    typeof netIncomeMonthly === 'number' &&
    Number.isFinite(netIncomeMonthly) &&
    netIncomeMonthly > 0 &&
    safeRent > 0;

  if (!hasIncome) {
    return {
      rentMonthly: safeRent,
      strictMinNet,
      flexibleMinNet,
      ratioPercent: null,
      status: 'none',
    };
  }

  const ratioPercent = Math.round((safeRent / netIncomeMonthly) * 100);
  const status: IncomeRequirementResult['status'] =
    ratioPercent <= 35 ? 'ideal' : ratioPercent <= 40 ? 'acceptable' : 'tight';

  return {
    rentMonthly: safeRent,
    strictMinNet,
    flexibleMinNet,
    ratioPercent,
    status,
  };
}

export function getRentalGuideById(id: RentalGuideId): RentalGuide {
  return RENTAL_GUIDES.find((g) => g.id === id) ?? RENTAL_GUIDES[0];
}

export type GuideChecksMap = Record<string, boolean>;

export function loadGuideChecks(): GuideChecksMap {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(GUIDE_CHECKS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: GuideChecksMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'boolean') clean[k] = v;
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveGuideChecks(checks: GuideChecksMap): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(GUIDE_CHECKS_STORAGE_KEY, JSON.stringify(checks));
  } catch {
    // ignore storage quota errors
  }
}

export function toggleGuideCheck(
  current: GuideChecksMap,
  itemId: string
): GuideChecksMap {
  return {
    ...current,
    [itemId]: !current[itemId],
  };
}

export function getGuideProgress(
  guide: RentalGuide,
  checks: GuideChecksMap
): { completed: number; total: number; percent: number } {
  const total = guide.checklist.length;
  if (total === 0) return { completed: 0, total: 0, percent: 0 };
  const completed = guide.checklist.filter((item) => Boolean(checks[item.id])).length;
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function getGuideDownloadFilename(guide: RentalGuide): string {
  return `RastreaPisos-Guia-${guide.id}.html`;
}

export function buildPrintableGuideHtml(
  guide: RentalGuide,
  checks: GuideChecksMap,
  logoSrc: string
): string {
  const safeLogo = escapeHtml(logoSrc);
  const progress = getGuideProgress(guide, checks);
  const generatedDate = new Date().toLocaleDateString('es-ES');

  const accentHex: Record<RentalGuide['accent'], { primary: string; soft: string; border: string; text: string }> = {
    amber: { primary: '#b45309', soft: '#fffbeb', border: '#fcd34d', text: '#92400e' },
    blue: { primary: '#0073b7', soft: '#eff6ff', border: '#93c5fd', text: '#1e3a8a' },
    emerald: { primary: '#0b7a4b', soft: '#ecfdf5', border: '#6ee7b7', text: '#065f46' },
    coral: { primary: '#e63e28', soft: '#fff4f2', border: '#fca5a5', text: '#991b1b' },
    violet: { primary: '#6d28d9', soft: '#f5f3ff', border: '#c4b5fd', text: '#5b21b6' },
  };
  const colors = accentHex[guide.accent];

  const miniLogoStamp = `<span class="rp-stamp"><img src="${safeLogo}" alt="RastreaPisos" class="rp-stamp-img" /></span>`;

  const sectionsHtml = guide.sections
    .map(
      (section) => `
      <section class="card">
        <div class="section-head">
          <h2>${escapeHtml(section.heading)}</h2>
          ${miniLogoStamp}
        </div>
        <div class="points">
          ${section.points
            .map(
              (pt) => `
            <div class="point">
              <div class="point-top">
                <strong>${escapeHtml(pt.title)}</strong>
                ${pt.tag ? `<span class="tag">${escapeHtml(pt.tag)}</span>` : ''}
              </div>
              <p>${escapeHtml(pt.detail)}</p>
            </div>`
            )
            .join('')}
        </div>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`
    )
    .join('');

  const comparisonsHtml = guide.comparisons
    ? `
      <section class="card">
        <div class="section-head">
          <h2>${escapeHtml(guide.comparisons.heading)}</h2>
          ${miniLogoStamp}
        </div>
        <div class="comparisons">
          ${guide.comparisons.rows
            .map(
              (row) => `
            <div class="cmp-row">
              <div class="cmp-bad">
                <div class="cmp-label bad">Lo que frena al dueño</div>
                <p>${escapeHtml(row.problem)}</p>
              </div>
              <div class="cmp-arrow">→</div>
              <div class="cmp-good">
                <div class="cmp-label good">Solución práctica</div>
                <p>${escapeHtml(row.solution)}</p>
              </div>
            </div>`
            )
            .join('')}
        </div>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`
    : '';

  const scriptsHtml = `
      <section class="card">
        <div class="section-head">
          <h2>Mensajes listos para copiar y enviar</h2>
          ${miniLogoStamp}
        </div>
        <div class="scripts">
          ${guide.scripts
            .map(
              (sc) => `
            <div class="script">
              <div class="script-title">
                <strong>${escapeHtml(sc.title)}</strong>
                <span>${escapeHtml(sc.context)}</span>
              </div>
              <blockquote>${escapeHtml(sc.text)}</blockquote>
            </div>`
            )
            .join('')}
        </div>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`;

  const checklistHtml = `
      <section class="card">
        <div class="section-head">
          <h2>${escapeHtml(guide.checklistTitle)}</h2>
          ${miniLogoStamp}
        </div>
        <p class="progress-text">Progreso marcado: ${progress.completed} de ${progress.total} (${progress.percent} %)</p>
        <ul class="checklist">
          ${guide.checklist
            .map((item) => {
              const checked = Boolean(checks[item.id]);
              return `
            <li class="${checked ? 'checked' : ''}">
              <span class="box">${checked ? '✓' : ''}</span>
              <div>
                <strong>${escapeHtml(item.label)}</strong>
                ${item.hint ? `<small>${escapeHtml(item.hint)}</small>` : ''}
              </div>
            </li>`;
            })
            .join('')}
        </ul>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`;

  const watermarkCells = Array.from({ length: 18 })
    .map(
      () =>
        `<div class="wm-item"><img src="${safeLogo}" alt="" /><span>RASTREAPISOS</span></div>`
    )
    .join('');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>RastreaPisos — ${escapeHtml(guide.title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0f2342;
      background: #f1f5f9;
      position: relative;
      line-height: 1.5;
    }
    .watermark-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 36px;
      padding: 24px;
      overflow: hidden;
      opacity: 0.065;
    }
    .wm-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transform: rotate(-24deg);
      gap: 4px;
    }
    .wm-item img { height: 34px; width: auto; }
    .wm-item span { font-size: 11px; font-weight: 900; letter-spacing: 0.16em; color: #06143d; }
    .page {
      position: relative;
      z-index: 1;
      max-width: 820px;
      margin: 0 auto;
      padding: 24px 18px 40px;
    }
    .top-brand-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #ffffff;
      border: 1px solid #dbe3ee;
      border-radius: 14px;
      padding: 12px 18px;
      margin-bottom: 14px;
    }
    .top-brand-strip img { height: 42px; width: auto; }
    .premium-badge {
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #06143d;
      background: #fef3c7;
      border: 1px solid #fcd34d;
      border-radius: 8px;
      padding: 6px 10px;
    }
    .hero {
      background: linear-gradient(135deg, #06143d, #163a6b);
      color: #ffffff;
      border-radius: 16px;
      padding: 22px 24px;
      margin-bottom: 16px;
    }
    .hero-kicker {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fde68a;
      margin: 0 0 6px;
    }
    .hero h1 { margin: 0 0 8px; font-size: 26px; line-height: 1.2; }
    .hero p { margin: 0; font-size: 14px; color: rgba(255,255,255,0.88); }
    .rule-box {
      display: flex;
      align-items: center;
      gap: 14px;
      background: ${colors.soft};
      border: 2px solid ${colors.border};
      color: ${colors.text};
      border-radius: 14px;
      padding: 14px 16px;
      margin-bottom: 16px;
      font-weight: 700;
      font-size: 14px;
    }
    .rule-box img { height: 28px; width: auto; background: #fff; border-radius: 6px; padding: 3px 6px; flex-shrink: 0; }
    .card {
      background: rgba(255,255,255,0.92);
      border: 1px solid #dbe3ee;
      border-radius: 14px;
      padding: 18px 20px;
      margin-bottom: 14px;
      page-break-inside: avoid;
    }
    .section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 2px solid ${colors.primary};
      padding-bottom: 8px;
      margin-bottom: 12px;
    }
    .section-head h2 { margin: 0; font-size: 17px; color: #06143d; }
    .rp-stamp {
      display: inline-flex;
      align-items: center;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 3px 6px;
      flex-shrink: 0;
    }
    .rp-stamp-img { height: 18px; width: auto; }
    .point {
      padding: 10px 0;
      border-bottom: 1px solid #eef2f6;
    }
    .point:last-child { border-bottom: 0; }
    .point-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 3px;
    }
    .point p { margin: 0; font-size: 13px; color: #334155; }
    .tag {
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      color: ${colors.text};
      background: ${colors.soft};
      border: 1px solid ${colors.border};
      border-radius: 5px;
      padding: 2px 6px;
    }
    .cmp-row {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 10px;
      align-items: center;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 8px;
      font-size: 13px;
    }
    .cmp-row p { margin: 2px 0 0; }
    .cmp-label { font-size: 10px; font-weight: 800; text-transform: uppercase; }
    .cmp-label.bad { color: #b91c1c; }
    .cmp-label.good { color: #0b7a4b; }
    .cmp-arrow { font-weight: 900; color: #64748b; }
    .script {
      background: #f8fbff;
      border: 1px solid #dbeafe;
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 10px;
    }
    .script-title { display: flex; flex-direction: column; gap: 2px; margin-bottom: 6px; font-size: 13px; }
    .script-title span { font-size: 11px; color: #64748b; }
    .script blockquote {
      margin: 0;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 13px;
      color: #1e293b;
    }
    .progress-text { margin: 0 0 10px; font-size: 12px; font-weight: 700; color: #475569; }
    .checklist { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .checklist li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 8px 10px;
      background: #fff;
      font-size: 13px;
    }
    .checklist li.checked { background: #f0fdf4; border-color: #86efac; }
    .checklist .box {
      width: 18px;
      height: 18px;
      border: 2px solid #94a3b8;
      border-radius: 4px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 900;
      color: #0b7a4b;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .checklist li.checked .box { border-color: #0b7a4b; background: #dcfce7; }
    .checklist small { display: block; color: #64748b; font-size: 11px; }
    .card-brand {
      margin-top: 10px;
      padding-top: 6px;
      border-top: 1px dashed #e2e8f0;
      text-align: right;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #64748b;
    }
    .footer-brand {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: #06143d;
      color: #e2e8f0;
      border-radius: 14px;
      padding: 14px 18px;
      margin-top: 16px;
      font-size: 11px;
    }
    .footer-brand img {
      height: 28px;
      width: auto;
      background: #ffffff;
      border-radius: 6px;
      padding: 3px 8px;
    }
    .print-tip {
      text-align: center;
      font-size: 11px;
      color: #475569;
      margin-top: 10px;
    }
    @media print {
      body { background: #fff; }
      .page { padding: 8px; }
      .print-tip { display: none; }
      .watermark-layer { opacity: 0.08; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    @media (max-width: 600px) {
      .cmp-row { grid-template-columns: 1fr; }
      .cmp-arrow { display: none; }
      .top-brand-strip { flex-direction: column; gap: 8px; }
      .footer-brand { flex-direction: column; text-align: center; }
    }
  </style>
</head>
<body>
  <div class="watermark-layer" aria-hidden="true">${watermarkCells}</div>
  <main class="page">
    <div class="top-brand-strip">
      <img src="${safeLogo}" alt="RastreaPisos" />
      <span class="premium-badge">Exclusivo Usuarios Premium · RastreaPisos</span>
    </div>
    <header class="hero">
      <p class="hero-kicker">RastreaPisos · Guía práctica descargable · ${escapeHtml(guide.readingTime)} · ${escapeHtml(generatedDate)}</p>
      <h1>${escapeHtml(guide.title)}</h1>
      <p>${escapeHtml(guide.subtitle)}</p>
    </header>
    <div class="rule-box">
      <img src="${safeLogo}" alt="RastreaPisos" />
      <div>${escapeHtml(guide.keyRule)}</div>
    </div>
    ${sectionsHtml}
    ${comparisonsHtml}
    ${scriptsHtml}
    ${checklistHtml}
    <footer class="footer-brand">
      <img src="${safeLogo}" alt="RastreaPisos" />
      <div>
        <strong>RastreaPisos · Material exclusivo para usuarios Premium</strong><br />
        Consejos orientativos. En contratos de vivienda habitual, consulta siempre la LAU vigente.
      </div>
    </footer>
    <p class="print-tip">Consejo: abre este archivo en tu navegador y pulsa Ctrl+P → Guardar como PDF si quieres llevarlo en PDF en el móvil.</p>
  </main>
</body>
</html>`;
}

export function getCombinedGuidesDownloadFilename(): string {
  return `RastreaPisos-${RENTAL_GUIDES.length}-Guias-Premium.html`;
}

export function buildCombinedPrintableGuidesHtml(
  checks: GuideChecksMap,
  logoSrc: string
): string {
  const safeLogo = escapeHtml(logoSrc);
  const generatedDate = new Date().toLocaleDateString('es-ES');
  const miniLogoStamp = `<span class="rp-stamp"><img src="${safeLogo}" alt="RastreaPisos" class="rp-stamp-img" /></span>`;

  const accentHex: Record<
    RentalGuide['accent'],
    { primary: string; soft: string; border: string; text: string }
  > = {
    amber: { primary: '#b45309', soft: '#fffbeb', border: '#fcd34d', text: '#92400e' },
    blue: { primary: '#0073b7', soft: '#eff6ff', border: '#93c5fd', text: '#1e3a8a' },
    emerald: { primary: '#0b7a4b', soft: '#ecfdf5', border: '#6ee7b7', text: '#065f46' },
    coral: { primary: '#e63e28', soft: '#fff4f2', border: '#fca5a5', text: '#991b1b' },
    violet: { primary: '#6d28d9', soft: '#f5f3ff', border: '#c4b5fd', text: '#5b21b6' },
  };

  const watermarkCells = Array.from({ length: 18 })
    .map(
      () =>
        `<div class="wm-item"><img src="${safeLogo}" alt="" /><span>RASTREAPISOS</span></div>`
    )
    .join('');

  const tocHtml = RENTAL_GUIDES.map(
    (g, idx) =>
      `<li><a href="#guia-${escapeHtml(g.id)}"><strong>${idx + 1}. ${escapeHtml(g.title)}</strong><span>${escapeHtml(g.readingTime)}</span></a></li>`
  ).join('');

  const guidesBlocksHtml = RENTAL_GUIDES.map((guide, idx) => {
    const colors = accentHex[guide.accent];
    const progress = getGuideProgress(guide, checks);

    const sectionsHtml = guide.sections
      .map(
        (section) => `
      <section class="card">
        <div class="section-head" style="border-bottom-color:${colors.primary}">
          <h2>${escapeHtml(section.heading)}</h2>
          ${miniLogoStamp}
        </div>
        <div class="points">
          ${section.points
            .map(
              (pt) => `
            <div class="point">
              <div class="point-top">
                <strong>${escapeHtml(pt.title)}</strong>
                ${pt.tag ? `<span class="tag" style="color:${colors.text};background:${colors.soft};border-color:${colors.border}">${escapeHtml(pt.tag)}</span>` : ''}
              </div>
              <p>${escapeHtml(pt.detail)}</p>
            </div>`
            )
            .join('')}
        </div>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`
      )
      .join('');

    const comparisonsHtml = guide.comparisons
      ? `
      <section class="card">
        <div class="section-head" style="border-bottom-color:${colors.primary}">
          <h2>${escapeHtml(guide.comparisons.heading)}</h2>
          ${miniLogoStamp}
        </div>
        <div class="comparisons">
          ${guide.comparisons.rows
            .map(
              (row) => `
            <div class="cmp-row">
              <div class="cmp-bad">
                <div class="cmp-label bad">Lo que frena al dueño</div>
                <p>${escapeHtml(row.problem)}</p>
              </div>
              <div class="cmp-arrow">→</div>
              <div class="cmp-good">
                <div class="cmp-label good">Solución práctica</div>
                <p>${escapeHtml(row.solution)}</p>
              </div>
            </div>`
            )
            .join('')}
        </div>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`
      : '';

    const scriptsHtml = `
      <section class="card">
        <div class="section-head" style="border-bottom-color:${colors.primary}">
          <h2>Mensajes listos para copiar y enviar</h2>
          ${miniLogoStamp}
        </div>
        <div class="scripts">
          ${guide.scripts
            .map(
              (sc) => `
            <div class="script">
              <div class="script-title">
                <strong>${escapeHtml(sc.title)}</strong>
                <span>${escapeHtml(sc.context)}</span>
              </div>
              <blockquote>${escapeHtml(sc.text)}</blockquote>
            </div>`
            )
            .join('')}
        </div>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`;

    const checklistHtml = `
      <section class="card">
        <div class="section-head" style="border-bottom-color:${colors.primary}">
          <h2>${escapeHtml(guide.checklistTitle)}</h2>
          ${miniLogoStamp}
        </div>
        <p class="progress-text">Progreso marcado: ${progress.completed} de ${progress.total} (${progress.percent} %)</p>
        <ul class="checklist">
          ${guide.checklist
            .map((item) => {
              const checked = Boolean(checks[item.id]);
              return `
            <li class="${checked ? 'checked' : ''}">
              <span class="box">${checked ? '✓' : ''}</span>
              <div>
                <strong>${escapeHtml(item.label)}</strong>
                ${item.hint ? `<small>${escapeHtml(item.hint)}</small>` : ''}
              </div>
            </li>`;
            })
            .join('')}
        </ul>
        <div class="card-brand">Guía oficial exclusiva Premium · RastreaPisos</div>
      </section>`;

    return `
    <article id="guia-${escapeHtml(guide.id)}" class="guide-chapter">
      <header class="hero">
        <p class="hero-kicker">Guía ${idx + 1} de ${RENTAL_GUIDES.length} · RastreaPisos Premium · ${escapeHtml(guide.readingTime)}</p>
        <h1>${escapeHtml(guide.title)}</h1>
        <p>${escapeHtml(guide.subtitle)}</p>
      </header>
      <div class="rule-box" style="background:${colors.soft};border-color:${colors.border};color:${colors.text}">
        <img src="${safeLogo}" alt="RastreaPisos" />
        <div>${escapeHtml(guide.keyRule)}</div>
      </div>
      ${sectionsHtml}
      ${comparisonsHtml}
      ${scriptsHtml}
      ${checklistHtml}
    </article>`;
  }).join('');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>RastreaPisos — Pack completo: ${RENTAL_GUIDES.length} Guías Premium de Alquiler</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0f2342;
      background: #f1f5f9;
      position: relative;
      line-height: 1.5;
    }
    .watermark-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 36px;
      padding: 24px;
      overflow: hidden;
      opacity: 0.065;
    }
    .wm-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transform: rotate(-24deg);
      gap: 4px;
    }
    .wm-item img { height: 34px; width: auto; }
    .wm-item span { font-size: 11px; font-weight: 900; letter-spacing: 0.16em; color: #06143d; }
    .page {
      position: relative;
      z-index: 1;
      max-width: 820px;
      margin: 0 auto;
      padding: 24px 18px 40px;
    }
    .top-brand-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #ffffff;
      border: 1px solid #dbe3ee;
      border-radius: 14px;
      padding: 12px 18px;
      margin-bottom: 14px;
    }
    .top-brand-strip img { height: 42px; width: auto; }
    .premium-badge {
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #06143d;
      background: #fef3c7;
      border: 1px solid #fcd34d;
      border-radius: 8px;
      padding: 6px 10px;
    }
    .cover {
      background: linear-gradient(135deg, #06143d, #163a6b);
      color: #fff;
      border-radius: 16px;
      padding: 28px 26px;
      margin-bottom: 18px;
    }
    .cover h1 { margin: 6px 0 8px; font-size: 30px; line-height: 1.15; }
    .cover p { margin: 0; font-size: 14px; color: rgba(255,255,255,0.88); }
    .toc {
      background: rgba(255,255,255,0.95);
      border: 1px solid #dbe3ee;
      border-radius: 14px;
      padding: 16px 20px;
      margin-bottom: 22px;
    }
    .toc h2 { margin: 0 0 10px; font-size: 15px; color: #06143d; }
    .toc ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .toc a {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      text-decoration: none;
      color: #0f2342;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 13px;
    }
    .toc a span { font-size: 11px; font-weight: 800; color: #64748b; }
    .guide-chapter {
      margin-top: 28px;
      padding-top: 10px;
      border-top: 3px solid #06143d;
      page-break-before: always;
    }
    .hero {
      background: linear-gradient(135deg, #06143d, #163a6b);
      color: #ffffff;
      border-radius: 16px;
      padding: 20px 24px;
      margin-bottom: 14px;
    }
    .hero-kicker {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fde68a;
      margin: 0 0 6px;
    }
    .hero h1 { margin: 0 0 8px; font-size: 24px; line-height: 1.2; }
    .hero p { margin: 0; font-size: 14px; color: rgba(255,255,255,0.88); }
    .rule-box {
      display: flex;
      align-items: center;
      gap: 14px;
      border: 2px solid #fcd34d;
      border-radius: 14px;
      padding: 14px 16px;
      margin-bottom: 14px;
      font-weight: 700;
      font-size: 14px;
    }
    .rule-box img { height: 26px; width: auto; background: #fff; border-radius: 6px; padding: 3px 6px; flex-shrink: 0; }
    .card {
      background: rgba(255,255,255,0.94);
      border: 1px solid #dbe3ee;
      border-radius: 14px;
      padding: 16px 18px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }
    .section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 2px solid #06143d;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .section-head h2 { margin: 0; font-size: 16px; color: #06143d; }
    .rp-stamp {
      display: inline-flex;
      align-items: center;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 3px 6px;
      flex-shrink: 0;
    }
    .rp-stamp-img { height: 18px; width: auto; }
    .point { padding: 9px 0; border-bottom: 1px solid #eef2f6; }
    .point:last-child { border-bottom: 0; }
    .point-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px; }
    .point p { margin: 0; font-size: 13px; color: #334155; }
    .tag { font-size: 10px; font-weight: 800; text-transform: uppercase; border: 1px solid #cbd5e1; border-radius: 5px; padding: 2px 6px; }
    .cmp-row { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 10px 12px; margin-bottom: 8px; font-size: 13px; }
    .cmp-row p { margin: 2px 0 0; }
    .cmp-label { font-size: 10px; font-weight: 800; text-transform: uppercase; }
    .cmp-label.bad { color: #b91c1c; }
    .cmp-label.good { color: #0b7a4b; }
    .cmp-arrow { font-weight: 900; color: #64748b; }
    .script { background: #f8fbff; border: 1px solid #dbeafe; border-radius: 10px; padding: 12px; margin-bottom: 10px; }
    .script-title { display: flex; flex-direction: column; gap: 2px; margin-bottom: 6px; font-size: 13px; }
    .script-title span { font-size: 11px; color: #64748b; }
    .script blockquote { margin: 0; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 12px; font-size: 13px; color: #1e293b; }
    .progress-text { margin: 0 0 10px; font-size: 12px; font-weight: 700; color: #475569; }
    .checklist { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .checklist li { display: flex; align-items: flex-start; gap: 10px; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 10px; background: #fff; font-size: 13px; }
    .checklist li.checked { background: #f0fdf4; border-color: #86efac; }
    .checklist .box { width: 18px; height: 18px; border: 2px solid #94a3b8; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; color: #0b7a4b; flex-shrink: 0; margin-top: 2px; }
    .checklist li.checked .box { border-color: #0b7a4b; background: #dcfce7; }
    .checklist small { display: block; color: #64748b; font-size: 11px; }
    .card-brand { margin-top: 10px; padding-top: 6px; border-top: 1px dashed #e2e8f0; text-align: right; font-size: 10px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #64748b; }
    .footer-brand { display: flex; align-items: center; justify-content: space-between; gap: 12px; background: #06143d; color: #e2e8f0; border-radius: 14px; padding: 14px 18px; margin-top: 20px; font-size: 11px; }
    .footer-brand img { height: 28px; width: auto; background: #fff; border-radius: 6px; padding: 3px 8px; }
    .print-tip { text-align: center; font-size: 11px; color: #475569; margin-top: 10px; }
    @media print {
      body { background: #fff; }
      .page { padding: 8px; }
      .print-tip { display: none; }
      .watermark-layer { opacity: 0.08; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    @media (max-width: 600px) {
      .cmp-row { grid-template-columns: 1fr; }
      .cmp-arrow { display: none; }
      .top-brand-strip, .footer-brand { flex-direction: column; gap: 8px; text-align: center; }
    }
  </style>
</head>
<body>
  <div class="watermark-layer" aria-hidden="true">${watermarkCells}</div>
  <main class="page">
    <div class="top-brand-strip">
      <img src="${safeLogo}" alt="RastreaPisos" />
      <span class="premium-badge">Pack completo · ${RENTAL_GUIDES.length} Guías Premium · RastreaPisos</span>
    </div>
    <section class="cover">
      <p class="hero-kicker">RastreaPisos · Material exclusivo Usuarios Premium · ${escapeHtml(generatedDate)}</p>
      <h1>Pack completo: ${RENTAL_GUIDES.length} guías prácticas de alquiler</h1>
      <p>Todo lo que necesitas para alquilar sin estafas, preparar tus documentos, conseguir habitación rápido, saber cuánto necesitas ganar y convencer a cualquier propietario particular.</p>
    </section>
    <nav class="toc">
      <h2>Índice rápido</h2>
      <ol>${tocHtml}</ol>
    </nav>
    ${guidesBlocksHtml}
    <footer class="footer-brand">
      <img src="${safeLogo}" alt="RastreaPisos" />
      <div>
        <strong>RastreaPisos · Pack oficial exclusivo para usuarios Premium</strong><br />
        Consejos orientativos. En contratos de vivienda habitual, consulta siempre la LAU vigente.
      </div>
    </footer>
    <p class="print-tip">Consejo: abre este archivo en tu navegador y pulsa Ctrl+P → Guardar como PDF para llevarte las ${RENTAL_GUIDES.length} guías en un único PDF.</p>
  </main>
</body>
</html>`;
}
