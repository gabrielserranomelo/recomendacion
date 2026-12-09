/* Recomendación · 11.º · "¿Legal, justo, o las dos cosas?"  (español)
   Caso contemporáneo: sentencia T-323 de 2024 (Corte Constitucional). Periodos: Actividad 2 (orden político colombiano).
   Lecturas escritas para esta actividad. */
(function () {
  const RULE = "La nota depende de tu justificación y de las preguntas de seguimiento cuando presentes (después del 20 de enero).";

  const UI = {
    lang: "es", track: "11",
    pageTitle: "Recomendación · 11.º",
    brand: "Gimnasio Fontana · Ciencias Sociales 11",
    kicker: "Recomendación · segundo periodo",
    title: "¿Legal, justo, o las dos cosas?",
    subtitle: "Lee con calma, toma una posición, mira cómo la cambia la información nueva y prepárate para defender tu razonamiento en voz alta.",
    rule: RULE,
    deadline: "Sube el PDF a Toddle a más tardar el miércoles 20 de enero de 2027 (Día 6).",
    due: { label: "Sube tu PDF a Toddle", day: "Mié 20 ene", left: (n) => n > 1 ? "faltan " + n + " días" : n === 1 ? "mañana" : n === 0 ? "hoy" : "ya pasó la fecha", after: "Presentaciones después del 20 de enero" },
    tl: { today: "hoy", due: "entrega", months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"] },
    stats: { steps: "Pasos hechos", words: "Palabras escritas", locks: "Respuestas bloqueadas" },
    next: { go: "Ir", pre: "Sigue:", lock: "Sigue: bloquear tu respuesta", fill: "Sigue: termina este paso", pdf: "Sigue: descargar tu PDF", done: "PDF listo para subir" },
    trackNote: "El tiempo que pasas leyendo y escribiendo en esta página queda registrado para tu profesor.",
    readMin: (m) => m + " min de lectura",
    signin: { h: "Ingresa", sec: "Sección", doc: "Número de documento", go: "Entrar", offline: "Continuar sin ingresar",
      bad: "No te encontramos para esta recomendación. Revisa tu sección y tu número de documento. Si sigue mal, avisa a tu profesor.",
      net: "No se pudo conectar con el servidor. Puedes continuar sin ingresar: tu trabajo se guarda en este navegador y puedes descargar el PDF, pero tu profesor no verá tu avance.",
      notready: "Esta página todavía no está abierta. Inténtalo más tarde.", name: "Tu nombre completo", start: "Empezar", local: "Tu trabajo se guarda en este navegador, en este equipo. Usa el mismo equipo y navegador hasta que descargues tu PDF.", hOff: "Empieza aquí" },
    hello: (n) => "Hola, " + n.split(" ")[0] + ".",
    noPaste: "Aquí no se puede copiar ni pegar: escríbelo con tus propias palabras.",
    capLine: (c) => "Si lo haces bien, esta actividad puede subir tu nota de las dos primeras actividades hasta " + Number(c).toFixed(1).replace(".", ",") + ".",
    stepWord: "Paso",
    lock: "Bloquear mi respuesta", locked: "Bloqueada", needMore: "Primero completa todo lo anterior.",
    words: (n, m) => n + " / " + m + " palabras", minWords: (m) => "mínimo " + m + " palabras",
    yourFirst: "Tu primera respuesta (bloqueada)", conf: "Mantener este orden", moveUp: "Subir", moveDown: "Bajar",
    saved: "Guardado", saving: "Guardando…", offlineBadge: "Guardado solo en este navegador",
    pdf: { btn: "Descargar mi PDF", busy: "Creando PDF…", done: "Tu PDF está listo. Súbelo en Toddle a «Recomendación».",
      file: "Recomendacion_11", footer: RULE, name: "Nombre", section: "Sección", date: "Fecha", locked: "bloqueada", firstAnswer: "Primera respuesta (antes de la revelación)",
      time: (a, r) => "Tiempo activo en la página: " + a + " min · de ellos, leyendo: " + r + " min" },
    finish: { h: "Listo. Una última mirada.", p: "Vuelve a leer tus respuestas. En la sustentación te preguntarán sobre ellas, y el PDF es lo que tendrás enfrente.",
      tick: "Entiendo que mi nota depende de mi justificación y de mis respuestas a las preguntas de seguimiento cuando presente." },
  };

  const READ_OPTS = [{ v: "says", l: "Lo dice" }, { v: "opposite", l: "Dice lo contrario" }, { v: "silent", l: "No lo dice" }];
  const READ_LABEL = { says: "Lo dice", opposite: "Dice lo contrario", silent: "No lo dice" };

  /* --------------------------------------------------------------- LECTURAS */
  const R_LAW = { t: "reading", id: "r-law", kicker: "Lectura 1", title: "¿Qué hace que una norma sea derecho?", paras: [
    "Imagina dos órdenes. En la primera, un grupo armado le exige a un comerciante que pague una «vacuna» cada mes. En la segunda, el Congreso aprueba un impuesto y la DIAN se lo cobra. Las dos obligan; las dos están respaldadas por la amenaza de una sanción. Y sin embargo decimos que solo la segunda es derecho. ¿Por qué?",
    "## La respuesta del positivismo",
    "Una respuesta muy influyente es la del positivismo jurídico. Para el filósofo británico H. L. A. Hart (1907–1992), lo que distingue al derecho no es la fuerza, sino que sus normas pertenecen a un <b>sistema</b>: hay reglas que dicen quién puede crear normas, cómo se crean, cómo se cambian y quién resuelve los conflictos. Hart llamó <em>regla de reconocimiento</em> a la práctica compartida que permite a jueces y funcionarios identificar qué cuenta como derecho válido en un país. En Colombia, por ejemplo, una ley es válida si la aprueba el Congreso siguiendo el procedimiento de la Constitución y la Corte Constitucional no la declara inconstitucional.",
    "De ahí sale una tesis clave: <mark>que una norma sea válida es una pregunta distinta de que sea justa.</mark> Una ley puede haberse aprobado correctamente y ser, al mismo tiempo, injusta. Esto no significa que a los positivistas no les importe la justicia; significa que, para criticar una ley, primero hay que poder reconocerla como ley. Hart sostenía que es más honesto decir «esto es derecho, pero es demasiado inicuo para obedecerlo» que fingir que una ley injusta no existe.",
    "## La prueba del nazismo: Radbruch",
    "La experiencia del nazismo puso esa idea a prueba. Muchas de las atrocidades del régimen se cometieron con apariencia de legalidad: leyes aprobadas, decretos firmados, jueces que los aplicaban. Después de la guerra, el jurista alemán Gustav Radbruch (1878–1949), que antes había estado cerca del positivismo, publicó en 1946 un texto que se volvió famoso. Allí propuso lo que hoy se llama la <b>fórmula de Radbruch</b>: en general, el derecho positivo debe aplicarse aunque su contenido sea injusto, porque la seguridad jurídica también es un valor; pero cuando la contradicción entre la ley y la justicia alcanza un grado <em>insoportable</em>, la ley debe ceder ante la justicia. Y cuando ni siquiera se busca la justicia —cuando se niega a propósito la igualdad entre las personas—, esa norma ni siquiera es derecho.",
    "La fórmula no se quedó en los libros. Tribunales alemanes la usaron después de 1945 y otra vez en los años noventa, tras la reunificación, para juzgar a guardias de la frontera de la antigua Alemania Oriental que habían disparado contra personas que intentaban cruzar el Muro de Berlín. Los guardias alegaron que cumplían las leyes y órdenes vigentes; los tribunales respondieron que esas normas eran tan injustas que no podían justificar los disparos.",
    "## El costo de cada posición",
    "Las dos posiciones tienen costos. Si se sigue a Radbruch, ¿quién decide cuándo una injusticia es «insoportable»? ¿Un juez, con sus propias convicciones? Si se sigue a Hart, ¿qué protege a las personas cuando el procedimiento mismo es el instrumento de la injusticia?",
    "## La respuesta de la Constitución de 1991",
    "La Constitución de 1991 intenta una tercera vía. Define a Colombia como un <b>Estado social de derecho</b> (artículo 1): no basta que las normas se aprueben correctamente; deben respetar los derechos fundamentales. La Constitución es «norma de normas» (artículo 4): la Corte Constitucional puede retirar del ordenamiento las leyes que la contradigan, y cualquier persona puede presentar una <b>acción de tutela</b> (artículo 86) para pedirle a un juez la protección inmediata de un derecho fundamental. En cierto modo, la Constitución metió parte de la pregunta por la justicia dentro del propio sistema jurídico.",
    "Con esas herramientas vas a mirar un caso de 2023 y un periodo de la historia de Colombia: dos situaciones en las que «¿es legal?» y «¿es justo?» no siempre tienen la misma respuesta.",
  ], cite: "Escrita para esta actividad, a partir de H. L. A. Hart, El concepto de derecho (1961) y «El positivismo y la separación entre el derecho y la moral» (1958); G. Radbruch, «Arbitrariedad legal y derecho supralegal» (1946); Constitución Política de 1991, arts. 1, 4 y 86." };

  const R_LAW_CHECK = { t: "triage", id: "rc1", fb: "LR", labels: READ_LABEL, opts: READ_OPTS,
    label: "Comprueba tu lectura. Para cada afirmación: ¿la Lectura 1 <b>lo dice</b>, <b>dice lo contrario</b> o <b>no lo dice</b>? Vuelve al texto si lo necesitas.",
    items: [
      { id: "a", html: "Para Hart, lo que hace que una norma sea derecho es que esté respaldada por la fuerza.", key: "opposite", why: "Para Hart lo decisivo es que la norma pertenezca a un sistema con reglas sobre quién y cómo se crea el derecho, no la fuerza." },
      { id: "b", html: "Según el positivismo, una ley válida puede ser injusta.", key: "says", why: "Es la tesis clave: validez y justicia son preguntas distintas." },
      { id: "c", html: "Radbruch pensaba que toda ley injusta deja de ser derecho.", key: "opposite", why: "Solo cuando la injusticia es «insoportable», o cuando ni siquiera se busca la justicia. En general, la ley injusta se aplica." },
      { id: "d", html: "La Corte Constitucional colombiana ha aplicado la fórmula de Radbruch.", key: "silent", why: "La lectura habla de tribunales alemanes. De la Corte colombiana no dice eso." },
      { id: "e", html: "La Constitución de 1991 permite retirar del ordenamiento leyes que la contradigan.", key: "says", why: "Artículo 4 y control de la Corte Constitucional." },
    ] };

  const R_CASE = { t: "reading", id: "r-case", kicker: "Lectura 2", title: "Un juez, ChatGPT y un niño con autismo", paras: [
    "En Colombia, la salud se presta a través de las <b>EPS</b> (entidades promotoras de salud), que administran la afiliación de las personas y contratan los servicios. Al usar ciertos servicios, a veces hay que pagar una parte: las <em>cuotas moderadoras</em> y los <em>copagos</em>. Las normas de salud prevén excepciones a esos cobros para algunas personas y situaciones.",
    "Cuando alguien considera que una entidad le vulnera un derecho fundamental, como la salud, puede presentar una <b>acción de tutela</b>. Es un mecanismo rápido: la Constitución da al juez un máximo de diez días para decidir. Si una de las partes no está de acuerdo, puede impugnar el fallo para que lo revise un juez de segunda instancia. Después, la Corte Constitucional puede escoger algunos de esos casos para revisarlos y fijar criterios para todo el país.",
    "## El caso",
    "La madre de un niño diagnosticado con trastorno del espectro autista presentó una tutela contra la EPS de su hijo. Pedía que se le exonerara de pagar cuotas moderadoras y copagos por sus terapias, y que se cubriera el transporte para asistir a ellas. El juez de primera instancia le dio la razón; la EPS impugnó.",
    "En enero de 2023, un juzgado laboral de Cartagena resolvió la segunda instancia y confirmó la protección. Pero hizo algo que nadie había hecho en Colombia: en su sentencia transcribió preguntas que le había hecho a <b>ChatGPT</b> —por ejemplo, si un menor con autismo está exonerado de pagar cuotas moderadoras en sus terapias— y las respuestas del chatbot. Explicó que usaba la herramienta para agilizar la redacción, no para reemplazar su decisión.",
    "## La discusión",
    "La noticia dio la vuelta al mundo. Hubo quien lo celebró como una justicia más rápida, en un país donde los procesos pueden tardar años. Otros señalaron riesgos: los chatbots pueden inventar datos o citar normas que no existen (lo que se llama «alucinar»), pueden reproducir sesgos, y no es evidente quién responde por una decisión si parte del razonamiento lo produjo una máquina. Y hubo una pregunta de fondo: <mark>¿qué espera una persona cuando acude a un juez? ¿Solo la respuesta correcta, o también que un ser humano responsable haya pensado su caso?</mark>",
    "Fíjate en lo que estaba en juego. La pregunta que llegó a la Corte Constitucional no era solo si el niño tenía derecho a lo que pedía, sino <em>cómo</em> se había llegado a la decisión. Por eso el caso sirve para pensar la diferencia entre el resultado de una decisión y el procedimiento con el que se toma.",
  ], cite: "Escrita para esta actividad a partir de la sentencia T-323 de 2024 (antecedentes) y de la cobertura de prensa de 2023." };

  const R_COURT = { t: "reading", id: "r-court", kicker: "Lectura 3", title: "Lo que decidió la Corte (sentencia T-323 de 2024)", paras: [
    "La Corte Constitucional escogió el caso para revisión y en 2024 profirió la sentencia T-323. No se limitó a la situación del niño: aprovechó para fijar, por primera vez, criterios sobre el uso de inteligencia artificial por parte de los jueces.",
    "<b>Primero</b>, revisó si hubo violación del <em>debido proceso</em>: el derecho de toda persona a ser juzgada con las garantías debidas y por el juez que corresponde. La Corte concluyó que no. Según su análisis, ChatGPT <mark>no reemplazó la función del juez</mark>: la decisión se apoyaba en las normas y en la jurisprudencia, y las respuestas del chatbot se usaron como complemento. No había, por tanto, razón para invalidar la sentencia.",
    "<b>Segundo</b>, consideró que no se cumplieron del todo los principios de <b>transparencia</b> y de <b>responsabilidad</b>: el uso de la herramienta debía explicarse con claridad y quedar sujeto a la verificación y al control del juez.",
    "<b>Tercero</b>, fijó criterios para el futuro. Entre ellos: la inteligencia artificial puede usarse como herramienta de apoyo, nunca como fuente de autoridad jurídica ni para sustituir el razonamiento del juez; quien la use debe informarlo y verificar lo que produce; deben protegerse los datos personales de las partes; y siempre debe haber control humano sobre la decisión. Además, pidió al Consejo Superior de la Judicatura —el órgano que administra la Rama Judicial— expedir lineamientos sobre el tema.",
    "## Fíjate en el tipo de argumento",
    "La Corte no dice «el resultado fue bueno, así que todo está bien», ni «se usó una máquina, así que todo es inválido». Distingue tres cosas: el resultado se sostiene; el procedimiento tuvo fallas que no alcanzaron a invalidarlo; y, hacia el futuro, el procedimiento tiene reglas nuevas.",
  ], cite: "Corte Constitucional, sentencia T-323 de 2024 (relatoría); Consejo Superior de la Judicatura, circular PCSJC24-37 («ABC»). Resumen escrito para esta actividad." };

  const R_DEFEND = { t: "reading", id: "r-defend", kicker: "Lectura 5", title: "Cómo responder una pregunta que no puedes responder del todo", paras: [
    "En la sustentación te harán preguntas de seguimiento. Algunas no tendrán respuesta completa, porque la evidencia es incompleta. Eso es normal en historia y en derecho, y hay una manera hábil de manejarlo.",
    "<b>Di lo que sabes y cómo lo sabes.</b> «La Ley 69 de 1928 convirtió en delito ciertas protestas, y se expidió el 30 de octubre» es más fuerte que «el gobierno era muy represivo». Nombrar la fuente es parte de la respuesta.",
    "<b>Di lo que no sabes.</b> «La ley no me dice quién ordenó disparar en Ciénaga.» No es una debilidad: muestra que entiendes los límites de tu evidencia.",
    "<b>Di qué lo resolvería.</b> «Para saberlo, necesitaría las órdenes militares de esos días o los testimonios del juicio.» Nombrar la evidencia que falta convierte el «no sé» en un plan de investigación.",
    "<b>No inventes certezas.</b> Las respuestas más débiles son seguras y sin apoyo. Casi siempre viene una pregunta más, y una respuesta inventada rara vez la resiste.",
    "<b>Concede cuando el otro lado tiene un punto.</b> «Es una objeción justa: mi tesis vale para la ley, no para cómo se aplicó.» Tu argumento se hace más pequeño, y más fuerte.",
    "## Dos respuestas a la misma pregunta",
    "<em>Pregunta: «¿Cómo sabe que la Ley de los Caballos era injusta y no solo dura?»</em>",
    "Débil: «Porque todo el mundo sabe que Núñez era un dictador.»",
    "Fuerte: «Porque autorizaba a castigar “sin formalidad alguna”: sin juicio, sin defensa. Puede discutirse si fue dura o injusta, pero quitar el procedimiento es lo que la acerca a lo que Radbruch llamaría una injusticia grave. Lo que no sé es a cuántas personas se aplicó; para eso necesitaría los registros de las medidas.»",
  ], cite: "Escrita para esta actividad." };

  /* --------------------------------------------------------------- PERIODOS */
  const PERIODS = [
    { v: "olimpo", l: "Olimpo Radical" }, { v: "regeneracion", l: "Regeneración" }, { v: "mil", l: "Guerra de los Mil Días" },
    { v: "hegemonia", l: "Hegemonía Conservadora" }, { v: "liberal", l: "República Liberal" },
  ];
  const PERIOD_INFO = {
    olimpo: { name: "Olimpo Radical (c. 1863–1886)",
      paras: [
        "En 1863, al terminar una guerra civil ganada por los liberales del general Tomás Cipriano de Mosquera, una convención reunida en Rionegro (Antioquia) aprobó una nueva constitución. El país pasó a llamarse <b>Estados Unidos de Colombia</b> y quedó formado por nueve estados soberanos, cada uno con su propia constitución, sus leyes y sus fuerzas armadas. El gobierno central quedó débil a propósito: el presidente gobernaba solo dos años y no podía ser reelegido de inmediato.",
        "La Constitución de Rionegro garantizó libertades muy amplias para la época: de prensa sin restricciones, de expresión, de culto, de enseñanza, de asociación, e incluso la de comerciar armas y municiones. Los liberales radicales que dominaron esos años —a quienes sus rivales llamaron, con ironía, el «Olimpo»— buscaban limitar el poder de la Iglesia católica: ya en 1861 Mosquera había decretado la <em>desamortización de bienes de manos muertas</em>, que puso en venta muchas tierras de la Iglesia, y en 1870 el gobierno impulsó una educación pública laica.",
        "Las promesas chocaron con la realidad. Cada estado tenía sus propias reglas electorales y sus propios ejércitos, y las disputas locales terminaban a menudo en levantamientos armados; en 1876–1877 hubo además una guerra nacional, en parte por la reforma educativa. <mark>Las libertades estaban escritas, pero el gobierno central casi no tenía cómo hacerlas cumplir</mark> en un estado que decidiera desconocerlas.",
        "En 1885, tras otra guerra civil, el presidente Rafael Núñez declaró que la Constitución de 1863 había dejado de existir. Empezaba la Regeneración.",
      ],
      check: [
        { id: "a", html: "La Constitución de 1863 creó un gobierno central fuerte para garantizar las libertades.", key: "opposite", why: "El gobierno central quedó débil a propósito." },
        { id: "b", html: "La Constitución de Rionegro permitía comerciar armas.", key: "says", why: "Está entre las libertades que garantizó." },
        { id: "c", html: "La mayoría de los colombianos estaba de acuerdo con la Constitución de 1863.", key: "silent", why: "La lectura no dice nada sobre lo que pensaba la mayoría." },
      ],
      q: "¿Qué pasa cuando una constitución promete libertades casi sin límite pero el Estado no puede hacer cumplir ninguna decisión? ¿Es justo —o siquiera útil— un derecho que nadie puede garantizar?",
      lim: "La Carta de 1863 muestra lo que se prometía, no cómo se vivía: no dice cuántas personas disfrutaron de esas libertades ni qué pasaba cuando un estado desobedecía.",
      cite: "Constitución de los Estados Unidos de Colombia (1863). Lectura escrita para esta actividad; las fechas del periodo varían según los historiadores." },
    regeneracion: { name: "Regeneración (1886–c. 1900)",
      paras: [
        "Rafael Núñez, que había sido liberal, llegó a la conclusión de que el país necesitaba orden antes que libertades. Con los conservadores y con intelectuales como Miguel Antonio Caro impulsó la <b>Constitución de 1886</b>, que le dio al país su nombre actual: República de Colombia.",
        "El cambio fue profundo. Los estados soberanos se convirtieron en departamentos, cuyos gobernadores nombraba el presidente. El periodo presidencial pasó de dos a seis años. La religión católica fue reconocida como la de la nación y, en 1887, el <em>Concordato</em> con la Santa Sede le devolvió a la Iglesia un papel central, por ejemplo en la educación. La prensa quedó sujeta a nuevas responsabilidades y restricciones.",
        "Un instrumento clave fue la <b>Ley 61 de 1888</b>, conocida como «Ley de los Caballos». Facultaba al presidente para prevenir y reprimir, «sin formalidad alguna», los delitos contra el Estado que afectaran el orden público, con medidas como el confinamiento, la expulsión del territorio, la prisión o la pérdida de los derechos políticos. <mark>La aprobó el Congreso, es decir, siguió el procedimiento previsto; y sin embargo autorizaba a castigar sin juicio.</mark>",
        "Los liberales quedaron casi excluidos del Congreso y del gobierno. Sus protestas contra el autoritarismo, contra el manejo de la moneda —el Banco Nacional emitió papel moneda en grandes cantidades— y contra la falta de garantías electorales desembocaron en levantamientos en 1885 y 1895 y, finalmente, en la guerra de 1899.",
      ],
      check: [
        { id: "a", html: "Con la Constitución de 1886, los gobernadores eran nombrados por el presidente.", key: "says", why: "Los estados pasaron a ser departamentos con gobernadores nombrados por el presidente." },
        { id: "b", html: "La Ley de los Caballos se impuso sin pasar por el Congreso.", key: "opposite", why: "La aprobó el Congreso: siguió el procedimiento previsto." },
        { id: "c", html: "La Ley de los Caballos se aplicó a miles de personas.", key: "silent", why: "La lectura no da ninguna cifra de personas castigadas." },
      ],
      q: "¿Puede una ley válida, aprobada por el Congreso, autorizar a actuar sin procedimiento? ¿Qué le queda al derecho cuando la propia ley elimina las formas?",
      lim: "La ley dice qué se autorizaba; no dice a cuántas personas se castigó ni si se usó como se temía.",
      cite: "Constitución de 1886; Ley 61 de 1888 (texto en el archivo de la Rama Judicial); El Espectador, «La ley de los caballos». Lectura escrita para esta actividad." },
    mil: { name: "Guerra de los Mil Días (1899–1902)",
      paras: [
        "En octubre de 1899, los liberales se alzaron en armas contra el gobierno conservador. Denunciaban que la Regeneración los había excluido del poder: elecciones sin garantías, prensa censurada, una economía golpeada por la caída del precio del café y por el papel moneda. Los conservadores respondían que defendían el orden constitucional contra una rebelión.",
        "La guerra duró casi tres años y se peleó sobre todo en Santander, la costa Caribe, el Tolima, Cundinamarca y Panamá, que entonces era parte de Colombia. En mayo de 1900, la batalla de <b>Palonegro</b>, cerca de Bucaramanga, fue una derrota decisiva para los ejércitos liberales; después, la guerra se volvió de guerrillas. El número de muertos es incierto: <mark>la cifra que suele citarse, cercana a cien mil, se discute.</mark>",
        "El fin llegó con tres acuerdos en 1902: <b>Neerlandia</b> (24 de octubre), firmado por Rafael Uribe Uribe; <b>Wisconsin</b> (21 de noviembre), firmado por Benjamín Herrera a bordo de un buque de guerra de Estados Unidos en la bahía de Panamá; y <b>Chinácota</b>, en Norte de Santander. Los acuerdos incluyeron la entrega de armas, la libertad de los prisioneros de guerra y presos políticos y una amplia amnistía.",
        "Menos de un año después, en noviembre de 1903, Panamá se separó de Colombia con el apoyo de Estados Unidos, que quería construir el canal. Muchos historiadores relacionan esa separación con la debilidad del país después de la guerra.",
      ],
      check: [
        { id: "a", html: "La batalla de Palonegro fue una victoria liberal.", key: "opposite", why: "Fue una derrota decisiva para los liberales." },
        { id: "b", html: "Las fuentes coinciden en que murieron exactamente cien mil personas.", key: "opposite", why: "La lectura dice que esa cifra se discute." },
        { id: "c", html: "Benjamín Herrera firmó el tratado de Wisconsin porque Estados Unidos lo obligó.", key: "silent", why: "Dice dónde se firmó (en un buque estadounidense), no por qué firmó Herrera." },
      ],
      q: "¿Es legítimo alzarse en armas contra un gobierno legal? ¿Es justa una paz que perdona a todos? ¿Vale un acuerdo firmado bajo la presión de una potencia extranjera?",
      lim: "Los tratados dicen qué se acordó, no por qué firmó cada jefe. Las fuentes difieren en fechas y en cuánto pesó la presión de Estados Unidos.",
      cite: "Museo Nacional de Colombia, material sobre los tratados de 1902. Lectura escrita para esta actividad." },
    hegemonia: { name: "Hegemonía Conservadora (1886–1930)",
      paras: [
        "Entre 1886 y 1930, todos los presidentes de Colombia fueron conservadores. Hubo, sin embargo, cambios importantes. Tras la pérdida de Panamá, el gobierno de Rafael Reyes (1904–1909) buscó modernizar el país con obras públicas, pero gobernó de manera autoritaria y cerró el Congreso. En 1910, una reforma constitucional redujo el periodo presidencial a cuatro años, prohibió la pena de muerte y garantizó cierta representación a la minoría.",
        "En los años veinte entró al país mucho dinero: la indemnización de 25 millones de dólares que pagó Estados Unidos por Panamá y numerosos préstamos extranjeros. Fue la llamada «danza de los millones»: se construyeron ferrocarriles y carreteras, crecieron las ciudades y aparecieron nuevos trabajadores asalariados —en el petróleo de Barrancabermeja, en los puertos del río Magdalena, en las plantaciones de banano de la United Fruit Company—. Con ellos llegaron sindicatos, huelgas e ideas socialistas.",
        "El gobierno respondió con mano dura. El 30 de octubre de 1928 se expidió la <b>Ley 69</b>, llamada «Ley Heroica», que restringía la prensa y convertía en delito ciertas formas de protesta y de organización consideradas subversivas; la minoría liberal del Congreso se opuso. <mark>Dos semanas después</mark>, el 12 de noviembre, empezó la huelga de los trabajadores bananeros en la zona de Ciénaga (Magdalena). Pedían, entre otras cosas, ser reconocidos como trabajadores de la compañía, descanso dominical y mejores condiciones. En la noche del 5 al 6 de diciembre, el ejército disparó contra los huelguistas reunidos en la plaza de Ciénaga: es la masacre de las bananeras. El número de víctimas sigue en discusión.",
        "En 1929, el joven congresista liberal Jorge Eliécer Gaitán denunció la masacre en el Congreso. El desprestigio del gobierno, la crisis económica mundial y la división de los conservadores abrieron el camino a la victoria liberal de 1930.",
      ],
      check: [
        { id: "a", html: "La Ley Heroica se expidió como respuesta a la masacre de las bananeras.", key: "opposite", why: "Se expidió antes: el 30 de octubre, dos semanas antes de que empezara la huelga." },
        { id: "b", html: "La reforma de 1910 prohibió la pena de muerte.", key: "says", why: "Junto con el periodo de cuatro años y la representación de la minoría." },
        { id: "c", html: "El gobierno de Estados Unidos ordenó disparar contra los huelguistas.", key: "silent", why: "La lectura dice que disparó el ejército; no dice quién dio la orden." },
      ],
      q: "¿Es justa —o siquiera aceptable— una ley que convierte la protesta en delito? ¿La ley limita al poder o es su instrumento?",
      lim: "La ley muestra la intención de quienes la aprobaron; por sí sola no prueba quién ordenó los hechos de diciembre ni cuántas personas murieron (las cifras varían entre fuentes).",
      cite: "Ley 69 de 1928, Diario Oficial n.º 20934; Revista de Estudios Histórico-Jurídicos, sobre la Ley Heroica. Lectura escrita para esta actividad." },
    liberal: { name: "República Liberal (1930–1946)",
      paras: [
        "En 1930 ganó la presidencia el liberal Enrique Olaya Herrera, con apoyo de algunos conservadores. Empezaban dieciséis años de gobiernos liberales en un país golpeado por la crisis económica mundial de 1929.",
        "El cambio más profundo llegó con Alfonso López Pumarejo (1934–1938) y su programa, la «Revolución en Marcha». La <b>reforma constitucional de 1936</b> dijo que la propiedad es una función social que implica obligaciones, y permitió expropiar por motivos de utilidad pública o interés social, <mark>mediante sentencia judicial e indemnización previa</mark>. Autorizó al Estado a intervenir en la economía, reconoció el derecho de huelga (salvo en los servicios públicos) y eliminó los requisitos de saber leer o tener propiedades para que los hombres votaran. Las mujeres no votarían hasta 1957.",
        "Ese mismo año, la <b>Ley 200 de 1936</b>, la «ley de tierras», respondió a años de conflictos entre colonos y hacendados. Presumía que era privada la tierra que se explotaba económicamente, protegía a los colonos que trabajaban tierras que nadie explotaba y estableció que el dueño que dejara de explotar su tierra durante diez años podía perderla: la extinción del dominio.",
        "Las reformas despertaron una fuerte oposición. Para muchos conservadores, para la Iglesia y para buena parte de los grandes propietarios eran un ataque a la propiedad y a la religión; para algunos liberales se quedaban cortas. En 1946, divididos entre dos candidatos —Gabriel Turbay y Jorge Eliécer Gaitán—, los liberales perdieron la presidencia frente al conservador Mariano Ospina Pérez.",
      ],
      check: [
        { id: "a", html: "La reforma de 1936 permitía expropiar sin indemnización.", key: "opposite", why: "Exigía sentencia judicial e indemnización previa." },
        { id: "b", html: "La Ley 200 de 1936 permitía que un propietario perdiera la tierra que dejaba de explotar.", key: "says", why: "Diez años sin explotarla: extinción del dominio." },
        { id: "c", html: "La Ley 200 de 1936 resolvió los conflictos de tierras en Colombia.", key: "silent", why: "La lectura dice que respondió a esos conflictos, no que los resolviera." },
      ],
      q: "¿Es justo quitarle la tierra a quien no la usa? ¿Quién decide, con qué procedimiento y con qué compensación?",
      lim: "Las normas dicen qué se podía hacer; no dicen cuánta tierra cambió de manos en la práctica.",
      cite: "Acto Legislativo 1 de 1936; Ley 200 de 1936. Lectura escrita para esta actividad. Compara con tu trabajo de décimo sobre tierra." },
  };

  const POS = [{ v: "A", l: "La sentencia es válida y justa: lo que importa es que protege al niño." },
    { v: "B", l: "El resultado puede ser justo, pero el procedimiento es dudoso." },
    { v: "C", l: "La sentencia no debería valer, aunque su resultado sea bueno." },
    { v: "D", l: "Depende de algo que todavía no sé." }];

  const LV = (a, b, c, d) => [{ lv: "DI+", html: a }, { lv: "DD", html: b }, { lv: "DL", html: c }, { lv: "DE", html: d }];
  const CRITERIA = [
    { id: "conc", group: "Lectura y comprensión", label: "Comprensión conceptual",
      ladder: LV("Reconoce algunos conceptos centrales, pero los explica de forma fragmentaria y con errores frecuentes.", "Reconoce algunos conceptos, pero sus explicaciones son parciales o imprecisas.", "Explica con precisión las distinciones centrales de la lectura.", "Relaciona los conceptos y reconoce tensiones o límites en las definiciones presentadas."),
      mod: { task: "Tres estudiantes explican la diferencia entre derecho <b>sustantivo</b> y derecho <b>procedimental</b> usando el caso del juez y ChatGPT. Ordénalas de mejor a más débil y explica dónde trazas la línea entre la primera y la segunda.",
        items: [
          { k: "A", html: "El derecho sustantivo dice qué derechos y deberes tenemos (por ejemplo, el derecho a la salud del niño); el procedimental dice cómo se decide y se reclama: quién juzga, con qué pasos y con qué razones. El niño reclama algo sustantivo; el uso del chatbot es una cuestión procedimental: ¿cómo debe razonar y justificarse el juez?" },
          { k: "B", html: "Sustantivo es lo importante del derecho y procedimental son los trámites. El juez usó ChatGPT para hacer el trámite más rápido." },
          { k: "C", html: "Sustantivo es el derecho que está en la ley y procedimental es el que no está en la ley sino en la práctica." } ],
        key: ["A", "B", "C"],
        whys: { A: "Define bien cada término y los aplica al caso sin confundirlos. Cerca de DE.", B: "Reconoce que hay una diferencia, pero reduce lo procedimental a «trámite» y no lo conecta con el caso (DD).", C: "Confunde los conceptos: lo procedimental también está en la ley (DI+)." } } },
    { id: "arg", group: "Lectura y comprensión", label: "Reconstrucción argumentativa",
      ladder: LV("Identifica el tema, pero no logra reconstruir la tesis ni el vínculo entre las razones.", "Identifica el tema general, pero no explica cómo se conectan las razones.", "Reconstruye la tesis y las razones principales de manera coherente.", "Reconstruye el argumento con precisión y distingue tesis, razones, ejemplos y consecuencias."),
      mod: { task: "Lee este texto breve, escrito para esta actividad: <em>«Una regla puede ser válida sin ser justa. Por eso, preguntar “¿es ley?” no es lo mismo que preguntar “¿es justo?”. Quien confunde las dos preguntas termina defendiendo cualquier norma por el solo hecho de existir, o negando toda norma que le disgusta. Distinguirlas no significa que la moral no importe: significa que la crítica moral del derecho solo es posible si el derecho no se define como lo moralmente correcto.»</em> Tres estudiantes reconstruyen el argumento. Ordénalas de mejor a más débil.",
        items: [
          { k: "A", html: "Tesis: «¿es ley?» y «¿es justo?» son preguntas distintas. Razón: si se confunden, o se defiende toda norma por existir o se rechaza toda norma que no gusta. Consecuencia: la crítica moral del derecho solo es posible si el derecho no se define como lo moralmente correcto." },
          { k: "B", html: "El texto habla de la ley, de lo justo y de la moral, y de que son cosas importantes." },
          { k: "C", html: "Tesis: la moral no importa para el derecho. Razón: una regla puede ser válida sin ser justa." } ],
        key: ["A", "B", "C"],
        whys: { A: "Separa tesis, razón y consecuencia, y conserva el sentido del texto. Cerca de DE.", B: "Identifica el tema pero no reconstruye ninguna tesis ni conecta razones (DD).", C: "Invierte la tesis: el texto dice expresamente que distinguir <em>no</em> significa que la moral no importe (DI+)." } } },
    { id: "apl", group: "Lectura y comprensión", label: "Aplicación y transferencia",
      ladder: LV("Reconoce una idea aplicable, pero no establece una conexión pertinente con el caso.", "Aplica una idea de forma general, con conexiones limitadas.", "Usa las distinciones de la lectura para analizar un caso nuevo.", "Aplica los conceptos con precisión y justifica los límites de su interpretación."),
      mod: { task: "Caso nuevo: un colegio prohíbe en su reglamento que los estudiantes publiquen críticas al colegio en redes sociales. Tres estudiantes aplican la distinción entre «ser norma válida» y «ser justa». Ordénalas de mejor a más débil.",
        items: [
          { k: "A", html: "La prohibición es una norma válida del colegio si se aprobó con el procedimiento del manual de convivencia. Eso no responde si es justa: habría que preguntar si protege algo (la privacidad de otros) o solo silencia críticas. Mi respuesta tiene un límite: no sé qué dice el manual de ese colegio sobre cómo se pueden cambiar las normas." },
          { k: "B", html: "Esta norma muestra que hay normas válidas y justas. Es un buen ejemplo de la distinción del texto." },
          { k: "C", html: "Es injusta porque a mí no me gustaría que me la pusieran." } ],
        key: ["A", "B", "C"],
        whys: { A: "Usa las dos preguntas por separado y reconoce un límite de su interpretación. Cerca de DE.", B: "Nombra el concepto, pero no lo aplica: no dice por qué sería válida ni por qué justa (DD).", C: "Una opinión personal, sin ninguna idea del texto (DI+)." } } },
    { id: "clar", group: "Lectura y comprensión", label: "Claridad y autonomía",
      ladder: LV("Expresa algunas ideas propias, pero las respuestas son fragmentarias y requieren apoyo constante.", "Respuestas comprensibles, aunque poco desarrolladas.", "Respuestas claras, fundamentadas y expresadas con palabras propias.", "Respuestas rigurosas, autónomas y bien estructuradas."),
      mod: { task: "Pregunta: <em>¿por qué no basta definir el derecho como un conjunto de normas respaldadas por la fuerza?</em> Tres estudiantes responden. Ordénalas de mejor a más débil. Pista: pregúntate cuál de las tres podría seguir explicando <u>si le hicieran una pregunta de seguimiento</u>.",
        items: [
          { k: "A", html: "Porque una banda armada también obliga con la fuerza y no es derecho. Lo que distingue al derecho es que sus normas vienen de un sistema con reglas sobre quién puede decidir y cómo. La fuerza sola no distingue una norma de una orden." },
          { k: "B", html: "Porque el derecho es una coacción estatal institucionalizada que opera mediante normas generales y abstractas." },
          { k: "C", html: "Porque hay cosas que no son solo fuerza." } ],
        key: ["A", "B", "C"],
        whys: { A: "Palabras propias, un ejemplo y un criterio. Se puede defender ante cualquier pregunta de seguimiento.", B: "Suena correcta, pero repite términos sin explicarlos: ante «¿qué es coacción institucionalizada?» queda sin respuesta (DD).", C: "Demasiado vaga para seguirla (DI+)." } } },
    { id: "prec", group: "Presentación histórica", label: "Precisión histórica y contextualización",
      ladder: LV("Reconoce algunos datos del periodo, pero confunde procesos y no establece un contexto suficiente.", "Identifica el periodo, pero omite contexto o relaciones importantes.", "Explica con precisión el periodo y sus principales transformaciones políticas.", "Sitúa el periodo con precisión dentro de procesos prolongados de formación estatal y conflicto político."),
      mod: { task: "Tres estudiantes abren una presentación sobre la Regeneración. Ordénalas de mejor a más débil y explica qué dato concreto hace caer a la última.",
        items: [
          { k: "A", html: "Después de la guerra civil de 1884–1885 y del fin del federalismo radical, un grupo encabezado por Rafael Núñez impulsó la Constitución de 1886, que centralizó el país; en 1887 se firmó el Concordato con la Santa Sede. La Regeneración responde al Olimpo Radical." },
          { k: "B", html: "La Regeneración fue un periodo de cambios políticos importantes en Colombia, con nuevas leyes y nuevos gobiernos." },
          { k: "C", html: "La Regeneración fue en 1930, cuando los liberales llegaron al poder y crearon la Constitución de 1886." } ],
        key: ["A", "B", "C"],
        whys: { A: "Fechas, actores y relación con el periodo anterior. Cerca de DL/DE.", B: "No es falsa, pero es tan general que serviría para cualquier periodo (DD).", C: "Mezcla fechas y partidos: la Constitución de 1886 no la crearon los liberales ni es de 1930 (DI+)." } } },
    { id: "evi", group: "Presentación histórica", label: "Evidencias e interpretación",
      ladder: LV("Menciona alguna fuente, pero no logra relacionarla con una afirmación histórica.", "Usa evidencias limitadas o describe las fuentes sin interpretarlas.", "Utiliza evidencias pertinentes para sustentar una explicación histórica.", "Interpreta críticamente las fuentes y conecta las evidencias con un argumento desarrollado."),
      mod: { task: "Afirmación: <em>«La Ley 69 de 1928 muestra que el gobierno conservador quería reprimir la protesta.»</em> Datos: la ley se expidió el 30 de octubre de 1928; la huelga bananera empezó el 12 de noviembre; la masacre fue el 5–6 de diciembre. Tres estudiantes usan la evidencia. Ordénalas de mejor a más débil.",
        items: [
          { k: "A", html: "La ley convirtió en delito las protestas públicas y se expidió antes de que empezara la huelga, así que no fue una respuesta a ella: eso sostiene la intención de reprimir. Pero la ley no prueba quién ordenó los hechos de diciembre: para eso necesitaría otra fuente." },
          { k: "B", html: "La Ley 69 es de 1928 y trata de la prensa y de las protestas." },
          { k: "C", html: "Todos sabían que el gobierno quería matar obreros." } ],
        key: ["A", "B", "C"],
        whys: { A: "Usa la fecha como evidencia, interpreta y dice lo que la fuente no puede probar. Cerca de DE.", B: "Describe la fuente sin interpretarla: ¿y qué demuestra? (DD).", C: "Una afirmación sin evidencia que además va mucho más allá de la ley (DI+)." } } },
    { id: "oral", group: "Presentación histórica", label: "Comunicación oral (preguntas de seguimiento)",
      ladder: LV("Comunica algunos datos, pero la explicación es fragmentaria y depende de la lectura de notas.", "Comunica una explicación básica con organización irregular.", "Presenta una explicación clara y coherente, y responde preguntas.", "Presenta una explicación concisa y convincente, y responde reflexivamente las preguntas."),
      mod: { task: "Una presentación dijo que el liberal Benjamín Herrera firmó el tratado de Wisconsin (21 de noviembre de 1902) por la presión de Estados Unidos. Alguien del público pregunta: <em>«¿Cómo sabe que fue por presión y no por voluntad propia?»</em> Tres respuestas. Ordénalas de mejor a más débil.",
        items: [
          { k: "A", html: "No lo puedo probar del todo. Lo que tengo es que el tratado se firmó a bordo de un buque de guerra estadounidense y que algunas fuentes hablan de la amenaza de una intervención. Lo que me faltaría ver son los documentos del propio Herrera." },
          { k: "B", html: "Sí, eso lo leí." },
          { k: "C", html: "Es un hecho histórico: Estados Unidos obligó a todos los jefes liberales a firmar." } ],
        key: ["A", "B", "C"],
        whys: { A: "Reconoce el límite, usa lo que sí tiene y dice qué buscaría. Así se responde reflexivamente.", B: "No responde la pregunta (DD).", C: "Inventa una certeza que no tiene: ante la siguiente pregunta se cae (DI+)." } } },
  ];

  function steps(S) {
    const A = S.a || {};
    const per = A.period && PERIOD_INFO[A.period];
    const crit = CRITERIA.find((c) => c.id === (A.crit === "unsure" ? "conc" : A.crit));

    const s0 = { id: "s0", name: "Inicio", title: "Cómo funciona", final: "L0", blocks: [
      { t: "html", html: '<div class="flow"><div><b>Lee</b><span>Cinco lecturas. Léelas de verdad: las preguntas dependen de ellas.</span></div><div><b>Compromiso</b><span>Toma una posición <em>antes</em> de saber más.</span></div><div><b>Revelación</b><span>Llega información nueva. ¿Qué cambia?</span></div><div><b>Tu periodo</b><span>Aplica la pregunta a la historia que presentaste.</span></div><div><b>Evalúa y defiende</b><span>Ordena respuestas y escribe las preguntas que esperas que nadie haga.</span></div></div>' },
      { t: "p", html: "Prepárate para <b>leer mucho y escribir poco</b>. Escribir más no da puntos: 40 palabras precisas valen más que 200 vagas. Cuando <b>bloqueas</b> una respuesta ya no puedes cambiarla, porque lo importante es ver cómo se mueve tu pensamiento. Tu PDF conserva la primera versión y la revisada." },
      { t: "note", tone: "rule", html: RULE },
      { t: "lock", id: "L0", label: "Empezar", needs: [], plain: true },
    ] };

    const sR = { id: "sR", name: "Lee", title: "Las herramientas para todo lo que sigue", final: "LR", blocks: [
      { t: "p", html: "Todo lo que sigue usa las ideas de esta lectura. Léela completa antes de responder." },
      R_LAW,
      R_LAW_CHECK,
      { t: "field", id: "vacuna", label: "Con tus palabras: según Hart, ¿por qué la «vacuna» del grupo armado no es derecho y el impuesto sí? ¿Y qué diría Radbruch de una ley aprobada correctamente pero que niega la igualdad?", max: 70 },
      { t: "lock", id: "LR", label: UI.lock, needs: ["rc1", "vacuna"] },
    ] };

    const s1 = { id: "s1", name: "Compromiso", title: "Toma posición antes de saber más", final: "L1", blocks: [
      R_CASE,
      { t: "p", html: "Todavía <b>no</b> te contamos qué decidió la Corte. Primero, tú." },
      { t: "choice", id: "pos", label: "Mi posición sobre la sentencia del juez:", opts: POS },
      { t: "field", id: "why1", label: "Justifica tu posición con una razón, no con una opinión. Usa al menos una idea de la Lectura 1.", max: 60 },
      { t: "field", id: "change", label: "¿Qué dato te haría cambiar de posición?", max: 30 },
      { t: "lock", id: "L1", label: UI.lock, needs: ["pos", "why1", "change"] },
    ] };

    const s2 = { id: "s2", name: "Revelación", title: "Llega información nueva", final: "L2", blocks: [
      { t: "after", lock: "L1", blocks: [
        R_COURT,
        { t: "html", html: '<div class="concepts two"><div><b>Positivismo jurídico</b> (Hart): una decisión es derecho válido si se produce siguiendo las reglas del sistema —quién decide y con qué procedimiento—, sea justa o no. Criticar su justicia es posible, pero es <em>otra</em> pregunta.</div><div><b>Fórmula de Radbruch</b> (1946): la ley injusta se aplica, salvo cuando la injusticia es insoportable; si ni siquiera busca la justicia, no es derecho.</div></div>' },
        { t: "recap", ids: ["why1"], label: "Tu primera respuesta (bloqueada)" },
        { t: "field", id: "rev1", label: "Compara con tu primera respuesta: ¿qué mantienes y qué cambias ahora que sabes lo que decidió la Corte?", max: 60 },
        { t: "field", id: "kind", label: "La Corte distinguió resultado, procedimiento y reglas para el futuro. ¿Su razonamiento se parece más al de Hart o al de Radbruch? Justifica con una idea de la Lectura 3.", max: 60 },
        { t: "field", id: "obj", label: "Escribe la objeción más fuerte que alguien de la posición contraria le haría a tu postura.", max: 60 },
        { t: "field", id: "resp", label: "Respóndele.", max: 60 },
        { t: "lock", id: "L2", label: UI.lock, needs: ["rev1", "kind", "obj", "resp"] },
      ] },
    ] };

    const s3 = { id: "s3", name: "Tu periodo", title: "Lleva la pregunta a tu historia", final: "L3", blocks: [
      { t: "after", lock: "L2", blocks: [
        { t: "p", html: "Ahora lleva la misma pregunta —<b>¿legal?, ¿justo?, ¿el procedimiento o el resultado?</b>— a la historia que presentaste. Elige tu periodo y lee su texto completo." },
        { t: "choice", id: "period", label: "El periodo que presenté (o el que quiero trabajar):", opts: PERIODS },
        ...(per ? [
          { t: "reading", id: "r-per-" + A.period, kicker: "Lectura 4", title: per.name, paras: per.paras, cite: per.cite },
          { t: "triage", id: "rc2", fb: "L3", labels: READ_LABEL, opts: READ_OPTS, label: "Comprueba tu lectura: ¿la Lectura 4 <b>lo dice</b>, <b>dice lo contrario</b> o <b>no lo dice</b>?", items: per.check },
          { t: "note", tone: "info", html: "<b>La pregunta de fondo.</b> " + per.q },
          { t: "note", tone: "warn", html: "<b>Fuente y límite.</b> " + per.lim },
          { t: "field", id: "p1", label: "Elige un hecho de tu periodo. ¿Fue legal? ¿Fue justo? Responde las dos preguntas por separado y explica por qué no son la misma.", max: 100 },
          { t: "field", id: "p2", label: "Una evidencia que sostiene tu respuesta, y qué NO puede demostrar.", max: 50 },
          { t: "field", id: "p3", label: "¿Cómo lo juzgarían un positivista y alguien como Radbruch? Una línea para cada uno.", max: 50 },
          { t: "field", id: "p4", label: "Conéctalo con el juez y ChatGPT: ¿qué se parece y qué es distinto?", max: 60 },
          { t: "lock", id: "L3", label: UI.lock, needs: ["period", "rc2", "p1", "p2", "p3", "p4"] },
        ] : []),
      ] },
    ] };

    const mb = [];
    if (A.period) {
      mb.push({ t: "after", lock: "L3", blocks: [
        { t: "p", html: "Abre tu retroalimentación de Toddle de las dos actividades (lectura y presentación histórica). ¿Qué criterio te costó más puntos? Elígelo: el siguiente ejercicio se construye alrededor de esa habilidad." },
        { t: "choice", id: "crit", label: "El criterio que más me costó:", group: true,
          opts: CRITERIA.map((c) => ({ v: c.id, l: c.label, g: c.group })).concat([{ v: "unsure", l: "No recuerdo / no estoy seguro/a (usaremos Comprensión conceptual)", g: "No estoy seguro/a" }]) },
        ...(crit ? [
          { t: "h", html: crit.label },
          { t: "p", html: crit.mod.task },
          { t: "rank", id: "rank", items: crit.mod.items, key: crit.mod.key, whys: crit.mod.whys, fb: "L4" },
          { t: "field", id: "line", label: "¿Dónde trazas la línea entre tu primera y tu segunda? Cita las palabras que lo deciden.", max: 60 },
          { t: "lock", id: "L4", label: UI.lock, needs: ["rank", "line"] },
          { t: "after", lock: "L4", blocks: [
            { t: "ladder", title: "Lo que dice la rúbrica para «" + crit.label + "»", levels: crit.ladder },
            { t: "field", id: "differ", label: "¿En qué difirió tu orden del de arriba, o por qué coincidió? ¿Qué te dice eso sobre cómo juzgas la calidad?", max: 40 },
            { t: "lock", id: "L5", label: UI.lock, needs: ["differ"] } ] },
        ] : []),
      ] });
    }
    const s4 = { id: "s4", name: "Evalúa", title: "La habilidad que más necesitas", final: "L5", blocks: mb };

    const s5 = { id: "s5", name: "Defiende", title: "Llega primero a las preguntas difíciles", final: "L6", blocks: [
      { t: "after", lock: "L5", blocks: [
        { t: "p", html: "Cuando presentes, te harán preguntas de seguimiento sobre <u>tu propio razonamiento</u>. Lee esto primero." },
        R_DEFEND,
        { t: "field", id: "thesis", label: "Mi tesis sobre mi periodo, en una frase.", max: 30 },
        { t: "field", id: "evid", label: "Mis dos evidencias.", max: 40 },
        { t: "field", id: "conc", label: "Lo que concedo: el punto donde la otra posición tiene razón.", max: 30 },
        { t: "field", id: "q1", label: "Pregunta 1 — la más difícil que me podrían hacer sobre mis respuestas de hoy.", max: 25 },
        { t: "field", id: "q2", label: "Pregunta 2 — sobre algo de lo que no estoy seguro/a.", max: 25 },
        { t: "field", id: "q3", label: "Pregunta 3 — una que pruebe si entiendo el porqué y no solo el qué.", max: 25 },
        { t: "choice", id: "scary", label: "La que más me asusta:", opts: [{ v: "q1", l: "Pregunta 1" }, { v: "q2", l: "Pregunta 2" }, { v: "q3", l: "Pregunta 3" }] },
        { t: "field", id: "answer", label: "Mi mejor respuesta a esa. Usa los movimientos de la Lectura 5: lo que sé y cómo, lo que no sé, qué lo resolvería.", max: 80 },
        { t: "check", id: "tick", label: UI.finish.tick },
        { t: "lock", id: "L6", label: UI.lock, needs: ["thesis", "evid", "conc", "q1", "q2", "q3", "scary", "answer", "tick"] },
      ] },
    ] };

    return [s0, sR, s1, s2, s3, s4, s5];
  }

  window.REC_CONTENT = { UI, steps, CRITERIA, PERIOD_INFO, RULE };
})();
