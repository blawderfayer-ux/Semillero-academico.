// ================================================================
//  RECOMENDACIÓN DOCENTE — Datos EXACTOS del archivo LaTeX oficial
//  FICCT · Universidad Autónoma Gabriel René Moreno · 1/2026
//  Fuente: evaluacion_v21.tex
//
//  Campos por docente:
//    n  = Nombre del docente
//    e  = Calificación ENSEÑANZA  (G=Bueno · Y=Regular · O=Malo · R=Muy Malo)
//    p  = Calificación PASAR      (G=Bueno · Y=Regular · O=Malo · R=Muy Malo)
//    c  = Comentario literal del LaTeX
// ================================================================

// ── Paleta de colores (idéntica al mapeo indicado) ─────────────
const REC_COLORS = {
  G: { bg: '#22c55e', label: 'Bueno'    },
  Y: { bg: '#facc15', label: 'Regular'  },
  O: { bg: '#f97316', label: 'Malo'     },
  R: { bg: '#ef4444', label: 'Muy Malo' },
};

// ── Datos completos del LaTeX ──────────────────────────────────
const REC_DATA = {
  1: [
    { mat: 'CÁLCULO I', docs: [
      { n: 'Tejerina Guerra Julio',           e:'Y', p:'G', c:'Su ayudante imparte las clases; basta con base de secundaria para aprobar.' },
      { n: 'Justiniano Roca Ronald',          e:'O', p:'Y', c:'Muy pasable. Primer práctico son 1000 ejercicios para desanimar; dedicar 1 semana por práctico.' },
      { n: 'Morales Mendez Magaly',           e:'Y', p:'Y', c:'Enseña muy bien; temario extenso y exámenes exigentes.' },
      { n: 'Durán Céspedes Berthy Ronald',    e:'R', p:'R', c:'Evitar matricularse con él a toda costa.' },
      { n: 'Carreño Pereira Andres',          e:'Y', p:'Y', c:'Enseña bien; practicar prácticos largos. Apuntes y asistencia son clave para aprobar.' },
      { n: 'Siles Muñoz Felix',               e:'G', p:'O', c:'Dominar su método; no acepta otro. Examen grupal: no provocarlo.' },
      { n: 'Abarca Sota Nancy',               e:'Y', p:'G', c:'Sitúate adelante y mantén buena relación con la docente; suele tener consideración.' },
      { n: 'Valdelomar Orellana Tomas',       e:'G', p:'G', c:'Práctico a conciencia; comprar su libro da puntos. Asistencia perfecta puede aprobarte con 45.' },
      { n: 'Calizaya Ajhuacho Magno Edwin',   e:'Y', p:'G', c:'Buen docente aunque tímido; muy pasable. No copien ni lo hagan enojar.' },
      { n: 'Miranda Carrasco Carlos',         e:'G', p:'R', c:'Enseña muy bien pero exámenes difíciles. Llegar puntual; cierra la puerta con llave.' },
      { n: 'Avendaño Gonzales Eudal',         e:'Y', p:'Y', c:'Transcribir su libro y hacer todos los prácticos. No hacerlo enojar.' },
      { n: 'Acosta Cabezas Bartolo Javier',   e:'R', p:'G', c:'Recomendado solo para quienes repiten segunda vez o tienen base sólida.' },
      { n: 'Oropeza Claure Gustavo Adolfo',   e:'O', p:'G', c:'No estricto con tareas; da oportunidades de recuperación, pero enseñanza deficiente.' },
      { n: 'Amador Lopez Nancy Rosalva',      e:'Y', p:'G', c:'Buena docente da artas oportunidades y exámenes fáciles.' },
    ]},
    { mat: 'ESTRUCTURAS DISCRETAS', docs: [
      { n: 'Martínez Cardona Sarah Mirna',    e:'O', p:'G', c:'Enseña solo lo básico; ser autodidacta con videos Jeff-FICCT. Repechaje desde 35.' },
      { n: 'Miranda Carrasco Carlos',         e:'G', p:'R', c:'Enseña muy bien pero exámenes difíciles. Llegar puntual; cierra la puerta con llave.' },
      { n: 'Gutiérrez Bruno Katime Esther',   e:'Y', p:'Y', c:'Estudiar de sus prácticos, de ahí salen las preguntas del examen.' },
      { n: 'Vargas Castillo Ciro Edgar',      e:'R', p:'R', c:'Llegar siempre temprano; hay nota por asistencia, prácticos y exámenes sorpresa.' },
      { n: 'Zabala Quiroz Nolberto',          e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'FÍSICA I', docs: [
      { n: 'Cayoja Lucana Victor Milton',     e:'O', p:'Y', c:'No explica bien; estudiar de modelos de examen disponibles.' },
      { n: 'Cano Céspedes Jorge',             e:'Y', p:'Y', c:'Si haces feria te pone 10 pts. No explica bien; ser autodidacta.' },
      { n: 'Ortiz Arteaga Victor Hugo',       e:'G', p:'G', c:'Estudiar de sus prácticos, de ahí salen las preguntas del examen.' },
      { n: 'Roman Roca Rufino Wilberto',      e:'Y', p:'R', c:'Inscribirse solo con base sólida en física; no valoriza el laboratorio.' },
      { n: 'Sánchez Velasco Enrique',         e:'R', p:'Y', c:'Su explicación no es la más clara, pero los exámenes no son excesivamente difíciles.' },
      { n: 'Lamas Rodríguez Marcos',          e:'O', p:'O', c:'Exámenes sacados de sus prácticos. Se permite formulario y calculadora.' },
      { n: 'Calderón Flores Modesto Frankl',  e:'Y', p:'G', c:'Conseguir la mayor cantidad de puntos extras (plus).' },
      { n: 'Lazo Arteaga Carlos Roberto',     e:'Y', p:'Y', c:'No enseña; la materia se sostiene con práctica continua y el laboratorio.' },
      { n: 'Araníbar Quiroz Mónica',          e:'Y', p:'O', c:'Estudiar sus prácticos y ejercicios de clase; de ahí salen los exámenes.' },
      { n: 'Sánchez Hervas José Gabriel',     e:'G', p:'G', c:'Buen docente; explica bien y los exámenes son de dificultad razonable.' },
      { n: 'Artunduaga Vasquez Adrian Ricardo',e:'Y', p:'G', c:'Su avance es de PDF, repechaje desde 35pt y si tienes lab 12-15 te pone 51.' },
    ]},
    { mat: 'INGLÉS TÉCNICO I', docs: [
      { n: 'Claure Medrano de Oropeza Eliz',  e:'O', p:'R', c:'Muy estricta: si la tarea está mal, no la revisa. Docente muy exigente.' },
      { n: 'Oropeza Claure Gustavo Adolfo',   e:'O', p:'G', c:'No es estricto con las tareas pero el examen es igual al de su madre.' },
    ]},
    { mat: 'INTRODUCCIÓN A LA INFORMÁTICA', docs: [
      { n: 'Contreras Villegas Juan Carlos',  e:'G', p:'Y', c:'Enseña bien; aprovechar el proyecto (10 pts) y trabajar en buen grupo.' },
      { n: 'López Winnipeg Mario Milton',     e:'O', p:'Y', c:'Recomendado solo con base previa. Aprovechar los laboratorios al máximo.' },
      { n: 'Garzón Cuéllar Angélica',         e:'Y', p:'Y', c:'Enseña bien si se le dedica tiempo. Hacer los prácticos por cuenta propia.' },
      { n: 'Veizaga Gonzales Josue Obed',     e:'G', p:'Y', c:'Enseña bien la lógica; requiere intuición y mucha práctica para aprobar.' },
      { n: 'Zuna Villagómez Ricardo',         e:'O', p:'G', c:'No apto para nuevos; clases aburridas. Exámenes fieles a su enseñanza, repite examen.' },
      { n: 'Aliaga Howard Sharon Kenny',      e:'Y', p:'Y', c:'Exámenes basados íntegramente en sus prácticos.' },
      { n: 'Mollo Mamani Alberto',            e:'G', p:'Y', c:'Excelente base; prácticos a conciencia ya que de ahí sale el examen en computadora.' },
      { n: 'Tapia Flores Luis Percy',         e:'G', p:'O', c:'Estudiar de sus prácticos y ver sus videos de YouTube.' },
    ]},
    { mat: 'DIBUJO MECÁNICO EN CAD', docs: [
      { n: 'Justiniano Suárez Mixy',          e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'INTRODUCCIÓN A LA ROBÓTICA', docs: [
      { n: 'Flores Guzmán Valentín Victor',   e:'O', p:'G', c:'Muy pasable: examen teórico más proyecto. El auxiliar es clave.' },
    ]},
    { mat: 'MET. DE LA INVESTIGACIÓN', docs: [
      { n: 'Pérez Delgadillo Shirley Eulal',  e:'O', p:'G', c:'Pasable; desarrollar tema de exposición todo el semestre. Estudiar los 2 exámenes.' },
      { n: 'Oropeza Claure Gustavo Adolfo',   e:'', p:'', c:'Nuevo docente en la materia.' },
      { n: 'Cáceres Cindy',                   e:'', p:'', c:'Nuevo docente en la materia.' },
      { n: 'Schmitter Schmitter Eidy',         e:'Y', p:'G', c:'La mejor de Metodología; su materia consiste en resumir el libro que da. Opción recomendada.' },
    ]},
  ],

  2: [
    { mat: 'ÁLGEBRA LINEAL', docs: [
      { n: 'Cortez Uzeda Julio Martin',       e:'G', p:'Y', c:'Practicar full modelos de examen y tener un buen formulario.' },
      { n: 'Gutiérrez Bruno Katime Esther',   e:'Y', p:'Y', c:'Estudiar de sus prácticos, de ahí salen las preguntas del examen.' },
      { n: 'Gianella Peredo Eduardo',         e:'Y', p:'R', c:'Más difícil que su hermano; exige dominar bien su metodología.' },
    ]},
    { mat: 'CÁLCULO II', docs: [
      { n: 'Morales Mendez Magaly',           e:'G', p:'Y', c:'Hacer todas sus tareas y aprovechar bien los primeros exámenes.' },
      { n: 'Velasco Guamán Angel',            e:'Y', p:'O', c:'Se ausenta con frecuencia y avisa a último momento.' },
      { n: 'Guarachi Solano Jonathan Felix',  e:'O', p:'G', c:'Los ejercicios del libro que entrega salen en el examen; estudiar de ahí.' },
      { n: 'Carreño Pereira Andres',          e:'Y', p:'Y', c:'Cuaderno al día + prácticos + asistencia completa = redondeo de 45 a 51.' },
      { n: 'Calizaya Ajhuacho Magno Edwin',   e:'Y', p:'G', c:'Explica muy claro; si pilla un copión pagan todos. Estudiar ejercicios de pizarra.' },
      { n: 'Lazo Arteaga Carlos Roberto',     e:'Y', p:'Y', c:'Estudiar de su canal de YouTube y de sus prácticos.' },
      { n: 'Cano Céspedes Ever',              e:'', p:'', c:'Nuevo docente en la materia.' },
      { n: 'Calizaya Ajhuacho Jhonny',        e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'FÍSICA II', docs: [
      { n: 'Zeballos Paredes Daniel Luis',    e:'G', p:'G', c:'Cumplir todas sus tareas, resúmenes del libro y modelos de examen.' },
      { n: 'Calderón Flores Modesto Frankl',  e:'Y', p:'G', c:'Conseguir la mayor cantidad de puntos extras (plus).' },
      { n: 'Rocha Argote Fernando',           e:'Y', p:'G', c:'Más fácil que con Calderón; da puntos adicionales por feria.' },
    ]},
    { mat: 'INGLÉS TÉCNICO II', docs: [
      { n: 'Claure Medrano de Oropeza Eliz',  e:'G', p:'O', c:'Muy estricta con el inglés: si la tarea está mal, no la revisa.' },
      { n: 'Oropeza Claure Gustavo Adolfo',   e:'O', p:'G', c:'No es estricto con las tareas pero el examen es igual al de su madre.' },
      { n: 'Soria Avila Evelyn Vanesa',       e:'Y', p:'G', c:'Fácil de pasar exámenes virtuales. Nuevo docente en la materia.' },
      { n: 'Apaza Leon Rosnay',               e:'Y', p:'G', c:'Da puntos extras y fácil pasar. Nuevo docente en la materia.' },
      { n: 'Suárez Ugarteche Yamile',         e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'PROGRAMACIÓN I', docs: [
      { n: 'Balcazar Veizaga Evans',          e:'Y', p:'Y', c:'No apto para nuevos; los ejercicios del práctico salen en el examen.' },
      { n: 'Mollo Mamani Alberto',            e:'G', p:'Y', c:'Enseña muy bien; cada examen tiene segunda instancia sobre 80 pts.' },
      { n: 'Vargas Yapura Edwin',             e:'R', p:'G', c:'Solo memorizar código, nada más.' },
      { n: 'Acosta Nex Hugo',                 e:'G', p:'Y', c:'Enseña bien; exámenes difíciles pero con múltiples oportunidades de recuperación.' },
    ]},
    { mat: 'ESTÁTICA', docs: [
      { n: 'Gianella Peredo Luis Antonio',    e:'G', p:'Y', c:'Primera vez que dará la materia; como es Ing. Civil sabe muy bien la materia, el auxiliar será determinante.' },
    ]},
    { mat: 'PENSAMIENTO CRÍTICO Y CREATIVO', docs: [
      { n: 'Escalante de Venegas Candy Tereza',e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
  ],

  3: [
    { mat: 'ADMINISTRACIÓN', docs: [
      { n: 'Flores Flores Marcos Oscar',      e:'R', p:'G', c:'Solo valores en clase; comprar su libro y asistir. Examen idéntico cada año, libro abierto.' },
      { n: 'Cabello Merida Juan Ruben',       e:'G', p:'Y', c:'Buen docente; el proyecto consiste en grabar un video para TikTok.' },
    ]},
    { mat: 'ANÁLISIS DE CIRCUITOS', docs: [
      { n: 'Monrroy Dipp Victor Fernando',    e:'Y', p:'Y', c:'Sentarse adelante; el docente habla despacio. Materia de dificultad media, pasable.' },
    ]},
    { mat: 'ARQUITECTURA DE COMPUTADORAS', docs: [
      { n: 'Hinojosa Saavedra Jose Said',     e:'G', p:'G', c:'Enseña bien; necesario buen formulario y saber qué ejercicios entran al examen.' },
    ]},
    { mat: 'DINÁMICA', docs: [
      { n: 'Salvatierra Mercado Rolando',     e:'Y', p:'Y', c:'Enseña bien; no faltarle el respeto ni ausentarse a clases.' },
    ]},
    { mat: 'ECUACIONES DIFERENCIALES', docs: [
      { n: 'Miranda Carrasco Carlos',         e:'G', p:'R', c:'Enseña muy bien pero los exámenes son difíciles. Estudiar mucho.' },
      { n: 'Grageda Escudero Mario Wilson',   e:'R', p:'Y', c:'Se ausenta mucho y no enseña; no recomendado.' },
      { n: 'Avendaño Gonzales Eudal',         e:'O', p:'G', c:'Transcribir todo su libro y hacer los prácticos.' },
    ]},
    { mat: 'FÍSICA III', docs: [
      { n: 'Seña Avendaño Eduardo',           e:'G', p:'Y', c:'Los exámenes salen de sus prácticos; revisa las tareas de cualquier forma.' },
      { n: 'Salvatierra Mercado Rolando',     e:'Y', p:'Y', c:'Enseña bien; sus ejercicios son de lo que enseña en clases. Nuevo docente en la materia.' },
      { n: 'Argote Claros Irma Isabel',       e:'Y', p:'O', c:'Dibujos obligatorios con su método exacto o baja puntos; asistencia total.' },
      { n: 'Oquendo Heredia Freddy Miguel',   e:'G', p:'O', c:'Enseña bien pero exámenes complicados.' },
      { n: 'Aguilar Martínez Domingo',        e:'Y', p:'Y', c:'Enseña bien pero exámenes complicados.' },
      { n: 'Zuna Villagómez Julio',           e:'Y', p:'G', c:'Regular; con nota 45 y mitad de exámenes aprobados te pasa con 51.' },
    ]},
    { mat: 'PROGRAMACIÓN II', docs: [
      { n: 'Contreras Villegas Juan Carlos',  e:'G', p:'Y', c:'Estudiar full modelos de examen; exámenes los sábados a las 7am.' },
      { n: 'López Negretty Mary Dunnia',      e:'G', p:'Y', c:'Excelente docente en todos los sentidos.' },
      { n: 'Pérez Delgadillo Shirley Eulal',  e:'O', p:'R', c:'No enseña nada; hablarle bien y estudiar 100% por cuenta propia.' },
    ]},
    { mat: 'TEORÍA DE CAMPOS', docs: [
      { n: 'Salvatierra Mercado Rolando',     e:'Y', p:'Y', c:'Enseña bien; sus ejercicios son de lo que enseña en clases. Nuevo docente en la materia.' },
    ]},
    { mat: 'TECNOLOGÍA DE LA MANUFACTURA', docs: [
      { n: 'Márquez Parada German Fernando',  e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'ELECTRICIDAD Y MAGNETISMO', docs: [
      { n: 'Rosales Fuentes Jorge Marcelo',   e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
  ],

  4: [
    { mat: 'ANÁL. CIRCUITOS ELECTRÓNICOS', docs: [
      { n: 'Monrroy Dipp Victor Fernando',    e:'Y', p:'Y', c:'Mucha práctica y se aplica lo aprendido en Teoría de Campos.' },
    ]},
    { mat: 'CONTABILIDAD', docs: [
      { n: 'Flores Flores Marcos Oscar',      e:'R', p:'G', c:'Solo ve al examen final o exposición y ya pasas.' },
      { n: 'Orosco Gómez Ruben',              e:'G', p:'Y', c:'Enseña lo básico; examen largo pero sencillo. Completar libro de cuentas.' },
    ]},
    { mat: 'CRIPTOGRAFÍA Y SEGURIDAD', docs: [
      { n: 'Pérez Delgadillo Shirley Eulal',  e:'O', p:'Y', c:'Solo lee PDF; pura teoría. Concentrarse en el proyecto para aprobar.' },
    ]},
    { mat: 'ESTRUCTURA DE DATOS I', docs: [
      { n: 'López Winnipeg Mario Milton',     e:'O', p:'Y', c:'El más fácil para sacar 100: solo hacer todas sus tareas.' },
      { n: 'Peinado Pereira Juan Carlos',     e:'O', p:'Y', c:'Saber defender el proyecto y estudiar por tu cuenta.' },
      { n: 'Campos Barrera Mario',            e:'G', p:'Y', c:'Avanza con calma; examen consiste en modificar lo trabajado en clase.' },
    ]},
    { mat: 'MÉTODOS NUMÉRICOS', docs: [
      { n: 'Gianella Peredo Luis Antonio',    e:'G', p:'G', c:'El más pasable entre los hermanos Gianella.' },
      { n: 'Gianella Peredo Eduardo',         e:'Y', p:'G', c:'Difícil de aprobar; requiere conocer bien su metodología. Más exigente que su hermano.' },
      { n: 'Moreno Suárez Enrique',           e:'G', p:'Y', c:'Si la docente es Dunnia es muy pasable la materia.' },
    ]},
    { mat: 'PROBABILIDADES Y ESTADÍST. I', docs: [
      { n: 'Cano Céspedes Jorge',             e:'Y', p:'Y', c:'Exámenes muy difíciles; hacer feria da 10 pts extra.' },
      { n: 'Castro Mariscal Jhonny',          e:'G', p:'Y', c:'Explica al detalle; cuaderno ordenado es clave. Exámen de 2h30min.' },
      { n: 'Sánchez Alejandro',               e:'Y', p:'G', c:'Sus exámenes son de lo que enseña en pizarra.' },
      { n: 'Haquim Quevedo Juan Ariel',       e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'PROGRAMACIÓN ENSAMBLADOR', docs: [
      { n: 'Vallet Vallet Corrado',           e:'G', p:'R', c:'Enseña al detalle; examen en dos días: programación en máquina y debug en papel.' },
      { n: 'Flores Guzmán Valentín Victor',   e:'O', p:'Y', c:'Es fácil; la mayoría de clases son virtuales y es pura prueba de escritorio.' },
    ]},
  ],

  5: [
    { mat: 'BASE DE DATOS I', docs: [
      { n: 'Veizaga Gonzales Josue Obed',     e:'G', p:'Y', c:'Estudio autónomo obligatorio. Dominar mapeo lógico.' },
      { n: 'Ramirez Jorge',                   e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'DISEÑO CIRC. INTEGRADOS', docs: [
      { n: 'Hinojosa Saavedra Jose Said',     e:'Y', p:'G', c:'La materia es fácil con buen grupo; se presentan tareas grupales y el examen te lo regala.' },
    ]},
    { mat: 'ECONOMÍA PARA LA GESTIÓN', docs: [
      { n: 'Terrazas Soto Ricardo',           e:'Y', p:'Y', c:'Materia costosa en tiempo pero pasable gracias al auxiliar.' },
    ]},
    { mat: 'ELECTRÓN. APLICADA A REDES', docs: [
      { n: 'Siles Muñoz Felix',               e:'G', p:'Y', c:'Hacer los prácticos correctamente y dominar bien su método; no acepta otro.' },
    ]},
    { mat: 'ESTRUCTURAS DE DATOS II', docs: [
      { n: 'Vaca Pinto Céspedes Roberto',     e:'G', p:'R', c:'Mejor docente de ED2; estudiar en profundidad y consultar dudas directamente.' },
      { n: 'Peinado Pereira Juan Carlos',     e:'O', p:'Y', c:'Saber defender el proyecto y estudiar por tu cuenta.' },
      { n: 'Vargas Yapura Edwin',             e:'R', p:'G', c:'Solo memorizar código, nada más.' },
    ]},
    { mat: 'LENGUAJES FORMALES', docs: [
      { n: 'Miranda Carrasco Carlos',         e:'G', p:'R', c:'Enseña muy bien pero los exámenes son difíciles. Estudiar mucho.' },
    ]},
    { mat: 'ORGANIZACIÓN Y MÉTODOS', docs: [
      { n: 'Terrazas Soto Ricardo',           e:'G', p:'Y', c:'Resolver modelos de examen como él los hace; el uso de IA resulta en cero, resuelve de forma distinta.' },
      { n: 'Cabello Merida Juan Ruben',       e:'Y', p:'G', c:'Es pura labia y hacer TikTok y se pasa.' },
    ]},
    { mat: 'PROBABILIDADES Y ESTADÍST. II', docs: [
      { n: 'Cano Céspedes Jorge',             e:'G', p:'Y', c:'Exámenes muy difíciles; hacer feria da 10 pts extra.' },
      { n: 'Guthrie Pacheco Miguel Angel',    e:'Y', p:'G', c:'Fácil; aplaza examen si los estudiantes lo piden. Solo enoja si detecta copias.' },
    ]},
    { mat: 'PROG. LÓGICA Y FUNCIONAL', docs: [
      { n: 'Barroso Viruez Gino',             e:'Y', p:'O', c:'Lento pero enseña bien; requiere mucha práctica para aprobar sus exámenes.' },
    ]},
    { mat: 'SEÑALES Y SISTEMAS', docs: [
      { n: 'Lazo Quispe Sebastian',           e:'G', p:'Y', c:'' },
    ]},
    { mat: 'SIST. LÓGICOS Y DIGITALES I', docs: [
      { n: 'Caballero Rua Mauricio Christian',e:'G', p:'G', c:'El ING es muy práctico y didáctico; hace muy fácil la materia.' },
    ]},
  ],

  6: [
    { mat: 'BASES DE DATOS II', docs: [
      { n: 'Pérez Ferreira Ubaldo',           e:'Y', p:'Y', c:'Lee diapositivas; aprender plantilla de trigger y procedimiento almacenado.' },
    ]},
    { mat: 'COMPILADORES', docs: [
      { n: 'Barroso Viruez Gino',             e:'G', p:'O', c:'Un poco de estudio y puro modelos de examen.' },
    ]},
    { mat: 'FINANZAS PARA LA EMPRESA', docs: [
      { n: 'Cabello Merida Juan Ruben',       e:'Y', p:'G', c:'Buen grupo, hacer TikToks y tener buena labia y se pasa la materia.' },
      { n: 'Terrazas Soto Ricardo',           e:'G', p:'Y', c:'Solo vayan a clases y hagan el práctico a conciencia y se pasa.' },
    ]},
    { mat: 'INVESTIGACIÓN OPERATIVA I', docs: [
      { n: 'Sánchez Hervas José Gabriel',     e:'G', p:'Y', c:'Enseña bien pero no confiarse; estudiar a conciencia.' },
      { n: 'Suárez Céspedes Melby',           e:'O', p:'Y', c:'Rara vez enseña; revisa tareas de forma muy estricta.' },
    ]},
    { mat: 'SISTEMAS DE INFORMACIÓN I', docs: [
      { n: 'Garzón Cuéllar Angélica',         e:'G', p:'Y', c:'Tener un buen grupo y se pasa la materia.' },
    ]},
    { mat: 'SIST. LÓGICOS Y DIGITALES II', docs: [
      { n: 'Hinojosa Saavedra Jose Said',     e:'Y', p:'G', c:'El Ing. da ejercicios de examen y es bueno enseñando.' },
    ]},
    { mat: 'SISTEMAS OPERATIVOS I', docs: [
      { n: 'Calle Terrazas Edwin',            e:'G', p:'Y', c:'Mucho estudio y tener buena computadora.' },
      { n: 'Barroso Viruez Gino',             e:'Y', p:'O', c:'Requiere estudio intensivo; los exámenes son exigentes y de dificultad alta.' },
    ]},
    { mat: 'TELEVISIÓN DIGITAL', docs: [
      { n: 'Rosales Fuentes Jorge Marcelo',   e:'O', p:'G', c:'Pura teoría; lee PDF y los exámenes salen de ahí.' },
    ]},
    { mat: 'INTERPRETACIÓN DE SEÑALES', docs: [
      { n: 'Rissiotti Velásquez Edgar',       e:'O', p:'Y', c:'Clases basadas en sus diapositivas; memorizar los ejercicios del libro. La exposición es obligatoria.' },
    ]},
    { mat: 'SIST. DE COM. SCADA', docs: [
      { n: 'Rosales Fuentes Jorge Marcelo',   e:'O', p:'G', c:'' },
    ]},
  ],

  7: [
    { mat: 'INTELIGENCIA ARTIFICIAL', docs: [
      { n: 'Vargas Yapura Edwin',             e:'R', p:'G', c:'Solo memorizar código, nada más.' },
    ]},
    { mat: 'INVESTIGACIÓN OPERATIVA II', docs: [
      { n: 'Sánchez Hervas José Gabriel',     e:'G', p:'Y', c:'Enseña bien pero no confiarse; estudiar a conciencia.' },
      { n: 'Dávalos Sánchez de Mancilla Pilar',e:'Y', p:'R', c:'La hizo muy hard la materia.' },
    ]},
    { mat: 'REDES I', docs: [
      { n: 'Gonzales Sandoval Jorge Antonio', e:'G', p:'O', c:'Estudiar teoría, subneteo y Packet Tracer. Falso/verdadero: una mala anula una buena.' },
      { n: 'Monrroy Dipp Victor Fernando',    e:'Y', p:'O', c:'' },
      { n: 'Villagómez Melgar Jose Junior',   e:'Y', p:'G', c:'Teórica con exposiciones; exámenes fáciles. Docente con buen trato a los estudiantes.' },
    ]},
    { mat: 'SISTEMAS DE INFORMACIÓN II', docs: [
      { n: 'Garzón Cuéllar Angélica',         e:'G', p:'Y', c:'Presentar avance semanal del proyecto. Exámenes teóricos. Defensa final en parejas.' },
      { n: 'Martínez Canedo Rolando Antonio', e:'G', p:'O', c:'Tener buen grupo, buen proyecto y mucha labia en las exposiciones.' },
    ]},
    { mat: 'SISTEMAS OPERATIVOS II', docs: [
      { n: 'Calle Terrazas Edwin',            e:'G', p:'Y', c:'Mucho estudio y tener buena computadora.' },
      { n: 'Sánchez Velasco Enrique',         e:'R', p:'G', c:'' },
    ]},
    { mat: 'APLICACIONES CON MICROPROCESADORES', docs: [
      { n: 'Carvajal Marcio',                 e:'R', p:'O', c:'Materia basada en mini proyectos y tareas; el docente no enseña en clases. Muy exigente.' },
    ]},
    { mat: 'LÍNEAS DE TRANSMISIÓN Y ANTENAS', docs: [
      { n: 'Rissiotti Velásquez Edgar',       e:'O', p:'O', c:'' },
    ]},
    { mat: 'SISTEMAS DE COMUNICACIÓN I', docs: [
      { n: 'Severiche Toledo Saul',           e:'Y', p:'Y', c:'Dinámica de competencia entre compañeros; mucha carga de tareas aunque la materia no es difícil.' },
    ]},
    { mat: 'SIST. PARA LA TOMA DE DECISIONES', docs: [
      { n: 'Araníbar Quiroz Martha Monica',   e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
  ],

  8: [
    { mat: 'AUDITORÍA INFORMÁTICA', docs: [
      { n: 'Aguilar Verduguez Edwin',         e:'', p:'', c:'Nuevo docente en la materia. Sin recomendación disponible.' },
    ]},
    { mat: 'INGENIERÍA DE SOFTWARE I', docs: [
      { n: 'Martínez Canedo Rolando Antonio', e:'G', p:'O', c:'Buen grupo es clave. Dominio sólido de desarrollo móvil, web y machine learning.' },
    ]},
    { mat: 'PREP. Y EVAL. DE PROYECTOS', docs: [
      { n: 'Pérez Ferreira Ubaldo',           e:'O', p:'Y', c:'Tener buen proyecto y buena labia.' },
      { n: 'Gutiérrez Bruno Katime Esther',   e:'Y', p:'Y', c:'Tener buen proyecto y buena labia.' },
    ]},
    { mat: 'REDES II', docs: [
      { n: 'Paz Roberto',                     e:'Y', p:'O', c:'' },
      { n: 'Gonzales Sandoval Jorge Antonio', e:'G', p:'Y', c:'' },
    ]},
    { mat: 'SIST. DE INF. GEOGRÁFICA', docs: [
      { n: 'Pérez Ferreira Ubaldo',           e:'O', p:'O', c:'' },
      { n: 'Calderón Flores Modesto Franklin',e:'O', p:'G', c:'Conseguir la mayor cantidad de puntos extras (plus).' },
    ]},
    { mat: 'SISTEMAS EXPERTOS', docs: [
      { n: 'Barroso Viruez Gino',             e:'Y', p:'O', c:'' },
    ]},
  ],

  9: [
    { mat: 'ARQUITECTURA DEL SOFTWARE', docs: [
      { n: 'Veizaga Gonzales Josue Obed',     e:'Y', p:'Y', c:'' },
    ]},
    { mat: 'GESTIÓN Y ADM. DE REDES', docs: [
      { n: 'Flores Garcia Carlos Israel',     e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'INGENIERÍA DE SOFTWARE II', docs: [
      { n: 'Martínez Canedo Rolando Antonio', e:'G', p:'Y', c:'Buen grupo + SW1. Frameworks web, AWS, microservicios, ML, Docker, REST y GraphQL.' },
    ]},
    { mat: 'REDES INALÁMB. Y COM. MÓVILES', docs: [
      { n: 'Caballero Rua Mauricio Christian',e:'Y', p:'G', c:'' },
      { n: 'Salvatierra Arteaga Ernesto Armando',e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'TECNOLOGÍA WEB', docs: [
      { n: 'Balcazar Veizaga Evans',          e:'O', p:'Y', c:'' },
    ]},
    { mat: 'TALLER DE GRADO I', docs: [
      { n: 'Martínez Canedo Rolando Antonio', e:'G', p:'Y', c:'Mismo proyecto de SW2.' },
      { n: 'Villagómez Melgar Jose Junior',   e:'', p:'', c:'Nuevo docente en la materia.' },
      { n: 'Paredes Mojyano Adolfo',          e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'SEGURIDAD EN REDES Y TX DE DATOS', docs: [
      { n: 'Balcazar Veizaga Evans',          e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'MODALIDAD DE GRADUACIÓN', docs: [
      { n: 'Rosales Fuentes Jorge Marcelo',   e:'', p:'', c:'Nuevo docente en la materia.' },
      { n: 'Vargas Peña Leonardo',            e:'', p:'', c:'Nuevo docente en la materia.' },
      { n: 'Villagómez Melgar Jose Junior',   e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
  ],

  electivas: [
    { mat: 'INGENIERÍA DE LA CALIDAD', docs: [
      { n: 'Calle Terrazas Edwin',            e:'Y', p:'Y', c:'Solo tengan un buen grupo y hagan caso a Calle en todo y se pasa fácil.' },
    ]},
    { mat: 'COSTOS Y PRESUPUESTOS', docs: [
      { n: 'Chahin Avichacra Juan Manuel',    e:'G', p:'Y', c:'Realizar los prácticos con esmero. Para el proyecto elegir un tema tecnológico.' },
    ]},
    { mat: 'PRODUCCIÓN Y MARKETING', docs: [
      { n: 'Atila Lijeron Jhonny David',      e:'Y', p:'Y', c:'Asistencia y participación activa del grupo son clave. El docente premia la interacción en clase.' },
    ]},
    { mat: 'LEGISLACIÓN DE REDES', docs: [
      { n: 'Lamas Rodríguez Marcos',          e:'G', p:'G', c:'La materia se enfoca en las leyes en torno a las telecomunicaciones; es una materia teórica.' },
    ]},
    { mat: 'REDES ADHOC', docs: [
      { n: 'Zabala Quiroz Nolberto',          e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'SISTEMAS DE COMUNICACIÓN II', docs: [
      { n: 'Selaya Garvizu Ivan',             e:'Y', p:'G', c:'Es una materia liviana; solo es exponer.' },
    ]},
    { mat: 'TALLER ANÁLISIS Y DISEÑO REDES', docs: [
      { n: 'Gonzales Sandoval Jorge Antonio', e:'Y', p:'Y', c:'Materia práctica con proyectos. El Ing. es muy exigente; asegurarse de consultar bien el proyecto asignado.' },
    ]},
    { mat: 'SIST. PARA LA TOMA DE DECISIONES', docs: [
      { n: 'Peinado Pereira Miguel Jesús',    e:'G', p:'O', c:'Enseña muy bien pero requiere mucho estudio personal.' },
    ]},
    { mat: 'INTERACCIÓN HOMBRE-COMPUTADOR', docs: [
      { n: 'Peinado Pereira Miguel Jesús',    e:'G', p:'O', c:'Enseña muy bien pero requiere mucho estudio personal.' },
    ]},
    { mat: 'TOPIC. AVANC. PROGRAMAC.', docs: [
      { n: 'Peinado Pereira Miguel Jesús',    e:'G', p:'O', c:'Enseña muy bien pero requiere mucho estudio personal.' },
    ]},
    { mat: 'PROGRAMACIÓN GRÁFICA', docs: [
      { n: 'Kawaida Villegas Kenji',          e:'', p:'', c:'Nuevo docente en la materia.' },
    ]},
    { mat: 'LEGISLACIÓN EN CS. DE LA COMPUTACIÓN', docs: [
      { n: 'Justiniano Flores Carmen Lilian', e:'G', p:'G', c:'Es buena la licenciada, no se complica mucho y los exámenes son fáciles.' },
    ]},
    { mat: 'TELEVISIÓN DIGITAL', docs: [
      { n: 'Rosales Fuentes Jorge Marcelo',   e:'Y', p:'G', c:'Es bueno el Ing., es solo teoría y los exámenes son fáciles.' },
    ]},
  ],
}

// ================================================================
//  RENDERIZADO
// ================================================================

// ── Círculo sólido (tabla desktop) ──────────────────────────────
function colorPill(code) {
  const c = REC_COLORS[code] || { bg: '#aaa', label: '—' };
  return `<span title="${c.label}" style="width:15px;height:15px;border-radius:50%;background:${c.bg};display:inline-block;margin:0 auto;flex-shrink:0;"></span>`;
}

// ── Círculo + etiqueta (cards móviles) ──────────────────────────
function colorDot(code) {
  const c = REC_COLORS[code] || { bg: '#aaa', label: '—' };
  return `<span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:11px;height:11px;border-radius:50%;background:${c.bg};display:inline-block;flex-shrink:0;"></span><span style="font-size:11px;font-weight:600;color:var(--text);">${c.label}</span></span>`;
}

function buildTableForSem(semKey) {
  const materias = REC_DATA[semKey];
  if (!materias || !materias.length) return '<p style="color:var(--text-muted);padding:16px">Sin datos para este semestre.</p>';

  // ── Desktop table ──
  let tableHtml = `
  <div class="rec-table-wrap">
    <table class="rec-table">
      <colgroup>
        <col class="col-mat">
        <col class="col-doc">
        <col class="col-rating">
        <col class="col-rating">
        <col class="col-comment">
      </colgroup>
      <thead>
        <tr>
          <th>Materia</th>
          <th>Docente</th>
          <th class="col-center">Ense&#xF1;anza</th>
          <th class="col-center">Pasar</th>
          <th>Comentarios</th>
        </tr>
      </thead>
      <tbody>`;

  // ── Mobile cards ──
  let cardsHtml = '<div class="rec-cards-mobile">';

  materias.forEach(mat => {
    const rowspan = mat.docs.length;
    mat.docs.forEach((doc, i) => {
      const commentCell = doc.c
        ? `<td class="td-comment tip">${doc.c}</td>`
        : `<td class="td-comment" style="color:var(--text-muted);font-style:italic;font-size:12px">—</td>`;

      if (i === 0) {
        tableHtml += `<tr>
          <td class="td-mat" rowspan="${rowspan}">${mat.mat}</td>
          <td class="td-doc">${doc.n}</td>
          <td class="td-rating">${colorPill(doc.e)}</td>
          <td class="td-rating">${colorPill(doc.p)}</td>
          ${commentCell}
        </tr>`;
      } else {
        tableHtml += `<tr>
          <td class="td-doc">${doc.n}</td>
          <td class="td-rating">${colorPill(doc.e)}</td>
          <td class="td-rating">${colorPill(doc.p)}</td>
          ${commentCell}
        </tr>`;
      }

      // Mobile card
      cardsHtml += `<div class="rec-card-m">
        <div class="rcm-mat">${mat.mat}</div>
        <div class="rcm-doc">${doc.n}</div>
        <div class="rcm-ratings">
          <div class="rcm-rating-item"><span style="font-size:11px;color:var(--text-muted)">Ense&#xF1;anza:</span> ${colorDot(doc.e)}</div>
          <div class="rcm-rating-item"><span style="font-size:11px;color:var(--text-muted)">Pasar:</span> ${colorDot(doc.p)}</div>
        </div>
        ${doc.c ? `<div class="rcm-comment">${doc.c}</div>` : ''}
      </div>`;
    });
  });

  tableHtml += '</tbody></table></div>';
  cardsHtml += '</div>';
  return tableHtml + cardsHtml;
}

// Estado
let _currentSem = 1;
let _searchTimer = null;

function showRecSem(sem, btn) {
  _currentSem = sem;
  document.querySelectorAll('.rec-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  _renderRecView();
}

function _renderRecView() {
  const container = document.getElementById('recContainer');
  if (!container) return;

  const search = (document.getElementById('recSearch')?.value || '').toLowerCase().trim();

  if (search.length >= 2) {
    // Búsqueda global
    let html = '';
    Object.keys(REC_DATA).forEach(semKey => {
      const label = semKey === 'electivas' ? 'Electivas' : `Semestre ${semKey}`;
      REC_DATA[semKey].forEach(mat => {
        const matchDocs = mat.docs.filter(d =>
          d.n.toLowerCase().includes(search) || mat.mat.toLowerCase().includes(search)
        );
        if (!matchDocs.length) return;

        let rows = '';
        let cards = '';
        matchDocs.forEach(doc => {
          rows += `<tr>
            <td class="td-doc">${doc.n}</td>
            <td class="td-rating">${colorPill(doc.e)}</td>
            <td class="td-rating">${colorPill(doc.p)}</td>
            <td class="td-comment ${doc.c ? 'tip' : ''}">${doc.c || '<span style="color:var(--text-muted);font-style:italic;font-size:12px">—</span>'}</td>
          </tr>`;
          cards += `<div class="rec-card-m">
            <div class="rcm-mat">${label} · ${mat.mat}</div>
            <div class="rcm-doc">${doc.n}</div>
            <div class="rcm-ratings">
              <div class="rcm-rating-item"><span style="font-size:11px;color:var(--text-muted)">Ense&#xF1;anza:</span> ${colorDot(doc.e)}</div>
              <div class="rcm-rating-item"><span style="font-size:11px;color:var(--text-muted)">Pasar:</span> ${colorDot(doc.p)}</div>
            </div>
            ${doc.c ? `<div class="rcm-comment">${doc.c}</div>` : ''}
          </div>`;
        });

        html += `<div class="rec-sem-block active">
          <div class="rec-sem-heading">&#128270; ${label} &middot; ${mat.mat}</div>
          <div class="rec-table-wrap">
            <table class="rec-table">
              <colgroup><col class="col-doc"><col class="col-rating"><col class="col-rating"><col class="col-comment"></colgroup>
              <thead><tr>
                <th>Docente</th>
                <th class="col-center">Ense&#xF1;anza</th>
                <th class="col-center">Pasar</th>
                <th>Comentarios</th>
              </tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <div class="rec-cards-mobile">${cards}</div>
        </div>`;
      });
    });

    if (!html) html = '<p style="color:var(--text-muted);padding:24px;text-align:center">No se encontraron resultados.</p>';
    container.innerHTML = html;
  } else {
    // Vista normal por semestre
    const semKey = _currentSem;
    const label = semKey === 'electivas' ? 'Electivas' : `Semestre ${semKey}`;
    container.innerHTML = `
      <div class="rec-sem-block active">
        <div class="rec-sem-heading">&#128218; ${label}</div>
        ${buildTableForSem(semKey)}
      </div>`;
  }
}

function buildRecTables() {
  _renderRecView();
  const searchInput = document.getElementById('recSearch');
  if (searchInput && !searchInput._recBound) {
    searchInput._recBound = true;
    searchInput.addEventListener('input', () => {
      clearTimeout(_searchTimer);
      _searchTimer = setTimeout(_renderRecView, 220);
    });
  }
}

// ================================================================
//  UTILIDADES
// ================================================================

function buscarRecomendacionDocente(nombreDocente) {
  const nombre = nombreDocente.toLowerCase().trim();
  const resultados = [];
  Object.keys(REC_DATA).forEach(semestre => {
    REC_DATA[semestre].forEach(materia => {
      materia.docs.forEach(doc => {
        if (doc.n.toLowerCase().includes(nombre)) {
          resultados.push({
            semestre: semestre === 'electivas' ? 'Electivas' : `Semestre ${semestre}`,
            materia: materia.mat,
            docente: doc.n,
            ensenanza: REC_COLORS[doc.e]?.label || '—',
            pasar: REC_COLORS[doc.p]?.label || '—',
            comentario: doc.c || 'Sin comentarios adicionales.',
          });
        }
      });
    });
  });
  return resultados;
}

function obtenerRecomendacionesSemestre(semestre) {
  return REC_DATA[semestre] || [];
}

console.log('📚 Recomendaciones cargadas — Fuente: evaluacion_v21.tex · FICCT 1/2026');
