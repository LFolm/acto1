window.ACT1_SCENES = [
  /* ========================================================================
     ESCENA 1 · VILLA ROMANA DE FUENTE ÁLAMO -> LA ANTESALA DE ANÁS
     ======================================================================== */
  {
    id: "scene_1_fuente_alamo",
    number: 1,
    title: "La antesala de Anás",
    pgPlace: "Villa Romana de Fuente Álamo",
    artworkId: "fuente_alamo",
    heritageNote: {
      title: "Puente Genil ↔ Siglo I: Villa Romana de Fuente Álamo",
      historical: "La Villa Romana de Fuente Álamo (Puente Genil) es un yacimiento real de época imperial romana (ss. I–IV d. C.) con peristilo columnado y mosaicos. Su estética mediterránea ofrece una referencia fiel para imaginar las mansiones acomodadas de la Ciudad Alta de Jerusalén.",
      evangelical: "Solo el Evangelio de Juan (Jn 18,13-24) menciona que Jesús fue llevado primero ante Anás, suegro del sumo sacerdote en ejercicio, antes de pasar a Caifás.",
      creative: "Adaptamos el peristilo y los mosaicos geométricos de Fuente Álamo en clave nocturna de Pascua para situar la entrada de Yonatán."
    },
    intro: {
      speaker: "Narración · Madrugada de Pascua",
      standard: "El aire frío de la madrugada recorre el peristilo de columnas y mosaicos inspirado en [[Fuente Álamo]]. Las lámparas de aceite tiemblan sobre la piedra. Mi maestro me envió a toda prisa: han detenido a Jesús de Nazaret fuera de los muros y lo han traído aquí, a casa de [[Anás]], antes siquiera de convocar al pleno del [[Sanedrín]].",
      support: "Es de madrugada en un patio romano de columnas y mosaicos inspirado en [[Fuente Álamo]]. Han detenido a Jesús de Nazaret y lo han llevado primero a casa de [[Anás]]. Tu misión como escriba es recoger 3 pistas antes de acercarte a la puerta del despacho."
    },
    requiredClues: ["clue_1_anas_dynasty", "clue_1_juan_protocol", "clue_1_eliezer_task"],
    hotspots: [
      {
        id: "hs_1_mosaic",
        icon: "🏛",
        label: "Mosaico y sello",
        x: 22,
        y: 66,
        clueId: "clue_1_anas_dynasty",
        clueTitle: "El poder informal de la dinastía de Anás",
        clueTag: "HISTORIA",
        clueSummary: "Aunque Roma depuso a Anás en el 15 d. C., cinco de sus hijos y su yerno Caifás fueron sumos sacerdotes. Su influencia real superaba los cargos formales.",
        speaker: "Yonatán (observando el atrio)",
        standard: "Sobre el mosaico del peristilo brilla un sello familiar de la casa sacerdotal. Roma depuso a [[Anás]] hace quince años, pero su yerno [[Caifás]] ocupa hoy el cargo y cinco de sus hijos lo han ostentado o lo ostentarán. Quien controla el acceso al Templo controla la paz con Roma.",
        support: "Este sello muestra el poder de la familia de [[Anás]]. Aunque Roma ya le había quitado el título oficial, seguía mandando a través de su yerno [[Caifás]].",
        epistemicNote: "Dato confirmado por el historiador Flavio Josefo (Antigüedades XVIII)."
      },
      {
        id: "hs_1_lamp",
        icon: "🪔",
        label: "Lámpara y tablilla",
        x: 50,
        y: 52,
        clueId: "clue_1_juan_protocol",
        clueTitle: "Un interrogatorio previo sin pleno",
        clueTag: "EVANGELIO",
        clueSummary: "Juan 18,13-24 relata un interrogatorio privado ante Anás sobre sus discípulos y su doctrina, sin mencionar una sesión formal nocturna del Sanedrín.",
        speaker: "Tablilla de guardia (nota de traslado)",
        standard: "La tablilla encerada junto a la lucerna solo registra una orden de custodia privada: «Conducido primero ante [[Anás]] para averiguación sobre sus discípulos y enseñanza». No figura convocatoria oficial de los setenta y un miembros del [[Sanedrín]].",
        support: "La tablilla indica que esto no es un juicio con todo el [[Sanedrín]], sino una primera pregunta privada de [[Anás]] sobre los seguidores y enseñanzas de Jesús (según Juan 18).",
        epistemicNote: "Escena exclusiva del Evangelio de Juan (Jn 18,13-24)."
      },
      {
        id: "hs_1_eliezer",
        icon: "📜",
        label: "Escriba Eliézer",
        x: 78,
        y: 62,
        clueId: "clue_1_eliezer_task",
        clueTitle: "La postura de los escribas moderados",
        clueTag: "NARRATIVA",
        clueSummary: "No todos los escribas ni fariseos actuaban en bloque; personajes como Gamaliel, Nicodemo o José de Arimatea muestran pluralidad interna.",
        speaker: "Eliézer (escriba veterano)",
        standard: "«Escucha bien, Yonatán. Los [[Saduceos]] temen que un tumulto en Pascua desate la furia de las cohortes romanas. Muchos [[Fariseos]] y [[Escribas]] discrepan de las enseñanzas del nazareno, sí, pero tampoco aprueban una condena apresurada entre sombras. Anota qué ocurre realmente tras esa puerta.»",
        support: "«Yonatán, recuerda algo importante: los [[Saduceos]] controlan el Templo y temen una revuelta romana. No todos los [[Fariseos]] ni los [[Escribas]] piensan igual. Toma notas precisas.»",
        epistemicNote: "Personaje ficticio (Eliézer) apoyado en la pluralidad histórica del judaísmo del s. I."
      },
      {
        id: "hs_1_door",
        icon: "⚖️",
        label: "Despacho de Anás",
        x: 50,
        y: 26,
        isPuzzle: true
      }
    ],
    puzzle: {
      id: "puzzle_1_protocol",
      type: "analysis_choice",
      title: "Reto DOK 3 · Análisis de protocolo",
      prompt: "Antes de pasar a la residencia de Caifás, debes redactar la primera nota crítica de tus actas. ¿Cómo explicas históricamente que Jesús comparezca primero ante Anás en una casa privada (Jn 18) mientras otros relatos describen una reunión nocturna del consejo (Mc 14 / Mt 26)?",
      hint: "Pista de apoyo: Piensa en la diferencia entre una vista preliminar informal para preparar cargos y una sesión judicial completa, así como en la distinta intención de cada evangelista.",
      options: [
        {
          id: "opt_a",
          text: "Los cuatro Evangelios son actas judiciales idénticas; por tanto, debe de haber un error de traducción en el nombre de Anás.",
          isCorrect: false,
          feedback: "Revisa tus fuentes. Los Evangelios son relatos teológicos escritos décadas después para distintas comunidades, no actas taquigráficas. Anás existió históricamente (citado por Josefo) y su papel en Juan responde a su peso político real."
        },
        {
          id: "opt_b",
          text: "Pudo existir una audiencia preliminar ante el patriarca de la dinastía sacerdotal (Anás) para sondear cargos antes de acudir al gobernador romano; cada evangelista enfatiza una fase distinta del proceso.",
          isCorrect: true,
          feedback: "Análisis riguroso (DOK 3). Integras la realidad política documentada por Josefo (el poder fáctico de Anás) con la crítica de fuentes evangélicas: Juan subraya el interrogatorio privado, mientras Marcos y Mateo concentran la tensión en la sesión ante Caifás."
        },
        {
          id: "opt_c",
          text: "Anás tenía autoridad romana directa para dictar crucifixiones sin consultar a Caifás ni a Pilato.",
          isCorrect: false,
          feedback: "Incorrecto. Anás había sido depuesto por Roma en el año 15 d. C. y la crucifixión era una pena exclusivamente romana bajo autoridad del prefecto."
        }
      ],
      nextSceneId: "scene_2_castillo_anzur"
    }
  },

  /* ========================================================================
     ESCENA 2 · CASTILLO ANZUR -> LA SESIÓN NOCTURNA EN CASA DE CAIFÁS
     ======================================================================== */
  {
    id: "scene_2_castillo_anzur",
    number: 2,
    title: "Voces en casa de Caifás",
    pgPlace: "Castillo Anzur (adaptación s. I)",
    artworkId: "castillo_anzur",
    heritageNote: {
      title: "Puente Genil ↔ Siglo I: Castillo Anzur",
      historical: "Castillo Anzur es una torre vigía medieval muy representativa del término municipal de Puente Genil, no una construcción del siglo I.",
      evangelical: "Marcos 14,53-64 y Mateo 26,57-66 sitúan una comparecencia nocturna en casa de Caifás con testigos contradictorios sobre el Templo y el cargo de blasfemia. Lucas 22,66 traslada la reunión al amanecer.",
      creative: "Utilizamos la recia silueta pétrea de Castillo Anzur como licencia artística para representar una sala elevada de deliberación, respetando la distinción entre patrimonio medieval y reconstrucción histórica."
    },
    intro: {
      speaker: "Narración · Sala de piedra en lo alto",
      standard: "Subimos hacia la estancia abovedada que toma la silueta pétrea de [[Castillo Anzur]]. Entre pebeteros de bronce y rollos de la [[Torá]], [[Caifás]] escucha a testigos convocados a toda prisa. Las voces se contradicen y el aire huele a urgencia política.",
      support: "Has llegado a una sala alta de piedra inspirada en [[Castillo Anzur]]. Aquí [[Caifás]] escucha a varios testigos contra Jesús. Recoge las 3 pistas sobre las leyes y los testimonios antes de acercarte al estrado."
    },
    requiredClues: ["clue_2_witnesses", "clue_2_mishna_anachronism", "clue_2_temple_politics"],
    hotspots: [
      {
        id: "hs_2_scroll",
        icon: "📜",
        label: "Rollo de la Ley",
        x: 20,
        y: 55,
        clueId: "clue_2_mishna_anachronism",
        clueTitle: "Cuidado con el anacronismo de la Mishná",
        clueTag: "HISTORIA",
        clueSummary: "Las reglas que prohíben juicios capitales de noche proceden del tratado Sanedrín de la Mishná (c. 200 d. C.). No está probado que rigieran un consejo saduceo en el año 30 d. C.",
        speaker: "Yonatán (examinando los rollos)",
        standard: "Muchos repetirán en el futuro que una vista nocturna en víspera de fiesta era «ilegal» según el tratado Sanedrín de la [[Mishná]]. Pero un historiador atento debe comprobar las fechas: la [[Mishná]] se redactó hacia el año 200 d. C., en contexto rabínico, casi dos siglos después de esta noche.",
        support: "Ojo con un error muy común: la ley que prohíbe juicios de noche está escrita en la [[Mishná]], un libro del año 200 d. C. (170 años después). No podemos asegurar que esa norma ya existiera tal cual en el año 30.",
        epistemicNote: "Clave historiográfica esencial para evitar anacronismos en Bachillerato."
      },
      {
        id: "hs_2_witnesses",
        icon: "🗣️",
        label: "Testigos discrepantes",
        x: 78,
        y: 56,
        clueId: "clue_2_witnesses",
        clueTitle: "Contradicción sobre la frase del Templo",
        clueTag: "EVANGELIO",
        clueSummary: "Según Mc 14,56-59, varios testigos acusaron a Jesús de amenazar con destruir el Templo, pero sus declaraciones no concordaban entre sí.",
        speaker: "Dos testigos discutiendo en voz baja",
        standard: "«¡Yo le oí decir que destruiría este santuario hecho por manos humanas!», insiste uno. «No dijo destruir, habló de levantarlo en tres días», replica otro. Según la [[Torá]] (Dt 19,15), sin concordancia de al menos dos testigos, la acusación pierde validez formal.",
        support: "Los dos testigos no se ponen de acuerdo sobre lo que Jesús dijo acerca del Templo (Marcos 14,56-59). La [[Torá]] exigía que al menos dos testigos coincidieran.",
        epistemicNote: "Recogido en Marcos 14,55-59 y Mateo 26,59-61."
      },
      {
        id: "hs_2_council",
        icon: "🪑",
        label: "Hemiciclo sacerdotal",
        x: 50,
        y: 68,
        clueId: "clue_2_temple_politics",
        clueTitle: "Blasfemia y estabilidad del Templo",
        clueTag: "HISTORIA",
        clueSummary: "Para la aristocracia saducea, el incidente de Jesús en el Templo y la expectación mesiánica en Pascua representaban un riesgo grave de intervención militar romana.",
        speaker: "Murmullo en el banco de los ancianos",
        standard: "«Si la multitud lo aclama en plena Pascua, el prefecto romano enviará tropas y arrasará nuestro lugar santo», susurra un miembro de los [[Saduceos]]. Cuando el interrogatorio gira hacia su identidad mesiánica, [[Caifás]] rasga sus vestiduras invocando la [[Blasfemia]].",
        support: "Los [[Saduceos]] temen que la multitud provoque una revuelta en Pascua y Roma destruya el Templo. En los Evangelios de Marcos y Mateo, [[Caifás]] acaba acusando a Jesús de [[Blasfemia]].",
        epistemicNote: "Cruce entre el temor político descrito en Jn 11,48 y la escena sinóptica de Mc 14,61-64."
      },
      {
        id: "hs_2_dais",
        icon: "⚖️",
        label: "Estrado de Caifás",
        x: 50,
        y: 28,
        isPuzzle: true
      }
    ],
    puzzle: {
      id: "puzzle_2_contrast",
      type: "contrast_table",
      title: "Mesa de Contraste DOK 3 · Ley vs. Anacronismo",
      prompt: "Empareja cada fuente o afirmación con su valoración historiográfica más rigurosa para cerrar el expediente de la sala de Caifás:",
      hint: "Pista de apoyo: Recuerda la fecha de la Mishná (c. 200 d. C.), el contraste entre Lucas (amanecer) y Marcos (noche), y el sentido político de proteger el Templo frente a Roma.",
      rows: [
        {
          id: "r1",
          statement: "«La sesión nocturna violó claramente el tratado Sanedrín 4,1 de la Mishná.»",
          correct: "anachronism",
          options: [
            { value: "", label: "-- Selecciona valoración crítica --" },
            { value: "anachronism", label: "Posible anacronismo: proyecta normas rabínicas del s. III sobre el año 30 d. C." },
            { value: "evangelical_diff", label: "Divergencia entre relatos evangélicos sobre el momento de la reunión." },
            { value: "political_fear", label: "Motivación político-religiosa ligada al mantenimiento del orden ante Roma." }
          ]
        },
        {
          id: "r2",
          statement: "«Marcos y Mateo narran una sesión nocturna, mientras Lucas sitúa la comparecencia ante el consejo al amanecer (Lc 22,66).»",
          correct: "evangelical_diff",
          options: [
            { value: "", label: "-- Selecciona valoración crítica --" },
            { value: "anachronism", label: "Posible anacronismo: proyecta normas rabínicas del s. III sobre el año 30 d. C." },
            { value: "evangelical_diff", label: "Divergencia entre relatos evangélicos sobre el momento de la reunión." },
            { value: "political_fear", label: "Motivación político-religiosa ligada al mantenimiento del orden ante Roma." }
          ]
        },
        {
          id: "r3",
          statement: "«La aristocracia sacerdotal teme que un movimiento mesiánico en Pascua provoque una represión militar romana.»",
          correct: "political_fear",
          options: [
            { value: "", label: "-- Selecciona valoración crítica --" },
            { value: "anachronism", label: "Posible anacronismo: proyecta normas rabínicas del s. III sobre el año 30 d. C." },
            { value: "evangelical_diff", label: "Divergencia entre relatos evangélicos sobre el momento de la reunión." },
            { value: "political_fear", label: "Motivación político-religiosa ligada al mantenimiento del orden ante Roma." }
          ]
        }
      ],
      successFeedback: "Excelente contraste documental. Has distinguido con precisión qué pertenece al debate historiográfico (datación de la Mishná), qué corresponde a diferencias internas entre evangelistas y qué explica el cálculo político de la élite sacerdotal.",
      nextSceneId: "scene_3_puente_miragenil"
    }
  },

  /* ========================================================================
     ESCENA 3 · PUENTE DE MIRAGENIL -> EL PATIO DEL BRASERO Y LOS TESTIGOS
     ======================================================================== */
  {
    id: "scene_3_puente_miragenil",
    number: 3,
    title: "El brasero junto a los arcos",
    pgPlace: "Puente de Miragenil (río Genil)",
    artworkId: "puente_miragenil",
    heritageNote: {
      title: "Puente Genil ↔ Siglo I: Puente de Miragenil y La Mananta",
      historical: "El puente de piedra sobre el río Genil es el símbolo que dio nombre a Puente Genil al unir El Pontón de Don Gonzalo y Miragenil.",
      evangelical: "Los cuatro Evangelios (Mc 14,54.66-72; Mt 26,69-75; Lc 22,55-62; Jn 18,15-27) sitúan junto a un brasero exterior la escena nocturna de los criados, los guardias y las negaciones de Pedro antes del canto del gallo.",
      creative: "Reimaginamos los arcos de Miragenil bajo la luna llena pascual como los arcos exteriores sobre el torrente Cedrón. Al fondo, el alba enlaza simbólicamente con la memoria devocional de La Mananta (Jesús Preso y el amanecer del Viernes Santo)."
    },
    intro: {
      speaker: "Narración · Arcos de piedra sobre el agua",
      standard: "Salgo al empedrado exterior donde los arcos de piedra del [[Puente de Miragenil]] se reflejan en el agua oscura bajo la luna pascual. Un brasero crepita junto a la pilastra. Lejos del estrado de los doctores, aquí hablan el miedo, el rumor y la vulnerabilidad.",
      support: "Estás en el patio exterior junto a los arcos de piedra inspirados en el [[Puente de Miragenil]]. Hay un brasero encendido y tres personas conversando en la noche. Habla con ellas para recoger las 3 pistas y evaluar sus testimonios."
    },
    requiredClues: ["clue_3_guard", "clue_3_maid", "clue_3_galilean"],
    hotspots: [
      {
        id: "hs_3_guard",
        icon: "🛡️",
        label: "Guardia del Templo",
        x: 24,
        y: 64,
        clueId: "clue_3_guard",
        clueTitle: "Testimonio 1 · El prisma del orden público",
        clueTag: "NARRATIVA",
        clueSummary: "El guardia interpreta el arresto desde el miedo a un levantamiento en Pascua y repite rumores sin haber presenciado el interrogatorio interno.",
        speaker: "Guardia del Templo (calentándose las manos)",
        standard: "«Dicen que ese predicador de Galilea tiene cientos de seguidores armados escondidos tras los olivos. Yo no estuve dentro del consejo, pero si mañana hay disturbios junto al Templo, los romanos nos pasarán a cuchillo a todos.»",
        support: "«Dicen que sus seguidores están armados en el monte. Yo no entré a la sala, pero si mañana hay una pelea, los romanos nos castigarán a todos.»",
        epistemicNote: "Fíjate bien: mezcla un temor real (represión romana) con un rumor no verificado («dicen...»)."
      },
      {
        id: "hs_3_maid",
        icon: "🔥",
        label: "Criada junto al brasero",
        x: 50,
        y: 66,
        clueId: "clue_3_maid",
        clueTitle: "Testimonio 2 · Acento galileo y sospecha",
        clueTag: "EVANGELIO",
        clueSummary: "En los cuatro Evangelios, una sirvienta junto al fuego reconoce el origen galileo de Pedro (Mt 26,73: «tu manera de hablar te delata»).",
        speaker: "Criada del patio",
        standard: "«Escuché hablar a ese forastero que se esconde junto al arco: su acento del norte lo delata al instante. Es galileo, igual que el detenido. Seguro que entró con él por los arcos del puente.»",
        support: "«Ese hombre escondido junto al arco tiene acento de Galilea, igual que el prisionero. Seguro que venía con él.» (Evangelio de Mateo 26,73).",
        epistemicNote: "Hecho observable (acento regional) seguido de una inferencia que dispara la sospecha."
      },
      {
        id: "hs_3_galilean",
        icon: "🌒",
        label: "Forastero en la sombra",
        x: 78,
        y: 58,
        clueId: "clue_3_galilean",
        clueTitle: "Testimonio 3 · Vulnerabilidad y negación",
        clueTag: "EVANGELIO",
        clueSummary: "El miedo a ser arrestado lleva al discípulo (Pedro) a negar cualquier vínculo con Jesús antes del amanecer; un detalle que los historiadores valoran por el «criterio de dificultad».",
        speaker: "Forastero galileo (voz quebrada)",
        standard: "«¡No sé de qué me hablas, muchacho! ¡No conozco a ese hombre!» —Se vuelve hacia la corriente oscura del río mientras a lo lejos rompe el primer canto del gallo. Más allá del puente, una tradición secular como [[La Mananta]] recordará siglos después esta noche de vigilia y traslado hacia el pretorio.",
        support: "«¡No conozco a ese hombre!», responde asustado antes de alejarse hacia el río. A lo lejos canta el gallo. Siglos después, tradiciones como [[La Mananta]] evocarán esta noche del prendimiento.",
        epistemicNote: "Dato evangélico presente en los cuatro relatos; el criterio de dificultad refuerza su antigüedad."
      },
      {
        id: "hs_3_arch",
        icon: "⚖️",
        label: "Cerrar Actas del Acto I",
        x: 50,
        y: 30,
        isPuzzle: true
      }
    ],
    puzzle: {
      id: "puzzle_3_bias",
      type: "contrast_table",
      title: "Evaluación de Sesgo Testimonial · Cierre del Acto I",
      prompt: "Antes de marchar hacia el Pretorio de Pilato (Acto II), clasifica las declaraciones recogidas junto al brasero según su valor probatorio como fuente:",
      hint: "Pista de apoyo: Distingue entre lo que alguien oyó de oídas («dicen...»), un dato directamente observable (el acento) y una reacción condicionada por el miedo personal.",
      rows: [
        {
          id: "b1",
          statement: "Guardia: «Dicen que tiene cientos de seguidores armados tras los olivos.»",
          correct: "rumor",
          options: [
            { value: "", label: "-- Clasifica el tipo de afirmación --" },
            { value: "rumor", label: "Rumor no verificado alimentado por el temor a disturbios." },
            { value: "observable", label: "Indicio directamente observable (rasgo lingüístico) usado para inferir pertenencia." },
            { value: "fear_denial", label: "Declaración condicionada por el miedo a la represión (criterio de dificultad en los textos)." }
          ]
        },
        {
          id: "b2",
          statement: "Criada: «Su acento del norte lo delata como galileo.»",
          correct: "observable",
          options: [
            { value: "", label: "-- Clasifica el tipo de afirmación --" },
            { value: "rumor", label: "Rumor no verificado alimentado por el temor a disturbios." },
            { value: "observable", label: "Indicio directamente observable (rasgo lingüístico) usado para inferir pertenencia." },
            { value: "fear_denial", label: "Declaración condicionada por el miedo a la represión (criterio de dificultad en los textos)." }
          ]
        },
        {
          id: "b3",
          statement: "Forastero galileo: «¡No conozco a ese hombre!»",
          correct: "fear_denial",
          options: [
            { value: "", label: "-- Clasifica el tipo de afirmación --" },
            { value: "rumor", label: "Rumor no verificado alimentado por el temor a disturbios." },
            { value: "observable", label: "Indicio directamente observable (rasgo lingüístico) usado para inferir pertenencia." },
            { value: "fear_denial", label: "Declaración condicionada por el miedo a la represión (criterio de dificultad en los textos)." }
          ]
        }
      ],
      successFeedback: "Actas del Acto I completadas con rigor crítico. Has aprendido a separar hechos, rumores y emociones humanas en los testimonios. Con el alba, el proceso se traslada ahora ante la autoridad romana de Poncio Pilato.",
      nextSceneId: "FINISH_ACT_1"
    }
  }
];
