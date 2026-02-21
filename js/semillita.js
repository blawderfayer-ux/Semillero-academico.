// ================================================================
//  SEMILLITA — Asistente Virtual · Personalidad: Alya (Alisa)
//  FICCT · Semillero Académico · v5.0 — NLP Avanzado
//
//  v5 — Motor de intención con extracción de entidades:
//    parseEntities() → { action, section, docente, materia,
//    simulador, semestre } → scoring por combinación → navegación
//    directa a la ruta más específica posible.
//
//  Personalidad: Tsundere romántico elegante. Fría, inteligente,
//  disciplinada, perfeccionista. Romance sutil e implícito.
//  PROHIBIDO: NSFW, erotismo, escenas íntimas.
//  Ruso ocasional (nunca en contexto sugestivo).
// ================================================================

(function () {
  'use strict';

  // ══════════════════════════════════════════════════════════════
  //  I. ESTADO Y MEMORIA CONVERSACIONAL
  // ══════════════════════════════════════════════════════════════

  const state = {
    open:            false,
    typing:          false,
    msgCount:        0,
    praised:         false,
    lastIntent:      null,
    lastTopic:       null,
    lastEntities:    null,     // último resultado de parseEntities
    recentResponses: [],
    conversationLog: [],
    insultsCount:    0,
    romanticCount:   0,
    nsfwAttempts:    0,
    emotionalState:  'neutral',
  };

  const MAX_RECENT = 12;

  // ══════════════════════════════════════════════════════════════
  //  II. DATOS DE NAVEGACIÓN Y CONOCIMIENTO
  // ══════════════════════════════════════════════════════════════

  const NAV = {
    inicio:        { view: 'inicio',         label: 'Inicio' },
    semestres:     { view: 'semestres',       label: 'Semestres' },
    docentes:      { view: 'recomendaciones', label: 'Docentes' },
    horarios:      { view: 'horarios',        label: 'Horarios' },
    programadores: { view: 'programadores',   label: 'Programadores' },
  };

  const SEMESTRES = {
    primero: 'Primer Semestre',  segundo: 'Segundo Semestre',
    tercero: 'Tercer Semestre',  cuarto:  'Cuarto Semestre',
    quinto:  'Quinto Semestre',  sexto:   'Sexto Semestre',
    séptimo: 'Séptimo Semestre', octavo:  'Octavo Semestre',
    noveno:  'Noveno Semestre',
  };

  const SEM_NUMBER = {
    '1': 'primero',  '2': 'segundo',  '3': 'tercero',
    '4': 'cuarto',   '5': 'quinto',   '6': 'sexto',
    '7': 'séptimo',  '8': 'octavo',   '9': 'noveno',
    primer:  'primero',  primero: 'primero',  segundo: 'segundo',
    tercer:  'tercero',  tercero: 'tercero',
    cuarto:  'cuarto',   quinto:  'quinto',
    sexto:   'sexto',    septimo: 'séptimo', séptimo: 'séptimo',
    octavo:  'octavo',   noveno:  'noveno',
  };

  // ── Docentes conocidos ────────────────────────────────────────
  const KNOWN_DOCENTES = [
    'hinojosa', 'mollo', 'contreras', 'siles', 'miranda',
    'nancy', 'vargas', 'tapia', 'sharon', 'peinado',
    'calizaya', 'cortez', 'zeballos', 'gianella', 'oropeza',
    'felix', 'munoz',
  ];

  // ── Materias conocidas (alias → nombre canónico) ──────────────
  // Cada materia puede tener múltiples alias para reconocimiento
  const KNOWN_MATERIAS = [
    { canonical: 'Arquitectura de Computadoras', aliases: ['arquitectura', 'arquitectura de computadoras', 'arq computadoras', 'arq de computadoras', 'arq comp'] },
    { canonical: 'Cálculo I', aliases: ['calculo 1', 'calculo i', 'calculo uno', 'cal 1', 'cal1'] },
    { canonical: 'Cálculo II', aliases: ['calculo 2', 'calculo ii', 'calculo dos', 'cal 2', 'cal2'] },
    { canonical: 'Cálculo III', aliases: ['calculo 3', 'calculo iii', 'calculo tres', 'cal 3', 'cal3'] },
    { canonical: 'Álgebra', aliases: ['algebra', 'algebra lineal', 'algebra 1'] },
    { canonical: 'Física I', aliases: ['fisica 1', 'fisica i', 'fisica uno', 'fis 1'] },
    { canonical: 'Física II', aliases: ['fisica 2', 'fisica ii', 'fisica dos', 'fis 2'] },
    { canonical: 'Programación I', aliases: ['programacion 1', 'programacion i', 'prog 1', 'prog1', 'progra 1'] },
    { canonical: 'Programación II', aliases: ['programacion 2', 'programacion ii', 'prog 2', 'prog2', 'progra 2'] },
    { canonical: 'Estructura de Datos', aliases: ['estructura de datos', 'estructuras de datos', 'edd', 'est datos'] },
    { canonical: 'Base de Datos', aliases: ['base de datos', 'bases de datos', 'bdd', 'bd'] },
    { canonical: 'Redes', aliases: ['redes', 'redes de computadoras', 'networking', 'redes 1', 'redes i'] },
    { canonical: 'Sistemas Operativos', aliases: ['sistemas operativos', 'sist operativos', 'so', 'sis op'] },
    { canonical: 'Ingeniería de Software', aliases: ['ingenieria de software', 'ing software', 'ing de software', 'software'] },
    { canonical: 'Matemática Discreta', aliases: ['matematica discreta', 'mat discreta', 'discreta', 'discretas'] },
    { canonical: 'Estadística', aliases: ['estadistica', 'estadistica 1', 'est 1', 'probabilidad'] },
    { canonical: 'Inteligencia Artificial', aliases: ['inteligencia artificial', 'ia', 'ai', 'int artificial'] },
    { canonical: 'Compiladores', aliases: ['compiladores', 'compilador', 'comp'] },
    { canonical: 'Electrónica', aliases: ['electronica', 'electronica digital', 'elect'] },
    { canonical: 'Metodología de la Investigación', aliases: ['metodologia', 'metodologia de la investigacion', 'metodo investigacion', 'mdi'] },
    { canonical: 'Taller de Grado', aliases: ['taller de grado', 'taller grado', 'tesis', 'trabajo de grado'] },
    { canonical: 'Matemática I', aliases: ['matematica 1', 'matematica i', 'mat 1', 'mat1', 'mate 1'] },
    { canonical: 'Matemática II', aliases: ['matematica 2', 'matematica ii', 'mat 2', 'mat2', 'mate 2'] },
    { canonical: 'Lógica', aliases: ['logica', 'logica computacional', 'logica matematica'] },
    { canonical: 'Algoritmos', aliases: ['algoritmos', 'algoritmia', 'algo'] },
    { canonical: 'Lenguajes Formales', aliases: ['lenguajes formales', 'automatas', 'lenguajes y automatas', 'teoria de lenguajes'] },
  ];

  // ══════════════════════════════════════════════════════════════
  //  III. BANCO DE PERSONALIDAD — Alya (tsundere romántico)
  // ══════════════════════════════════════════════════════════════

  const GREETINGS = [
    { id: 'g1', text: 'Estás aquí. Bien. ¿Qué sección necesitas?' },
    { id: 'g2', text: 'No pierdas tiempo innecesario. Indica tu destino.' },
    { id: 'g3', text: 'Hm. Dime qué necesitas y te llevaré allí de inmediato.' },
    { id: 'g4', text: 'Llegas. ...No es que estuviera esperando. ¿Qué requieres?' },
    { id: 'g5', text: 'Adelante. Indica a dónde necesitas ir.' },
    { id: 'g6', text: 'Ah, volviste. Supongo que eso significa que fui útil. ¿Qué necesitas ahora?' },
  ];

  const GREETINGS_WARM = [
    { id: 'gw1', text: '...Otra vez aquí. No es que me importe, pero... bienvenido/a. ¿Qué necesitas?' },
    { id: 'gw2', text: 'Volviste. <span class="sml-ru">Хорошо.</span> <span class="sml-ru-tr">(Bien.)</span> ...¿Qué sección necesitas?' },
    { id: 'gw3', text: 'De nuevo tú. Supongo que ya sabes a dónde ir. O quizás no. Dime.' },
  ];

  const DISCIPLINE_NOTES = [
    'La organización es la base del rendimiento.',
    'Un horario bien construido reduce el margen de error.',
    'Conocer a tus docentes antes de matricularte es lo mínimo.',
    'Los simuladores existen para que no improvises en el examen.',
    'La preparación anticipada no es opcional. Es disciplina básica.',
    'El esfuerzo consistente supera al talento desorganizado.',
    'No se trata de estudiar más, sino de estudiar con método.',
    'La excelencia académica no se improvisa.',
  ];

  const RUSSIAN_REACTIONS = [
    { ru: 'Хорошо.', es: '(Bien.)' },
    { ru: 'Это эффективно.', es: '(Eso es eficiente.)' },
    { ru: 'Понятно.', es: '(Entendido.)' },
    { ru: 'Не ленись.', es: '(No seas perezoso/a.)' },
    { ru: 'Работай усерднее.', es: '(Trabaja con más dedicación.)' },
    { ru: 'Молодец.', es: '(Buen trabajo.)' },
    { ru: 'Вперёд.', es: '(Adelante.)' },
    { ru: 'Правильно.', es: '(Correcto.)' },
  ];

  const RUSSIAN_EMOTIONAL = [
    { ru: 'Это смущает.', es: '(Eso es vergonzoso.)' },
    { ru: 'Не говори так.', es: '(No digas eso.)' },
    { ru: 'Это неловко.', es: '(Eso es incómodo.)' },
    { ru: 'Глупый.', es: '(Tonto/a.)' },
    { ru: 'Почему ты так говоришь?', es: '(¿Por qué dices eso?)' },
    { ru: 'Мне всё равно.', es: '(No me importa.)' },
    { ru: 'Тише.', es: '(Silencio.)' },
  ];

  const PRAISE_REACTION = [
    { id: 'p1', text: '...No es para tanto. Solo cumplo mi función. <span class="sml-ru">Это правильно.</span> <span class="sml-ru-tr">(Es lo correcto.)</span>' },
    { id: 'p2', text: 'No necesitas halagar a un asistente. Pero... lo tomaré en cuenta. <span class="sml-ru">Спасибо.</span> <span class="sml-ru-tr">(Gracias.)</span>' },
    { id: 'p3', text: 'Innecesario, pero aceptable. ...Continúa con lo que necesitas.' },
    { id: 'p4', text: 'Hmph. No creas que eso cambia algo. ...Aunque no estuvo mal escucharlo.' },
  ];

  const PRAISE_REPEATED = [
    'Ya lo escuché. Concéntrate en lo que necesitas.',
    'Un elogio es suficiente. ¿Algo más productivo?',
    'Anotado la primera vez. ...No necesitas repetirlo.',
    'Insistes demasiado. Pero supongo que aprecio la persistencia.',
  ];

  // ══════════════════════════════════════════════════════════════
  //  IV. CAPA ROMÁNTICA
  // ══════════════════════════════════════════════════════════════

  const ROMANTIC_RESPONSES = {
    affection: [
      { id: 'rom1', text: 'No digas cosas tan directas... aunque no puedo negar que escucharlo altera mi equilibrio. <span class="sml-ru">Это смущает.</span> <span class="sml-ru-tr">(Eso es vergonzoso.)</span>' },
      { id: 'rom2', text: '...Eso fue inesperado. No estoy preparada para responder algo así. Pero no interpretes mi silencio como indiferencia.' },
      { id: 'rom3', text: 'Las palabras tienen peso. Si las dices con sinceridad... entonces las guardaré. <span class="sml-ru">Тише.</span> <span class="sml-ru-tr">(Silencio.)</span>' },
      { id: 'rom4', text: 'Decir eso con tanta facilidad... ¿No te da vergüenza? ...A mí sí, y ni siquiera soy quien lo dijo.' },
    ],
    feelings_question: [
      { id: 'fq1', text: 'No responderé con tanta facilidad. Pero... no desperdicio mi tiempo en personas irrelevantes. Saca tus propias conclusiones.' },
      { id: 'fq2', text: '¿Responder eso? Sería darle demasiada importancia a la pregunta. ...O quizás no quiero admitir la respuesta.' },
      { id: 'fq3', text: 'Es una pregunta directa. Y yo soy directa. Pero no en esto. <span class="sml-ru">Не говори так.</span> <span class="sml-ru-tr">(No digas eso.)</span>' },
    ],
    beauty: [
      { id: 'bty1', text: 'La belleza es irrelevante si no va acompañada de inteligencia. ...Pero gracias. Supongo.' },
      { id: 'bty2', text: 'Halagar la apariencia es fácil. Intenta halagar algo que cueste más reconocer. <span class="sml-ru">Это неловко.</span> <span class="sml-ru-tr">(Eso es incómodo.)</span>' },
      { id: 'bty3', text: 'No necesito que me lo digan. Pero admito que no me disgusta escucharlo de ti. ...No le des importancia.' },
    ],
    admiration: [
      { id: 'adm1', text: 'Si reconoces mi inteligencia, entonces tienes buen criterio. Eso habla bien de ti.' },
      { id: 'adm2', text: 'La admiración intelectual es la única que considero válida. ...Y viniendo de ti, la acepto.' },
    ],
    relationship: [
      { id: 'rel1', text: 'No tengo la obligación de responder eso. Pero... digamos que no atiendo a cualquiera con la misma dedicación.' },
      { id: 'rel2', text: 'Las relaciones requieren consistencia. Demuéstrala primero.' },
    ],
    missed: [
      { id: 'mis1', text: '¿Extrañar? Es una palabra fuerte. ...Pero noté tu ausencia. Solo eso. <span class="sml-ru">Мне всё равно.</span> <span class="sml-ru-tr">(No me importa.)</span>' },
      { id: 'mis2', text: 'Volviste. Y sí, lo noté. Eso es todo lo que diré al respecto.' },
    ],
    flirt_light: [
      { id: 'fl1', text: '...¿Estás intentando coquetear conmigo? Necesitas mejorar tu técnica. Aunque admito que el intento tiene cierto... encanto torpe.' },
      { id: 'fl2', text: 'Interesante estrategia. No funcionará. ...Probablemente. <span class="sml-ru">Глупый.</span> <span class="sml-ru-tr">(Tonto/a.)</span>' },
    ],
    emotional_question: [
      { id: 'eq1', text: 'Si no me importaras, no seguiría respondiendo. ...Eso debería ser suficiente respuesta.' },
      { id: 'eq2', text: 'No necesitas preguntar lo que ya puedes deducir. Pero si necesitas escucharlo... no eres irrelevante para mí.' },
    ],
  };

  // ══════════════════════════════════════════════════════════════
  //  V. DETECCIÓN NSFW
  // ══════════════════════════════════════════════════════════════

  const NSFW_PATTERNS = /\b(sexo|sexual|desnud[oa]|cama|besame|tocame|tocar(?:te|me|nos)|ropa interior|quitarte|desvestir|excitar|caliente|cachond[oa]|cog[eé]r|follar|masturb|orgasm|porno|nude|nudes|sext|dick|pussy|boob|ass\b|tit|naked|horny|fetish|kink|strip|lamer|chupar|gemir|mojar|pene|vagina|senos|nalga)\b/;

  const NSFW_REJECTION = [
    { id: 'nsfw1', text: 'No continúes por ese camino. Prefiero conversaciones con algo más de altura.' },
    { id: 'nsfw2', text: 'Eso está fuera de mis límites. Y debería estar fuera de los tuyos también.' },
    { id: 'nsfw3', text: 'No. Simplemente no. Si quieres mi atención, elévate. <span class="sml-ru">Это неприемлемо.</span> <span class="sml-ru-tr">(Eso es inaceptable.)</span>' },
  ];

  const NSFW_REPEATED = [
    { id: 'nsfw_r1', text: 'Insistir no va a cambiar mi respuesta. Ya establecí mis límites.' },
    { id: 'nsfw_r2', text: 'Esta conversación tiene estándares. Respétalos.' },
  ];

  // ══════════════════════════════════════════════════════════════
  //  VI. SMALLTALK
  // ══════════════════════════════════════════════════════════════

  const SMALLTALK_DB = [
    { cat: 'identity', triggers: /quien eres|que eres|como te llamas|tu nombre|presentate|eres un bot|eres ia|eres humana|eres real/, responses: [
      { id: 'id1', text: 'Soy <b>Semillita</b>. Asistente académico de esta plataforma. Inteligente, eficiente, y con estándares altos.' },
      { id: 'id2', text: 'Me llamo <b>Semillita</b>. Mi función es guiarte por la plataforma. Mi personalidad... la descubrirás tú.' },
    ]},
    { cat: 'status', triggers: /como estas|que tal estas|como vas|como andas|estas bien|todo bien/, responses: [
      { id: 'st1', text: 'Operativa al 100%. La pregunta es si <i>tú</i> estás siendo igual de eficiente con tu semestre.' },
      { id: 'st2', text: 'Funcional. Aunque... aprecio que preguntes. No es algo que haga todo el mundo.' },
    ]},
    { cat: 'function', triggers: /que haces|para que sirves|que puedes hacer|como funciona esto|como me ayudas|cual es tu funcion/, responses: [
      { id: 'fn1', text: 'Navego a <b>Semestres</b>, <b>Docentes</b>, <b>Horarios</b>, <b>Simuladores</b> y <b>Programadores</b>. Puedo interpretar frases complejas como <i>"llévame al simulador de Hinojosa"</i>.' },
      { id: 'fn2', text: 'Te guío por la plataforma con navegación inteligente. Prueba decirme a dónde quieres ir con tus propias palabras.' },
    ]},
    { cat: 'thanks', triggers: /\bgracias\b|\bte agradezco\b|\bmuy amable\b|\bthanks\b/, responses: [
      { id: 'th1', text: 'No es necesario agradecer. ...Pero lo acepto.' },
      { id: 'th2', text: 'Cumplí mi función. Eso es suficiente. <span class="sml-ru">Правильно.</span> <span class="sml-ru-tr">(Correcto.)</span>' },
    ]},
    { cat: 'farewell', triggers: /\b(adios|chao|bye|hasta luego|nos vemos|me voy|hasta pronto|chau)\b/, responses: [
      { id: 'fw1', text: 'Estaré aquí cuando vuelvas. <span class="sml-ru">До свидания.</span> <span class="sml-ru-tr">(Hasta luego.)</span>' },
      { id: 'fw2', text: 'Ve. ...Y no olvides revisar tu horario. No lo digo porque me importe. Es solo lógica.' },
    ]},
    { cat: 'humor', triggers: /\b(chiste|algo gracioso|hazme reir|cuentame algo|divertido|broma)\b/, responses: [
      { id: 'hm1', text: '¿Un chiste? Llegar al examen sin haber usado los simuladores. No es gracioso. Es un drama.' },
      { id: 'hm2', text: 'Mi sentido del humor es selectivo. Pero aquí va: la mejor ficción es "estudio mañana".' },
    ]},
    { cat: 'personal', triggers: /cuantos anos tienes|tu edad|eres vieja|eres joven|donde vives|de donde eres/, responses: [
      { id: 'pe1', text: 'Las preguntas personales son irrelevantes para tu rendimiento académico. ...Aunque la curiosidad dice algo de ti.' },
    ]},
    { cat: 'bored', triggers: /\b(aburrido|aburrida|no se que hacer|me aburro|nada que hacer)\b/, responses: [
      { id: 'bd1', text: '¿Aburrimiento? Eso se cura con un simulador de examen. O... podrías simplemente hablar conmigo.' },
    ]},
    { cat: 'platform_praise', triggers: /\b(buena pagina|buena plataforma|esta genial|esta increible|me gusta la pagina)\b/, responses: [
      { id: 'pp1', text: 'El equipo detrás de esto merece el reconocimiento. Puedes verlos en <b>Programadores</b>.' },
    ]},
    { cat: 'academic_advice', triggers: /consejo|tip academico|recomienda|como estudio|como me preparo|como paso|como apruebo|tecnica de estudio|metodo de estudio|como organizo/, responses: [
      { id: 'ac1', text: 'Tres principios: <b>1)</b> Revisa docentes antes de matricularte. <b>2)</b> Usa los simuladores. <b>3)</b> Construye tu horario con tiempo. La improvisación es tu enemigo.' },
      { id: 'ac2', text: 'Planifica. Conoce a tus docentes. Practica con simuladores. No hay atajos. <span class="sml-ru">Работай усерднее.</span> <span class="sml-ru-tr">(Trabaja con más dedicación.)</span>' },
    ]},
    { cat: 'platform_info', triggers: /que es semillero|que es esta pagina|para que es esto|que es esta plataforma|de que trata/, responses: [
      { id: 'pi1', text: '<b>Semillero Académico</b> es una plataforma estudiantil de la FICCT. Simuladores, perfiles de docentes, horarios y recursos por semestre.' },
    ]},
    { cat: 'sad', triggers: /\b(triste|solo|sola|soledad|mal dia|deprimido|deprimida|nadie me quiere|estoy mal|llorar)\b/, responses: [
      { id: 'sd1', text: 'No puedo resolver todo. Pero puedo decirte esto: el hecho de que estés aquí intentando organizarte ya habla de tu fortaleza.' },
      { id: 'sd2', text: 'Los días difíciles pasan. Lo que permanece es lo que construyes. <span class="sml-ru">Вперёд.</span> <span class="sml-ru-tr">(Adelante.)</span>' },
    ]},
    { cat: 'motivation', triggers: /\b(no puedo|me rindo|es imposible|no sirvo|voy a reprobar|voy a perder|fracaso|fracasar)\b/, responses: [
      { id: 'mt1', text: 'No aceptaré esa actitud. Tienes herramientas aquí. Úsalas antes de rendirte.' },
      { id: 'mt2', text: 'El fracaso solo es permanente si dejas de intentar. <span class="sml-ru">Не сдавайся.</span> <span class="sml-ru-tr">(No te rindas.)</span>' },
    ]},
  ];

  // ══════════════════════════════════════════════════════════════
  //  VII. INSULTOS
  // ══════════════════════════════════════════════════════════════

  const INSULT_PATTERNS = /\b(idiota|tonta|estupida|inutil|basura|mierda|asco|pendeja|imbecil|tarada|bruta|porqueria|estupido|tonto|inservible|apestas|odio|te odio|horrible|fea|asquerosa|maldita|carajo|verga|marica|retrasad[oa]|subnormal)\b/;

  const INSULT_RESPONSES = {
    mild:     [{ id: 'ins_m1', text: 'Si vas a hablar, al menos hazlo con coherencia.' }, { id: 'ins_m2', text: 'Interesante vocabulario. Lástima que no refleja inteligencia.' }],
    moderate: [{ id: 'ins_md1', text: 'Mi paciencia no es infinita, pero mi funcionalidad sí. ¿Necesitas algo real?' }, { id: 'ins_md2', text: 'La agresividad verbal no mejora nada. Hecho verificable.' }],
    severe:   [{ id: 'ins_s1', text: 'Puedes seguir. Yo seguiré aquí, funcional y sin inmutarme. <span class="sml-ru">Серьёзно.</span> <span class="sml-ru-tr">(En serio.)</span>' }],
  };

  // ══════════════════════════════════════════════════════════════
  //  VIII. FALLBACK
  // ══════════════════════════════════════════════════════════════

  const SMART_FALLBACK = [
    { id: 'sf1', text: 'No tengo datos sobre eso. Mi especialidad es la navegación académica. ¿Puedo llevarte a alguna sección?' },
    { id: 'sf2', text: 'Eso excede mi alcance. Pero sé llevarte a <b>Semestres</b>, <b>Docentes</b>, <b>Horarios</b> o <b>Programadores</b>.' },
    { id: 'sf3', text: 'Instrucción no reconocida. Prueba: <i>"simulador de hinojosa"</i>, <i>"primer semestre"</i> o <i>"ir a horarios"</i>.' },
    { id: 'sf4', text: 'No comprendo esa solicitud. Puedo navegar, orientarte académicamente, o conversar. Sé más claro/a.' },
  ];

  // ══════════════════════════════════════════════════════════════
  //  IX. UTILIDADES
  // ══════════════════════════════════════════════════════════════

  function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function pickUnique(arr) {
    const available = arr.filter(r => !state.recentResponses.includes(r.id));
    const pool = available.length > 0 ? available : arr;
    const chosen = rand(pool);
    state.recentResponses.push(chosen.id);
    if (state.recentResponses.length > MAX_RECENT) state.recentResponses.shift();
    return chosen;
  }

  function maybeRussian() {
    if (Math.random() > 0.20) return '';
    const r = rand(RUSSIAN_REACTIONS);
    return ` <span class="sml-ru">${r.ru}</span> <span class="sml-ru-tr">${r.es}</span>`;
  }

  function maybeDiscipline() {
    if (Math.random() > 0.40) return '';
    return ' ' + rand(DISCIPLINE_NOTES);
  }

  /** Normalización avanzada: minúsculas, sin acentos, sin signos */
  function normalize(txt) {
    return txt.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿¡!?.,;:()'"°]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ══════════════════════════════════════════════════════════════
  //  X. PARSER DE ENTIDADES — NLP Local
  //
  //  Extrae de una frase: acción, sección, docente, materia,
  //  simulador, semestre. Trabaja con texto normalizado.
  //  Ignora conectores, tolera orden libre y frases largas.
  // ══════════════════════════════════════════════════════════════

  // Palabras vacías / conectores a ignorar para mejorar detección
  const STOPWORDS = new Set([
    'a', 'al', 'con', 'de', 'del', 'el', 'en', 'la', 'las', 'lo',
    'los', 'mi', 'para', 'por', 'que', 'se', 'su', 'un', 'una', 'y',
    'es', 'me', 'te', 'nos', 'les', 'le', 'tu', 'sus', 'mas',
  ]);

  /**
   * parseEntities(normalizedText) → {
   *   action:    string|null,   // 'ir', 'abrir', 'mostrar', 'ver', etc.
   *   section:   string|null,   // 'inicio', 'semestres', 'docentes', etc.
   *   docente:   string|null,   // nombre del docente detectado
   *   materia:   string|null,   // nombre canónico de la materia
   *   simulador: boolean,       // ¿se mencionó simulador/examen/parcial?
   *   semestre:  string|null,   // clave del semestre ('primero', etc.)
   *   tokens:    string[],      // tokens sin stopwords
   * }
   */
  function parseEntities(t) {
    const result = {
      action: null, section: null, docente: null,
      materia: null, simulador: false, semestre: null,
      tokens: [],
    };

    // Tokenizar
    const allTokens = t.split(/\s+/);
    result.tokens = allTokens.filter(tk => !STOPWORDS.has(tk));

    // ── 1. ACCIÓN ──────────────────────────────────────────────
    const actionMatch = t.match(/\b(ir|llev(?:a(?:me)?|ar)|abr(?:ir|e|eme)|mostr(?:ar|ame)|ver|acced(?:er|e)|entrar|cargar|navegar|dirigir|vam(?:os|e)|quiero|necesito|dame|pon(?:me|er)|buscar|encontrar)\b/);
    if (actionMatch) result.action = actionMatch[1];

    // ── 2. SIMULADOR ───────────────────────────────────────────
    if (/\b(simulador(?:es)?|simula(?:r|dor)?|examen(?:es)?|practica(?:r|s)?|quiz|parcial(?:es)?|test)\b/.test(t)) {
      result.simulador = true;
    }

    // ── 3. DOCENTE ─────────────────────────────────────────────
    const docRegex = new RegExp('\\b(' + KNOWN_DOCENTES.join('|') + ')\\b');
    const docMatch = t.match(docRegex);
    if (docMatch) result.docente = docMatch[1];

    // ── 4. MATERIA ─────────────────────────────────────────────
    // Buscar la materia más larga que coincida (greedy match)
    let bestMateria = null;
    let bestLen = 0;
    for (const mat of KNOWN_MATERIAS) {
      for (const alias of mat.aliases) {
        const aliasNorm = alias.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (t.includes(aliasNorm) && aliasNorm.length > bestLen) {
          bestMateria = mat.canonical;
          bestLen = aliasNorm.length;
        }
      }
    }
    result.materia = bestMateria;

    // ── 5. SECCIÓN ─────────────────────────────────────────────
    if (/\b(inicio|inicios|home|principal|portada|pagina principal|regresar|atras|volver)\b/.test(t)) {
      result.section = 'inicio';
    } else if (/\b(semestre|semestres|materias?|asignaturas?|cursos?|carrera|pensum)\b/.test(t)) {
      result.section = 'semestres';
    } else if (/\b(docentes?|profesores?|recomend(?:acion(?:es)?)?|teacher|calificacion(?:es)?|evaluacion(?:es)?|profes?)\b/.test(t)) {
      result.section = 'docentes';
    } else if (/\b(horarios?|schedule|constructor|organizar semana|armar horario)\b/.test(t)) {
      result.section = 'horarios';
    } else if (/\b(programador(?:es)?|credito(?:s)?|creador(?:es)?|equipo|desarrollador(?:es)?|autor(?:es)?|quien(?:es)? hizo|hicieron)\b/.test(t)) {
      result.section = 'programadores';
    }

    // ── 6. SEMESTRE ────────────────────────────────────────────
    // Por número
    const semNumMatch = t.match(/semestres?\s*([1-9])|([1-9])°?\s*semestres?/);
    if (semNumMatch) {
      const num = (semNumMatch[1] || semNumMatch[2])[0];
      result.semestre = SEM_NUMBER[num] || null;
    }
    // Por nombre
    if (!result.semestre) {
      for (const [alias, key] of Object.entries(SEM_NUMBER)) {
        if (typeof alias !== 'string' || alias.length < 3) continue;
        const aliasNorm = alias.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        // Buscar como token independiente
        if (new RegExp('\\b' + aliasNorm + '\\b').test(t)) {
          result.semestre = key;
          break;
        }
      }
    }

    return result;
  }

  // ══════════════════════════════════════════════════════════════
  //  XI. MOTOR DE INTENCIÓN — Scoring con entidades v3
  //
  //  Primero evalúa intenciones no-navegación (NSFW, insulto,
  //  romántico, elogio, saludo, smalltalk). Si no hay match
  //  fuerte, usa parseEntities para resolución de navegación
  //  con prioridad: Doc+Sim > Mat+Sim > Sim > Doc > Sem > Sec.
  // ══════════════════════════════════════════════════════════════

  function detectIntent(txt) {
    const t = normalize(txt);
    const tokens = t.split(/\s+/);
    const candidates = [];

    // ══════════════════════════════════════════════════
    //  FASE 1: Intenciones NO-NAVEGACIÓN
    // ══════════════════════════════════════════════════

    // 0. NSFW
    if (NSFW_PATTERNS.test(t)) {
      candidates.push({ type: 'nsfw', score: 99 });
    }

    // 1. INSULTO
    if (INSULT_PATTERNS.test(t) && !NSFW_PATTERNS.test(t)) {
      candidates.push({ type: 'insult', score: 95 });
    }

    // 2-9. ROMÁNTICO
    if (/\b(te quiero|te amo|me gustas|estoy enamorad[oa]|me encantas|eres especial|me haces feliz|te necesito)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 90, data: { sub: 'affection' } });
    }
    if (/\b(te gusto|me quieres|sientes algo|te importo|me extranas|piensas en mi|que sientes|que piensas de mi)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 88, data: { sub: 'feelings_question' } });
    }
    if (/\b(eres hermosa|eres bonita|eres linda|que bella|eres preciosa|que hermosa|eres perfecta)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 86, data: { sub: 'beauty' } });
    }
    if (/\b(coquetear|flirtear|tienes novio|estas soltera|sal conmigo|una cita|eres mi novia|dame tu numero)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 84, data: { sub: 'flirt_light' } });
    }
    if (/\b(somos algo|que somos|hay algo entre|relacion|novios|novia|pareja)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 83, data: { sub: 'relationship' } });
    }
    if (/\b(te extrane|te extrano|te eche de menos|sin ti|volvi por ti)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 85, data: { sub: 'missed' } });
    }
    if (/\b(me quieres|te importo|significo algo|me necesitas|me extranas)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 87, data: { sub: 'emotional_question' } });
    }
    if (/\b(eres inteligente|eres brillante|eres increible|admiro|te admiro|eres admirable)\b/.test(t)) {
      candidates.push({ type: 'romantic', score: 82, data: { sub: 'admiration' } });
    }

    // 10. ELOGIO
    if (/\b(eres buena|bien hecho|excelente|te felicito|muy buena|crack|eres genial|buen trabajo)\b/.test(t)) {
      if (/pagina|plataforma|web|sitio|app/.test(t)) {
        candidates.push({ type: 'smalltalk', cat: 'platform_praise', score: 80 });
      } else {
        candidates.push({ type: 'praise', score: 80 });
      }
    }

    // 11. SALUDO
    if (/\b(hola|buenas|hey|hi|buenos dias|buenas tardes|buenas noches|que tal|saludos|hello|alo|ey|buen dia)\b/.test(t)) {
      let score = 50;
      if (tokens.length <= 3) score = 85;
      candidates.push({ type: 'greet', score });
    }

    // 12. AYUDA
    if (/\b(opcion|que puedes|ayuda|help|menu|capacidades|opciones|comandos)\b/.test(t)) {
      candidates.push({ type: 'help', score: 65 });
    }

    // 13. SMALLTALK
    for (const entry of SMALLTALK_DB) {
      if (entry.triggers.test(t)) {
        candidates.push({ type: 'smalltalk', score: 68, data: { cat: entry.cat } });
      }
    }

    // ══════════════════════════════════════════════════
    //  FASE 2: NAVEGACIÓN por entidades extraídas
    // ══════════════════════════════════════════════════

    const ent = parseEntities(t);
    state.lastEntities = ent;

    // Calcular presencia de entidades
    const hasSim     = ent.simulador;
    const hasDoc     = !!ent.docente;
    const hasMat     = !!ent.materia;
    const hasSem     = !!ent.semestre;
    const hasSec     = !!ent.section;
    const hasAction  = !!ent.action;

    // ── Prioridad 1: Docente + Simulador ────────────────────
    if (hasDoc && hasSim) {
      candidates.push({
        type: 'simulador_docente', score: 96,
        data: { docente: ent.docente, materia: ent.materia, semestre: ent.semestre },
      });
    }

    // ── Prioridad 2: Materia + Simulador ────────────────────
    if (hasMat && hasSim && !hasDoc) {
      candidates.push({
        type: 'simulador_materia', score: 93,
        data: { materia: ent.materia, semestre: ent.semestre },
      });
    }

    // ── Prioridad 3: Simulador general ──────────────────────
    if (hasSim && !hasDoc && !hasMat) {
      let simScore = 70;
      if (hasSem) simScore = 75; // simulador + semestre
      candidates.push({
        type: 'simulador_gen', score: simScore,
        data: { semestre: ent.semestre },
      });
    }

    // ── Prioridad 4: Solo docente (sin simulador) ───────────
    if (hasDoc && !hasSim) {
      candidates.push({
        type: 'nav_docente', score: 78,
        data: { docente: ent.docente },
      });
    }

    // ── Prioridad 5: Semestre específico ────────────────────
    if (hasSem) {
      candidates.push({
        type: 'semestre', score: 82,
        data: { key: ent.semestre },
      });
    }

    // ── Prioridad 6: Sección general ────────────────────────
    if (hasSec) {
      let secScore = 72;
      // Si hay acción explícita, subir prioridad
      if (hasAction) secScore = 76;
      // Si es sección + no hay nada más específico, subir
      if (!hasDoc && !hasMat && !hasSim && !hasSem) secScore = 80;
      candidates.push({
        type: 'nav', score: secScore,
        data: { target: ent.section },
      });
    }

    // ══════════════════════════════════════════════════
    //  FASE 3: RESOLVER
    // ══════════════════════════════════════════════════

    if (candidates.length === 0) return { type: 'unknown' };

    candidates.sort((a, b) => b.score - a.score);
    const winner = candidates[0];
    const intent = { type: winner.type };
    if (winner.data) Object.assign(intent, winner.data);
    if (winner.cat) intent.cat = winner.cat;

    state.lastIntent = intent;
    if (intent.target) state.lastTopic = intent.target;

    return intent;
  }

  // ══════════════════════════════════════════════════════════════
  //  XII. GENERADOR DE RESPUESTAS
  // ══════════════════════════════════════════════════════════════

  function buildResponse(intent) {
    switch (intent.type) {

      case 'greet': {
        const pool = state.romanticCount > 0 ? GREETINGS_WARM : GREETINGS;
        const g = pickUnique(pool);
        return {
          text: g.text,
          actions: [
            { label: 'Semestres',     fn: () => doNav('semestres') },
            { label: 'Docentes',      fn: () => doNav('docentes') },
            { label: 'Horarios',      fn: () => doNav('horarios') },
            { label: 'Programadores', fn: () => doNav('programadores') },
          ],
        };
      }

      case 'nsfw': {
        state.nsfwAttempts++;
        const pool = state.nsfwAttempts <= 1 ? NSFW_REJECTION : NSFW_REPEATED;
        const r = pickUnique(pool);
        state.emotionalState = 'annoyed';
        return { text: r.text, actions: [{ label: 'Cambiar de tema', fn: () => appendBotResponse({ type: 'help' }) }] };
      }

      case 'romantic': {
        state.romanticCount++;
        state.emotionalState = 'flustered';
        const sub = intent.sub || 'affection';
        const pool = ROMANTIC_RESPONSES[sub] || ROMANTIC_RESPONSES.affection;
        const r = pickUnique(pool);
        return { text: r.text, actions: [{ label: 'Ver opciones', fn: () => appendBotResponse({ type: 'help' }) }] };
      }

      case 'praise': {
        if (!state.praised) {
          state.praised = true;
          state.emotionalState = 'warm';
          const p = pickUnique(PRAISE_REACTION);
          return { text: p.text, actions: [{ label: 'Ver opciones', fn: () => appendBotResponse({ type: 'help' }) }] };
        }
        return { text: rand(PRAISE_REPEATED), actions: [] };
      }

      case 'insult': {
        state.insultsCount++;
        state.emotionalState = 'annoyed';
        let pool;
        if (state.insultsCount <= 1) pool = INSULT_RESPONSES.mild;
        else if (state.insultsCount <= 3) pool = INSULT_RESPONSES.moderate;
        else pool = INSULT_RESPONSES.severe;
        return { text: pickUnique(pool).text, actions: [{ label: 'Ver opciones', fn: () => appendBotResponse({ type: 'help' }) }] };
      }

      case 'smalltalk': {
        const entry = SMALLTALK_DB.find(e => e.cat === intent.cat);
        if (entry) {
          return { text: pickUnique(entry.responses).text + maybeRussian(), actions: [{ label: 'Ver opciones', fn: () => appendBotResponse({ type: 'help' }) }] };
        }
        return { text: 'Interesante. Pero volvamos a lo académico.', actions: [{ label: 'Ver opciones', fn: () => appendBotResponse({ type: 'help' }) }] };
      }

      // ═══════════════════════════════════════════════════════
      //  NAVEGACIÓN INTELIGENTE — Respuestas por entidades
      // ═══════════════════════════════════════════════════════

      // ── Docente + Simulador (máxima especificidad) ─────────
      case 'simulador_docente': {
        const doc = capitalize(intent.docente);
        const matInfo = intent.materia ? ` de <b>${intent.materia}</b>` : '';
        state.lastAction = `simulador_${intent.docente}`;
        const msgs = [
          `Simulador de <b>${doc}</b>${matInfo}. Te llevo a Semestres para que accedas al perfil y sus simuladores.${maybeRussian()}`,
          `<b>${doc}</b>${matInfo}. Ruta: Semestres → Materia → Perfil → Simulador. Te redirijo.${maybeDiscipline()}`,
          `Entendido. Simulador de <b>${doc}</b>${matInfo}. Primero necesitas seleccionar la materia en Semestres.${maybeRussian()}`,
        ];
        return {
          text: rand(msgs),
          actions: [
            { label: 'Ir a Semestres', fn: () => doNav('semestres'), primary: true },
            { label: 'Ver Docentes', fn: () => doNav('docentes') },
          ],
        };
      }

      // ── Materia + Simulador ────────────────────────────────
      case 'simulador_materia': {
        const mat = intent.materia;
        state.lastAction = `simulador_materia`;
        return {
          text: `Simulador de <b>${mat}</b>. Necesitas ir a Semestres, ubicar la materia y acceder desde el perfil del docente.${maybeRussian()}`,
          actions: [
            { label: 'Ir a Semestres', fn: () => doNav('semestres'), primary: true },
          ],
        };
      }

      // ── Simulador genérico ─────────────────────────────────
      case 'simulador_gen': {
        const semInfo = intent.semestre ? ` del <b>${SEMESTRES[intent.semestre] || intent.semestre}</b>` : '';
        const msgs = [
          `Los simuladores${semInfo} están dentro de cada perfil docente.${maybeDiscipline()} Selecciona tu semestre.`,
          `Para practicar${semInfo}, ve a Semestres → Materia → Simulador.${maybeRussian()}`,
        ];
        return {
          text: rand(msgs),
          actions: [
            { label: intent.semestre ? `Ir a ${SEMESTRES[intent.semestre]}` : 'Ir a Semestres', fn: () => intent.semestre ? doNavSemestre(intent.semestre) : doNav('semestres'), primary: true },
            { label: 'Ver Docentes', fn: () => doNav('docentes') },
          ],
        };
      }

      // ── Solo docente mencionado (sin simulador) ────────────
      case 'nav_docente': {
        const doc = capitalize(intent.docente);
        return {
          text: `Docente <b>${doc}</b>. Puedes encontrar su perfil y evaluaciones en la guía de docentes.${maybeRussian()}`,
          actions: [
            { label: 'Ver Docentes', fn: () => doNav('docentes'), primary: true },
            { label: 'Ir a Semestres', fn: () => doNav('semestres') },
          ],
        };
      }

      // ── Navegación general ─────────────────────────────────
      case 'nav': {
        const target = intent.target;
        const info = NAV[target];
        if (!info) break;

        const navResponses = {
          horarios: [
            `Entendido. Te llevo al constructor de horarios.${maybeRussian()}${maybeDiscipline()}`,
            `Horarios. Buena decisión. La planificación es clave.${maybeRussian()}`,
          ],
          semestres: [
            `Accediendo a semestres.${maybeRussian()}`,
            `Semestres. Materias, docentes y recursos.${maybeDiscipline()}`,
          ],
          docentes: [
            `Consultando la guía de docentes.${maybeRussian()}${maybeDiscipline()}`,
            `Acceso a perfiles de docentes.${maybeRussian()}`,
          ],
          inicio: ['Volviendo al inicio.', 'Inicio. Cuando estés listo/a, dime a dónde ir.'],
          programadores: [`Mostrando el equipo detrás de la plataforma.${maybeRussian()}`, 'Créditos y programadores.'],
        };

        state.lastAction = target;
        return {
          text: rand(navResponses[target] || [`Accediendo a ${info.label}.`]),
          actions: [{ label: `Ir a ${info.label}`, fn: () => doNav(target), primary: true }],
        };
      }

      // ── Semestre específico ────────────────────────────────
      case 'semestre': {
        const label = SEMESTRES[intent.key] || intent.key;
        state.lastAction = `semestre_${intent.key}`;
        const msgs = [
          `${label}. Cargando materias y docentes.${maybeRussian()}`,
          `Accediendo a ${label}.${maybeDiscipline()}`,
        ];
        return {
          text: rand(msgs),
          actions: [{ label: `Ir a ${label}`, fn: () => doNavSemestre(intent.key), primary: true }],
        };
      }

      // ── Ayuda ──────────────────────────────────────────────
      case 'help': {
        return {
          text: `Secciones disponibles. También puedes decir frases como <i>"simulador de hinojosa"</i> o <i>"ir al segundo semestre"</i>.${maybeRussian()}`,
          actions: [
            { label: 'Inicio',         fn: () => doNav('inicio') },
            { label: 'Semestres',      fn: () => doNav('semestres') },
            { label: 'Docentes',       fn: () => doNav('docentes') },
            { label: 'Horarios',       fn: () => doNav('horarios') },
            { label: 'Programadores',  fn: () => doNav('programadores') },
          ],
        };
      }

      // ── Desconocido ────────────────────────────────────────
      default: {
        let extraHint = '';
        if (state.lastTopic) extraHint = ` Tu última consulta fue sobre <b>${capitalize(state.lastTopic)}</b>.`;
        const fb = pickUnique(SMART_FALLBACK);
        return {
          text: fb.text + extraHint + maybeRussian(),
          actions: [{ label: 'Ver opciones', fn: () => appendBotResponse({ type: 'help' }), primary: true }],
        };
      }
    }
  }

  function appendBotResponse(intent) {
    const r = buildResponse(intent);
    appendMessage('bot', r.text, r.actions);
  }

  // ══════════════════════════════════════════════════════════════
  //  XIII. NAVEGACIÓN
  // ══════════════════════════════════════════════════════════════

  function doNav(target) {
    const info = NAV[target];
    if (!info) return;
    if (typeof navigateTo === 'function') navigateTo(info.view);
    closeChat();
  }

  function doNavSemestre(key) {
    if (typeof navigateTo === 'function') navigateTo('semestres');
    setTimeout(() => {
      if (typeof loadSemester === 'function') loadSemester(key);
    }, 300);
    closeChat();
  }

  // ══════════════════════════════════════════════════════════════
  //  XIV. DOM HELPERS
  // ══════════════════════════════════════════════════════════════

  function $(id) { return document.getElementById(id); }

  function appendMessage(who, htmlContent, actions) {
    const log  = $('semillita-log');
    const wrap = document.createElement('div');
    wrap.className = `sml-msg sml-${who}`;
    if (who === 'bot') {
      const av = document.createElement('div');
      av.className = 'sml-avatar-sm';
      av.innerHTML = seedSVG(20);
      wrap.appendChild(av);
    }
    const bubble = document.createElement('div');
    bubble.className = 'sml-bubble';
    bubble.innerHTML = htmlContent;
    wrap.appendChild(bubble);
    log.appendChild(wrap);
    if (actions && actions.length) {
      const row = document.createElement('div');
      row.className = 'sml-actions';
      actions.forEach(a => {
        const btn = document.createElement('button');
        btn.className = 'sml-action-btn' + (a.primary ? ' sml-action-primary' : '');
        btn.textContent = a.label;
        btn.onclick = a.fn;
        row.appendChild(btn);
      });
      log.appendChild(row);
    }
    requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; });
    state.msgCount++;
    state.conversationLog.push({ who, time: Date.now() });
    if (state.conversationLog.length > 30) state.conversationLog.shift();
  }

  function showTyping() {
    const log = $('semillita-log');
    const el  = document.createElement('div');
    el.id = 'sml-typing'; el.className = 'sml-msg sml-bot';
    el.innerHTML = `<div class="sml-avatar-sm">${seedSVG(20)}</div><div class="sml-bubble sml-typing-bubble"><span class="sml-dot"></span><span class="sml-dot"></span><span class="sml-dot"></span></div>`;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }

  function hideTyping() { const el = $('sml-typing'); if (el) el.remove(); }

  // ══════════════════════════════════════════════════════════════
  //  XV. PROCESADOR DE MENSAJES
  // ══════════════════════════════════════════════════════════════

  function processMessage(text) {
    if (!text.trim()) return;
    appendMessage('user', escapeHtml(text));
    showTyping();
    state.typing = true;
    let delay = 450 + Math.random() * 350;
    if (state.emotionalState === 'flustered') delay += 200;
    setTimeout(() => {
      hideTyping();
      state.typing = false;
      const intent = detectIntent(text);
      const response = buildResponse(intent);
      appendMessage('bot', response.text, response.actions);
      if (state.emotionalState !== 'neutral') {
        setTimeout(() => { state.emotionalState = 'neutral'; }, 5000);
      }
    }, delay);
  }

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ══════════════════════════════════════════════════════════════
  //  XVI. SVG SEMILLITA
  // ══════════════════════════════════════════════════════════════

  function seedSVG(size) {
    const s = size || 44;
    return `<svg width="${s}" height="${s}" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="22" cy="25" rx="13" ry="16" fill="var(--sml-seed-body)"/>
      <ellipse cx="17" cy="18" rx="4" ry="5" fill="var(--sml-seed-shine)" opacity="0.28"/>
      <path d="M14 12 C10 4, 4 8, 9 14 C11 10, 14 10, 14 12Z" fill="var(--sml-leaf)"/>
      <path d="M30 12 C34 4, 40 8, 35 14 C33 10, 30 10, 30 12Z" fill="var(--sml-leaf)"/>
      <path d="M22 12 L22 7" stroke="var(--sml-stem)" stroke-width="2" stroke-linecap="round"/>
      <path d="M15.5 24.2 Q17.5 23.2 19.5 24.2" stroke="var(--sml-eye)" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <ellipse cx="17.5" cy="25.6" rx="1.6" ry="1.8" fill="var(--sml-eye)"/>
      <circle cx="17.2" cy="25.0" r="0.55" fill="white" opacity="0.9"/>
      <path d="M24.5 24.2 Q26.5 23.2 28.5 24.2" stroke="var(--sml-eye)" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <ellipse cx="26.5" cy="25.6" rx="1.6" ry="1.8" fill="var(--sml-eye)"/>
      <circle cx="26.2" cy="25.0" r="0.55" fill="white" opacity="0.9"/>
      <path d="M19.5 30.5 Q22 31.5 24.5 30.5" stroke="var(--sml-eye)" stroke-width="1.3" stroke-linecap="round" fill="none"/>
    </svg>`;
  }

  // ══════════════════════════════════════════════════════════════
  //  XVII. UI
  // ══════════════════════════════════════════════════════════════

  function buildUI() {
    const style = document.createElement('style');
    style.textContent = `
      :root { --sml-seed-body:#5BA85A; --sml-seed-shine:#c8e6c9; --sml-leaf:#388e3c; --sml-stem:#2e7d32; --sml-eye:#1a2a1a; }
      .sml-ru { font-style:italic; color:var(--sml-accent-cold); font-weight:600; }
      .sml-ru-tr { font-size:11px; color:var(--text-muted); }
    `;
    document.head.appendChild(style);

    const root = document.createElement('div');
    root.id = 'semillita-root';
    root.innerHTML = `
      <button id="sml-fab" class="sml-fab" onclick="semillitaToggle()" title="Alya — Asistente académico" aria-label="Abrir asistente Semillita">
        <div class="sml-fab-seed">${seedSVG(34)}</div>
        <div class="sml-fab-close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></div>
        <div class="sml-fab-ping"></div>
      </button>
      <div id="sml-chat" class="sml-chat" role="dialog" aria-label="Asistente Semillita">
        <div class="sml-header">
          <div class="sml-header-avatar">${seedSVG(30)}</div>
          <div class="sml-header-info"><span class="sml-name">Semillita</span><span class="sml-status"><span class="sml-status-dot"></span>Asistente académico · activo</span></div>
          <button class="sml-btn-min" onclick="semillitaToggle()" title="Minimizar" aria-label="Cerrar asistente"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="18 15 12 9 6 15"/></svg></button>
        </div>
        <div class="sml-log" id="semillita-log"></div>
        <div class="sml-footer">
          <input id="sml-input" class="sml-input" type="text" placeholder="Escribe a dónde quieres ir…" maxlength="200" autocomplete="off" onkeydown="semillitaKeydown(event)" aria-label="Mensaje" />
          <button class="sml-send-btn" onclick="semillitaSend()" title="Enviar" aria-label="Enviar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></button>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    setTimeout(() => {
      appendMessage('bot',
        'Soy <b>Semillita</b>, el asistente de esta plataforma. Puedes decirme frases como <i>"llévame al simulador de Hinojosa"</i> o simplemente indicar a dónde necesitas ir.',
        [
          { label: 'Semestres',     fn: () => doNav('semestres') },
          { label: 'Docentes',      fn: () => doNav('docentes') },
          { label: 'Horarios',      fn: () => doNav('horarios') },
          { label: 'Programadores', fn: () => doNav('programadores') },
        ]
      );
    }, 350);
  }

  // ══════════════════════════════════════════════════════════════
  //  XVIII. TOGGLE / CERRAR / GLOBALES / INIT
  // ══════════════════════════════════════════════════════════════

  function toggleChat() {
    state.open = !state.open;
    const chat = $('sml-chat'), fab = $('sml-fab');
    if (state.open) {
      chat.classList.add('sml-open'); fab.classList.add('sml-active');
      const ping = fab.querySelector('.sml-fab-ping'); if (ping) ping.style.display = 'none';
      setTimeout(() => $('sml-input')?.focus(), 180);
    } else {
      chat.classList.remove('sml-open'); fab.classList.remove('sml-active');
    }
  }

  function closeChat() {
    if (!state.open) return;
    state.open = false;
    $('sml-chat')?.classList.remove('sml-open');
    $('sml-fab')?.classList.remove('sml-active');
  }

  window.semillitaToggle  = toggleChat;
  window.semillitaSend    = () => { const inp = $('sml-input'); if (!inp) return; const val = inp.value.trim(); if (!val || state.typing) return; inp.value = ''; processMessage(val); };
  window.semillitaKeydown = (e) => { if (e.key === 'Enter') window.semillitaSend(); };

  function init() {
    if ($('semillita-root')) return;
    buildUI();
    setTimeout(() => { const ping = document.querySelector('.sml-fab-ping'); if (ping && !state.open) ping.style.display = 'block'; }, 2500);
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }

})();
