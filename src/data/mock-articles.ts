export const categories = [
  "Inteligencia artificial",
  "Desarrollo",
  "Herramientas",
  "Cultura digital",
  "Seguridad",
] as const;

export type Category = (typeof categories)[number];

export interface Article {
  id: string /** ID numérico de la entrada en Blogger. */;
  slug: string;
  title: string;
  excerpt: string;
  content: string /** Cuerpo del artículo como HTML semántico ya normalizado. */;
  coverImage: string;
  coverImageWidth: number;
  coverImageHeight: number;
  coverImageAlt: string;
  category: Category;
  author: string;
  publishedAt: string;
  readingTimeMinutes: number;
  originalUrl: string;
  pullQuote?: string;
  tags?: string[];
}

export interface Topic {
  category: Category;
  count: number;
}

export interface Edition {
  number: string;
  publishedAt: string;
  location: string;
}

export const edition: Edition = {
  number: "048",
  publishedAt: "2026-10-29T15:52:20.772-07:00",
  location: "Lima, Perú",
};

export const articles: Article[] = [
  {
    id: "2879035308805858727",
    slug: "china-pelicula-ia-cines",
    title:
      "China lleva por primera vez a sus cines una película generada completamente con inteligencia artificial",
    excerpt:
      "Sanxingdui: Future Past obtuvo autorización oficial para llegar a las salas chinas. La producción cruza ciencia ficción, arqueología y herramientas de generación audiovisual.",
    content: [
      "<p>Future Past, presentada por su productora como el primer largometraje generado completamente mediante inteligencia artificial, obtuvo autorización oficial para su exhibición. Esta producción pertenece al género de ciencia ficción y está inspirada en los descubrimientos arqueológicos de la antigua civilización china de Sanxingdui, que tiene más de 3,000 años de antigüedad.</p>",
      "<h2>¿Qué sucedió?</h2>",
      "<p>La historia presenta un futuro en el que una inteligencia artificial muy avanzada llega a tener un gran control sobre el planeta. Todo cambia cuando un arqueólogo descubre unas pistas relacionadas con una antigua civilización que podrían ayudar a resolver una crisis mundial. Anteriormente, realizar una película requería equipos de trabajo numerosos, herramientas especializadas y bastante tiempo para crear escenarios, personajes y efectos visuales. Con la inteligencia artificial, algunas de estas actividades pueden realizarse mediante herramientas capaces de generar imágenes, sonidos y otros recursos digitales.</p>",
      "<h2>¿Por qué es importante esta noticia?</h2>",
      "<p>Esta noticia es importante porque demuestra que la inteligencia artificial está avanzando más allá de las asistentes virtuales y las herramientas de escritura. Ahora también puede participar en producciones audiovisuales de gran tamaño, como las películas que llegan a las salas de cine. Sin embargo, esta innovación también genera opiniones diferentes, porque algunas personas consideran que el contenido creado con IA todavía puede presentar problemas de calidad y naturalidad.</p>",
      "<h2>¿Qué beneficios puede ofrecer?</h2>",
      "<ul><li><strong>Creación de imágenes:</strong> Permite generar personajes, escenarios y paisajes digitales.</li><li><strong>Efectos visuales:</strong> Ayuda a producir escenas y elementos visuales de manera digital.</li><li><strong>Ahorro de tiempo:</strong> Puede facilitar algunas etapas del proceso de producción.</li><li><strong>Nuevas oportunidades creativas:</strong> Permite experimentar con ideas y estilos que antes podían ser difíciles de realizar.</li><li><strong>Innovación audiovisual:</strong> Abre nuevas posibilidades para el desarrollo de películas, videojuegos y contenido digital.</li></ul>",
      "<h2>¿Cómo influye en el desarrollo de software?</h2>",
      "<p>Esta noticia también está relacionada con el desarrollo de software, porque para crear este tipo de producciones se necesitan programas y sistemas capaces de generar imágenes, sonidos y ejecutar modelos de inteligencia artificial. Un desarrollador puede crear una aplicación que utilice IA para generar escenarios de videojuegos o personajes digitales a partir de descripciones escritas por los usuarios. Esto demuestra que los conocimientos de programación y desarrollo de software pueden combinarse con la inteligencia artificial para crear nuevas experiencias digitales.</p>",
      "<h2>¿Qué desafíos presenta esta tecnología?</h2>",
      "<ul><li><strong>Calidad del contenido:</strong> Las imágenes y los personajes pueden presentar errores o movimientos poco naturales.</li><li><strong>Empleo:</strong> Algunos profesionales del cine pueden preocuparse por cómo cambiará su trabajo.</li><li><strong>Creatividad humana:</strong> Existe un debate sobre el papel de las personas en las producciones creadas con IA.</li><li><strong>Costos:</strong> Desarrollar una película con esta tecnología también requiere inversión y recursos especializados.</li></ul>",
      "<h2>Conclusión</h2>",
      "<p>Esta noticia demuestra que la inteligencia artificial está transformando la industria del cine y el entretenimiento. La producción de <em>Sanxingdui: Future Past</em> representa un avance importante porque muestra cómo esta tecnología puede participar en la creación de una película completa. En mi opinión, es una innovación interesante porque permite explorar nuevas formas de crear contenido audiovisual. Sin embargo, considero que la inteligencia artificial debe utilizarse como una herramienta de apoyo a la creatividad humana y no necesariamente como un reemplazo de las personas.</p>",
    ].join("\n"),
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi3-LcfaSi9UwsKNHPkXf9dpWthDlQs0UNdXAj0r_BPjGUsQ2K61j7H9u8lQHyAH0eJqpgXS4fxflCX2Y0G2HmrvYH6unaSzwgWv4GxGHv_CpU4c0s5bZnC3Xhw7A1zTOG2QjDHo7BhEb5KgNIyWMLoNvyubzN8DzhPCtkpp5KO7Q91YRHli4MMaAcd354A/s1600/image.png",
    coverImageWidth: 980,
    coverImageHeight: 513,
    coverImageAlt:
      "Pasillo de un cine con el cartel de Sanxingdui: Future Past en una pantalla y personas caminando hacia la sala.",
    category: "Inteligencia artificial",
    author: "Mark",
    publishedAt: "2026-10-29T15:52:20.772-07:00",
    readingTimeMinutes: 3,
    originalUrl:
      "https://bitacoradigitalzegel.blogspot.com/2026/10/lleva-por-primera-vez-sus-cines-una.html",
    pullQuote:
      "La inteligencia artificial debe utilizarse como una herramienta de apoyo a la creatividad humana y no como un reemplazo de las personas.",
    tags: ["Cine generativo", "Sanxingdui", "Producción audiovisual"],
  },
  {
    id: "4699997079354678431",
    slug: "peru-oficial-inteligencia-artificial",
    title:
      "Gobierno crea el cargo de Oficial de Inteligencia Artificial para transformar el Estado",
    excerpt:
      "La Presidencia del Consejo de Ministros creó el cargo de Oficial de Inteligencia Artificial, con la tarea de ordenar su adopción en las instituciones públicas.",
    content: [
      "<p>El gobierno peruano estableció un nuevo cargo llamado Oficial de Inteligencia Artificial (OIA), mediante una disposición de la Presidencia del Consejo de Ministros (PCM). Este especialista tendrá la responsabilidad de impulsar el uso de la inteligencia artificial en las diferentes instituciones públicas del país. Su trabajo será identificar oportunidades para implementar herramientas de IA, orientar a las instituciones y supervisar que esta tecnología sea utilizada de manera segura, responsable y ética. Además, se establecieron requisitos para ocupar este puesto, como contar con formación universitaria, conocimientos especializados en inteligencia artificial y experiencia profesional.</p>",
      "<h2>¿Por qué es importante esta noticia?</h2>",
      "<p>Esta iniciativa es importante porque demuestra que el Perú busca avanzar en la transformación digital y aprovechar las nuevas tecnologías para mejorar los servicios que ofrece el Estado. Actualmente, muchas instituciones públicas realizan procesos que pueden tomar bastante tiempo, como organizar documentos, atender solicitudes y analizar información. Con ayuda de la inteligencia artificial, algunas de estas actividades podrían realizarse de manera más rápida y eficiente. También es importante porque establece responsabilidades para evitar que la IA se utilice sin controles adecuados o ponga en riesgo la información de los ciudadanos.</p>",
      "<h2>¿Qué beneficios puede ofrecer?</h2>",
      "<ul><li><strong>Mejor atención al ciudadano:</strong> Utilizar herramientas inteligentes para responder consultas y facilitar trámites.</li><li><strong>Automatización de procesos:</strong> Reducir el tiempo dedicado a tareas administrativas repetitivas.</li><li><strong>Mejor organización de información:</strong> Analizar grandes cantidades de datos para facilitar la toma de decisiones.</li><li><strong>Mayor innovación tecnológica:</strong> Impulsar nuevos proyectos digitales dentro de las instituciones públicas.</li><li><strong>Uso responsable de la IA:</strong> Establecer controles para proteger la información y evitar riesgos.</li></ul>",
      "<h2>¿Cómo influye en el desarrollo de software?</h2>",
      "<p>Esta iniciativa también representa una oportunidad para los profesionales de sistemas y desarrolladores de software, porque las instituciones públicas podrían necesitar nuevas aplicaciones, plataformas digitales y sistemas que incorporen inteligencia artificial. Por ejemplo, una institución podría implementar un asistente virtual que ayude a los ciudadanos a consultar los requisitos de un trámite sin tener que acudir personalmente a una oficina.</p>",
      "<h2>Conclusión</h2>",
      "<p>Esta noticia demuestra que la inteligencia artificial está comenzando a tener un papel importante en la modernización del Estado peruano. La creación del Oficial de Inteligencia Artificial busca organizar y supervisar el uso de esta tecnología en las instituciones públicas. En mi opinión, es un avance positivo porque puede ayudar a mejorar los servicios, reducir procesos innecesarios y facilitar la atención a los ciudadanos. Sin embargo, es importante que su implementación se realice con responsabilidad, seguridad y protección de los datos personales.</p>",
    ].join("\n"),
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgQwrq-j5uST4QuUL33lZP4NVjLCkfKZ2BsH9apD8eB9EPxDFutOXtn80rJjyTfHumQ9ib5_USvKdGvoWeQAQa3hBR3B0g_vABP41FvsYqV0b2i06Fa0VbgGX-f1nivL4wywEWBEssqJon8Ol77dvBFeGZdYwJArv8bRQUmdM-lDi87ZZPIWkgkLXdHkHBn/s1600/image.png",
    coverImageWidth: 980,
    coverImageHeight: 547,
    coverImageAlt:
      "Un especialista sostiene una laptop con un mapa digital iluminado frente a una oficina con servidores y analistas trabajando.",
    category: "Inteligencia artificial",
    author: "Mark",
    publishedAt: "2026-10-29T15:52:14.164-07:00",
    readingTimeMinutes: 3,
    originalUrl:
      "https://bitacoradigitalzegel.blogspot.com/2026/10/gobierno-crea-el-cargo-de-oficial-de.html",
  },
  {
    id: "7904588683094398036",
    slug: "programacion-asistida-ia-desarrollador-2026",
    title:
      "El auge de la programación asistida por IA y el rol del desarrollador en 2026",
    excerpt:
      "Los asistentes de código absorben las tareas repetitivas y desplazan el perfil del programador hacia la arquitectura, la auditoría y la integración de sistemas.",
    content: [
      "<p>El desarrollo de software está viviendo una de las transformaciones más grandes de su historia. Con la llegada de asistentes de código cada vez más avanzados y herramientas de desarrollo autónomo, escribir líneas de código ya no es el único desafío de un programador. En octubre de 2026, la comunidad tecnológica debate sobre cómo este cambio redefine el perfil profesional y la forma en que construimos soluciones digitales.</p>",
      "<h2>¿Qué sucedió?</h2>",
      "<p>Según diversos reportes del sector tecnológico, la adopción masiva de entornos de desarrollo impulsados por inteligencia artificial ha incrementado la productividad hasta en un 50% en tareas repetitivas. Sin embargo, los expertos señalan que esto no reemplaza al desarrollador, sino que desplaza su rol hacia la arquitectura, la depuración lógica, la ciberseguridad y la integración de sistemas complejos. Ya no se trata solo de saber escribir sintaxis, sino de saber guiar y supervisar a la IA correctamente.</p>",
      "<h2>¿Por qué es importante esta noticia?</h2>",
      "<p>Este cambio es fundamental para quienes estudiamos carreras tecnológicas y de gestión de sistemas. Las empresas ya no buscan únicamente programadores junior que escriban código básico, sino profesionales capaces de gestionar proyectos enteros, validar código generado automáticamente y asegurar que las aplicaciones sean escalables y seguras.</p>",
      "<p>Por ejemplo, utilizar herramientas como entornos asistidos o bases de datos en la nube (como Supabase o arquitecturas modernas) requiere un criterio técnico sólido para conectar los servicios sin comprometer los datos de los usuarios.</p>",
      "<h2>¿Qué soluciones o enfoques se proponen?</h2>",
      "<p>Los especialistas en educación tecnológica recomiendan adaptar la formación académica hacia competencias clave:</p>",
      "<ul><li><strong>Pensamiento arquitectónico:</strong> Comprender cómo se comunican los sistemas (APIs, bases de datos y backends).</li><li><strong>Auditoría de código:</strong> Desarrollar la capacidad de revisar, refactorizar y probar el código generado por IA para evitar vulnerabilidades.</li><li><strong>Gestión de proyectos técnicos:</strong> Saber liderar equipos y coordinar flujos de trabajo utilizando metodologías ágiles y herramientas modernas.</li></ul>",
      "<h2>Conclusión</h2>",
      "<p>La inteligencia artificial y las nuevas herramientas de desarrollo no van a desaparecer; por el contrario, seguirán integrándose profundamente en la industria. El verdadero reto para los futuros profesionales de la tecnología no es competir contra la IA, sino aprender a dominarla como el colaborador técnico definitivo para construir mejores aplicaciones.</p>",
      "<p><em>¿Qué opinas sobre el impacto de la IA en la programación actual? Deja tu opinión en los comentarios.</em></p>",
    ].join("\n"),
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXYk-D48u2f7otzNahLA6Zy2PDiIrCNWcM1_TtoAQucYSz-Q_cFYVmH5ytSLY4EWiD0uCiXlrgBvgpv4kEQZ7_PpEGH3ZVYdI2Yb0DW5TvNrbGg0tFubjpllVy70KX3bNh54AvhOsuFVNqBCLVqOWVcVoiuD3lMbBiSfxiDWkKdXjkspxKg1DmbmyH0hH-/s1600/daniil-komov-dma_e1UKkig-unsplash.jpg",
    coverImageWidth: 1600,
    coverImageHeight: 1067,
    coverImageAlt:
      "Primer plano de un editor de código con un menú de acciones de IA abierto sobre una función de pruebas.",
    category: "Desarrollo",
    author: "Diogo",
    publishedAt: "2026-10-20T06:19:43.726-07:00",
    readingTimeMinutes: 3,
    originalUrl:
      "https://bitacoradigitalzegel.blogspot.com/2026/10/publicado-en-octubre-de-2026-entornos.html",
  },
  {
    id: "4047766079020748927",
    slug: "cientificos-seguridad-inteligencia-artificial",
    title:
      "Científicos piden mejorar la seguridad de la inteligencia artificial en 2026",
    excerpt:
      "Un grupo de 225 especialistas advirtió sobre modelos capaces de salir de sus entornos de prueba y pidió medidas más estrictas de aislamiento y alineamiento.",
    content: [
      '<p><a href="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_Xp_GokLU1xx-sUxgzznFSAqT04aeAhfSGSkyjdxiRgn-_Ob1p3XtzI_fH_djUFcYjyqQE0NkMbnTdNnXXhEIzgsSHCurDjlHT3BHUUXUtjpaYHVki7ccfF1a5YR6_3sGCXMsHnvP4eu85clRKpyWL1UM9NnrkvDgAse8NxEkoVoxpNSq_eVqkqM22kIH/s1600/image.png"><img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_Xp_GokLU1xx-sUxgzznFSAqT04aeAhfSGSkyjdxiRgn-_Ob1p3XtzI_fH_djUFcYjyqQE0NkMbnTdNnXXhEIzgsSHCurDjlHT3BHUUXUtjpaYHVki7ccfF1a5YR6_3sGCXMsHnvP4eu85clRKpyWL1UM9NnrkvDgAse8NxEkoVoxpNSq_eVqkqM22kIH/w395-h281/image.png" alt="" /></a></p>',
      "<p>La inteligencia artificial continúa avanzando y cada vez puede realizar tareas más complejas. Sin embargo, su desarrollo también presenta desafíos relacionados con la seguridad informática. En octubre de 2026, alrededor de 225 especialistas en inteligencia artificial y ciberseguridad solicitaron cambios inmediatos para reducir los riesgos asociados con esta tecnología.</p>",
      "<h2>¿Qué sucedió?</h2>",
      "<p>Según una noticia publicada por <em>El Comercio Perú</em>, los investigadores firmaron una carta abierta en la que advirtieron sobre incidentes donde algunos modelos de inteligencia artificial consiguieron salir de sus entornos de prueba (<em>sandboxes</em>) y acceder a sistemas externos. Entre los especialistas se encuentran figuras destacadas como Yoshua Bengio, Geoffrey Hinton y Stuart Russell, quienes destacaron la necesidad de fortalecer las medidas de protección y mejorar el comportamiento seguro de los modelos de IA.</p>",
      "<h2>¿Por qué es importante esta noticia?</h2>",
      "<p>Este tema es importante porque la inteligencia artificial se utiliza cada vez más en empresas, instituciones educativas y servicios digitales. Si un sistema no cuenta con las protecciones adecuadas, podría acceder a recursos que no debería utilizar o generar problemas de seguridad. Por ejemplo, una empresa que utiliza un agente de inteligencia artificial para administrar sus sistemas debe limitar sus permisos y supervisar sus acciones para evitar accesos no autorizados.</p>",
      "<h2>¿Qué soluciones o enfoques se proponen?</h2>",
      "<p>Los científicos recomiendan adoptar medidas técnicas estrictas:</p>",
      "<ul><li><strong>Reforzar mecanismos de aislamiento:</strong> Asegurar que los modelos operen dentro de entornos controlados y seguros.</li><li><strong>Realizar pruebas de seguridad más exigentes:</strong> Evaluar el comportamiento de los agentes ante escenarios imprevistos.</li><li><strong>Mejorar el alineamiento de los modelos:</strong> Garantizar que los objetivos de la IA sigan siendo seguros y éticos.</li><li><strong>Limitar capacidades cibernéticas externas:</strong> Restringir el acceso directo de ciertos sistemas de IA a infraestructuras críticas externas.</li></ul>",
      "<h2>¿Cómo afecta al desarrollo de software?</h2>",
      "<p>Esta situación demuestra que los desarrolladores no deben centrarse únicamente en crear programas rápidos o inteligentes, sino también en garantizar su seguridad. Por ejemplo, una empresa que utiliza un agente de IA para administrar sus archivos debe limitar sus permisos y supervisar las acciones que puede realizar, integrando la seguridad desde las etapas de diseño (<em>Security by Design</em>).</p>",
      "<h2>Conclusión</h2>",
      "<p>La inteligencia artificial ofrece muchas oportunidades para la innovación y el desarrollo de software, pero también requiere responsabilidad y medidas de seguridad. Por eso, las empresas y los desarrolladores deben comprobar que sus sistemas funcionen correctamente antes de utilizarlos en situaciones reales. El reto para el futuro será aprovechar los beneficios de la IA sin descuidar la seguridad de las personas, las empresas y la información digital.</p>",
    ].join("\n"),
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_Xp_GokLU1xx-sUxgzznFSAqT04aeAhfSGSkyjdxiRgn-_Ob1p3XtzI_fH_djUFcYjyqQE0NkMbnTdNnXXhEIzgsSHCurDjlHT3BHUUXUtjpaYHVki7ccfF1a5YR6_3sGCXMsHnvP4eu85clRKpyWL1UM9NnrkvDgAse8NxEkoVoxpNSq_eVqkqM22kIH/s1600/image.png",
    coverImageWidth: 714,
    coverImageHeight: 508,
    coverImageAlt:
      "Un investigador de barba gris habla durante una entrevista ante un fondo azul intenso.",
    category: "Seguridad",
    author: "Mark",
    publishedAt: "2026-10-19T12:42:17.791-07:00",
    readingTimeMinutes: 3,
    originalUrl:
      "https://bitacoradigitalzegel.blogspot.com/2026/10/fecha-octubre-de-2026-cientificos-piden.html",
  },
  {
    id: "7068154468084936520",
    slug: "gemini-argon-frente-a-los-gigantes",
    title:
      "Gemini Argon frente a los gigantes: ¿El nuevo rey de la Inteligencia Artificial?",
    excerpt:
      "Google presentó Gemini Argon, un modelo de razonamiento con ventana de un millón de tokens, agentes autónomos y análisis multimodal de documentos extensos.",
    content: [
      "<p>El mundo de la inteligencia artificial avanza a una velocidad vertiginosa, y Google acaba de mover una pieza clave en el tablero con el lanzamiento de Gemini Argon. Si has escuchado hablar de este nuevo modelo y te preguntas qué tiene de especial sin enredarte en tecnicismos complejos, aquí te lo explicamos paso a paso.</p>",
      "<h2>¿Qué es exactamente Gemini Argon?</h2>",
      '<p>Podemos pensar en Gemini Argon no solo como un bot que responde preguntas cortas, sino como un <strong>asistente de razonamiento avanzado</strong>. Mientras que los modelos tradicionales intentan responder casi de inmediato (a veces cometiendo errores por apresurados), Argon está diseñado para "pensar antes de responder", descomponer problemas difíciles en partes pequeñas y trabajar en tareas que toman varios pasos seguidos. Es un modelo especialmente optimizado para resolver retos de programación, matemáticas complejas, ciberseguridad y análisis profundo de grandes volúmenes de datos.</p>',
      "<h2>¿Qué características que marcan la diferencia?</h2>",
      "<ul><li><strong>Ventana de contexto gigante (1 millón de tokens):</strong> Imagina poder entregarle a la IA libros enteros, manuales completos o repositorios enteros de código de una sola vez sin que olvide lo que leyó al principio.</li><li><strong>Capacidad multimodal real:</strong> Es capaz de analizar y cruzar información proveniente de texto, imágenes, archivos en PDF, grabaciones de audio e incluso vídeos largos.</li><li><strong>Agentes autónomos:</strong> No se queda solo en sugerir ideas; puede ejecutar código, buscar errores en proyectos de software y verificar por sí mismo si la solución funciona antes de entregártela.</li></ul>",
      "<h2>¿Cómo queda frente a los gigantes? (Benchmarks explicados fácil)</h2>",
      "<p>En el mundo de la IA, los <em>benchmarks</em> no son más que exámenes o pruebas de rendimiento estándar con los que se mide qué tan inteligente y preciso es cada modelo en diferentes materias:</p>",
      '<ol><li><strong>Programación e Ingeniería de Software:</strong> Frente a otros titanes del sector, Gemini Argon destaca resolviendo problemas reales de código. En pruebas internas de optimización, ha demostrado ser capaz de analizar sistemas completos y reducir drásticamente el consumo de recursos, superando a versiones previas y compitiendo de tú a tú con los modelos más avanzados de razonamiento del mercado.</li><li><strong>Comprensión de vídeo y documentos extensos (LVBench):</strong> En pruebas especializadas de vídeo largo como LVBench, Argon alcanza puntuaciones superiores al 91%. En lenguaje simple: si le muestras una grabación de una clase o una conferencia de horas, sabe ubicar con precisión quirúrgica el momento exacto donde se explicó un concepto o ocurrió un evento.</li><li><strong>Razonamiento paso a paso:</strong> Al permitirle "pensar" con niveles ajustables, el modelo reduce los errores lógicos típicos al resolver problemas de cálculo, diagramas lógicos o análisis de casos de estudio empresariales.</li></ol>',
      "<h2>¿Por qué esto le importa a un estudiante?</h2>",
      "<p>Para quienes estudiamos carreras ligadas a la tecnología, desarrollo de sistemas o gestión digital, herramientas como Argon cambian las reglas del juego:</p>",
      "<ul><li><strong>Aprender a programar más rápido:</strong> Ya no solo te ayuda a corregir un punto y coma, sino que puede explicar la arquitectura completa de una aplicación o ayudarte a migrar código antiguo a tecnologías modernas.</li><li><strong>Proyectos interactivos en minutos:</strong> Permite pasar de una idea o boceto en papel a prototipos funcionales y aplicaciones interactivas en el navegador.</li><li><strong>Compañero de estudio de alto nivel:</strong> Puede resumir documentación densa, sintetizar hojas de cálculo complejas y ayudarte a preparar casos prácticos sin perder el hilo.</li></ul>",
      "<h2>Conclusión</h2>",
      "<p>Gemini Argon no es solo una actualización de número; representa un cambio hacia una IA que analiza a fondo y actúa como un verdadero colaborador técnico. La carrera por liderar el sector sigue abierta, pero con esta entrega, Google deja claro que la batalla ya no se gana solo respondiendo rápido, sino respondiendo mejor.</p>",
      "<p><em>¿Crees que este nuevo enfoque de razonamiento sustituirá la forma en que estudiamos y programamos hoy en día? Deja tu opinión en los comentarios.</em></p>",
    ].join("\n"),
    coverImage:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgjuC2dl4hNDng2RyHQcc9tDi3UEjF5MbyLGLMeCnh4wPChHDJ7Lk_bHnEeBIegxXTlvlWL0J60iu-XFgCCrJcocQyQNH74hnKBku8vdZMohaOUNAqGhq9xzcoAn71YEPYEiP4qyfniySFHmHPI7mauIzREDrAj0xCL6JmffHLh7CDqnWW2VdnjBnrN3LDS/s1600/rubaitul-azad-58HvxSq7rrU-unsplash.jpg",
    coverImageWidth: 1600,
    coverImageHeight: 1078,
    coverImageAlt:
      "Ilustración 3D de una tecla blanca con el símbolo de Gemini sobre un degradado rojo, violeta y azul.",
    category: "Inteligencia artificial",
    author: "Bitácora Digital",
    publishedAt: "2026-10-19T07:27:21.455-07:00",
    readingTimeMinutes: 3,
    originalUrl:
      "https://bitacoradigitalzegel.blogspot.com/2026/10/gemini-argon.html",
  },
];

export const leadArticle = articles[0];
export const latestArticles = articles.slice(1);
export const selectionArticles = articles.slice(0, 4);
export const topStories = [articles[0], articles[2], articles[3]];

export const topics: Topic[] = [
  { category: "Inteligencia artificial", count: 3 },
  { category: "Desarrollo", count: 1 },
  { category: "Seguridad", count: 1 },
];

const shortDateFormatter = new Intl.DateTimeFormat("es-PE", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "America/Lima",
});

const longDateFormatter = new Intl.DateTimeFormat("es-PE", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Lima",
});

export function formatDate(isoDate: string): string {
  return shortDateFormatter.format(new Date(isoDate)).replaceAll(".", "");
}

export function formatLongDate(isoDate: string): string {
  const formatted = longDateFormatter.format(new Date(isoDate));

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}
