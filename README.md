# El Sello y el Rostrillo: Actas de Jerusalén (Boceto Jugable — Acto I)

Aventura gráfica educativa *mobile-first* diseñada para alumnado de **2.º de Bachillerato (17–18 años)** en las materias de Historia, Filosofía, Religión o Cultura Clásica.

Esta primera maqueta jugable desarrolla íntegramente el **Acto I (3 escenas)** trasladando visualmente la noche del prendimiento y el proceso preliminar en Jerusalén (año 30 d. C.) a **tres enclaves emblemáticos de Puente Genil (Córdoba)** reinterpretados con estética arquitectónica del siglo I:

| Escena del Acto I | Enclave de Puente Genil | Adaptación narrativa (siglo I) | Foco DOK 3 (Bloom: Analizar y Evaluar) |
| :--- | :--- | :--- | :--- |
| **1. La antesala de Anás** | **Villa Romana de Fuente Álamo** | Peristilo señorial y mosaicos nocturnos en la Ciudad Alta | Protocolo procesal: interrogatorio privado (Jn 18) vs. sesión plenaria (Mc/Mt) |
| **2. La sesión en casa de Caifás** | **Castillo Anzur** | Torreón de piedra caliza y hemiciclo del Consejo en lo alto de la colina | Mesa de Contraste «Ley vs. Anacronismo» (fuentes del s. I vs. *Mishná*, c. 200 d. C.) |
| **3. El brasero junto a los arcos** | **Puente de Miragenil (río Genil)** | Arcos de piedra sobre el torrente nocturno y patio del brasero | Evaluación de sesgo testimonial: hechos observables, rumores y miedo social |

---

## Cómo subirlo a GitHub y publicarlo en 2 minutos (GitHub Pages)

Este proyecto está programado en **HTML5, CSS3 y JavaScript puro (sin dependencias ni compilación)**. Funciona tanto abriendo `index.html` directamente en tu dispositivo como publicado online en GitHub Pages.

1. Crea un repositorio nuevo y público en GitHub (por ejemplo, `el-sello-y-el-rostrillo`).
2. Sube todos los archivos y carpetas de este paquete manteniendo exactamente la estructura (`index.html` en la raíz).
3. Entra en **Settings → Pages** dentro de tu repositorio.
4. En **Build and deployment → Source**, elige **Deploy from a branch**, selecciona la rama `main` y la carpeta `/ (root)`, y pulsa **Save**.
5. En menos de un minuto, tu juego estará disponible en:
   `https://TU_USUARIO.github.io/el-sello-y-el-rostrillo/`

---

## Características pedagógicas y técnicas

- **Diseño Mobile-First:** Interfaz pensada para pantalla táctil (móviles y tabletas) con zonas interactivas ampliadas (≥44 px), navegación inferior cómoda con el pulgar y diseño adaptable a escritorio.
- **Diferenciación integrada (3 modos en vivo):**
  - **Apoyo:** Textos simplificados, etiquetas epistémicas pre-clasificadas (`HISTORIA`, `EVANGELIO`, `TRADICIÓN`), pistas guiadas en puzles y narración por voz (Web Speech API).
  - **Estándar:** Nivel de lectura de Bachillerato (aprox. Lexile 1000–1200).
  - **Desafío:** Sin pistas automáticas, acceso a fuentes primarias en el Cuaderno (*Flavio Josefo*, *Filón de Alejandría*, *Mishná Sanedrín 4,1*, sinopsis de *Mc 14* y *Jn 18*) y pregunta final de síntesis historiográfica.
- **Rigor epistémico transparente:** Cada escena incluye una ficha *«Puente Genil ↔ Siglo I»* que distingue claramente entre **hecho histórico**, **relato evangélico**, **licencia narrativa** y **patrimonio local**.
- **Informe descargable para el aula:** Al completar el Acto I, el alumnado puede descargar o copiar su **Acta del Escriba (.txt)** con las pistas recogidas, resultados de análisis y reflexión final para entregarla en Classroom o Moodle.

---

## Estructura del repositorio

```text
├── index.html                  # Estructura accesible (ARIA) y contenedores principales
├── manifest.webmanifest        # Metadatos para instalar como app web en móvil
├── .nojekyll                   # Evita procesamiento Jekyll en GitHub Pages
├── styles/
│   ├── main.css                # Layout mobile-first, paleta y accesibilidad
│   └── components.css          # Estilos de hotspots, puzles, cuaderno y modales
├── data/
│   ├── act1_scenes.js          # Guion, diálogos, hotspots y puzles de las 3 escenas
│   ├── glossary.js             # Glosario interactivo (historia, Biblia y Puente Genil)
│   └── sources_challenge.js    # Extractos de fuentes primarias para el Modo Desafío
└── src/
    ├── artwork.js              # Ilustraciones SVG vectoriales de Puente Genil en clave siglo I
    ├── state.js                # Gestión de estado y guardado automático (localStorage)
    ├── ui.js                   # Paneles de Cuaderno, Glosario, Fuentes, Ficha Local y Voz
    ├── puzzleEngine.js         # Lógica interactiva de los 3 retos DOK 3
    └── main.js                 # Motor narrativo principal e informe final descargable
```

---

## Cómo editar textos o añadir escenas

No es necesario saber programar para modificar diálogos, términos del glosario o preguntas:
- Edita `data/act1_scenes.js` para ajustar diálogos, textos del *Modo Apoyo* o retroalimentaciones.
- Edita `data/glossary.js` para añadir nuevas palabras clave (cualquier término escrito entre corchetes como `[[Sanedrín]]` en los diálogos se convierte automáticamente en enlace interactivo al glosario).
