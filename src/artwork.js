window.SCENE_ARTWORK = {
  /* Fondo de portada: arcos de piedra y luna sobre el río */
  title_cover: `
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyTitle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1020"/>
          <stop offset="65%" stop-color="#1d2740"/>
          <stop offset="100%" stop-color="#2c2420"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#skyTitle)"/>
      <circle cx="620" cy="110" r="46" fill="#f5e3b3" opacity="0.88"/>
      <path d="M0 320 Q180 260 360 310 T800 295 L800 500 L0 500 Z" fill="#141824"/>
      <path d="M40 380 L40 270 L760 270 L760 380 Z" fill="#23222b"/>
      <circle cx="170" cy="380" r="68" fill="#101522"/>
      <circle cx="340" cy="380" r="68" fill="#101522"/>
      <circle cx="510" cy="380" r="68" fill="#101522"/>
      <circle cx="680" cy="380" r="68" fill="#101522"/>
    </svg>
  `,

  /* ESCENA 1: VILLA ROMANA DE FUENTE ÁLAMO (Peristilo, mosaico geométrico y lucernas) */
  fuente_alamo: `
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="faSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a0f1f"/>
          <stop offset="100%" stop-color="#1f2842"/>
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffcf6b" stop-opacity="0.8"/>
          <stop offset="55%" stop-color="#d97b29" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#d97b29" stop-opacity="0"/>
        </radialGradient>
        <pattern id="mosaicPattern" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#2c2621"/>
          <polygon points="20,4 36,20 20,36 4,20" fill="none" stroke="#8a6c44" stroke-width="1.5" opacity="0.65"/>
          <circle cx="20" cy="20" r="4" fill="#a84e3b" opacity="0.55"/>
        </pattern>
      </defs>

      <!-- Cielo nocturno sobre el peristilo abierto -->
      <rect width="800" height="500" fill="url(#faSky)"/>
      <circle cx="655" cy="72" r="28" fill="#f7e6bb" opacity="0.92"/>
      <g fill="#ffffff" opacity="0.65">
        <circle cx="140" cy="48" r="1.5"/><circle cx="240" cy="34" r="1.2"/>
        <circle cx="385" cy="58" r="1.6"/><circle cx="520" cy="40" r="1.3"/>
      </g>

      <!-- Muro de fondo con puerta del despacho de Anás -->
      <rect x="60" y="95" width="680" height="225" fill="#2b2623"/>
      <rect x="60" y="95" width="680" height="18" fill="#463b31"/>
      <!-- Friso geométrico romano -->
      <rect x="60" y="113" width="680" height="8" fill="#9c7946" opacity="0.5"/>

      <!-- Puerta noble central (Despacho de Anás) -->
      <path d="M342 320 L342 162 Q400 112 458 162 L458 320 Z" fill="#171312" stroke="#9e7f52" stroke-width="4"/>
      <rect x="360" y="176" width="80" height="144" fill="#261c15"/>
      <line x1="400" y1="176" x2="400" y2="320" stroke="#0f0b09" stroke-width="3"/>
      <circle cx="388" cy="248" r="4" fill="#d9ad54"/>
      <circle cx="412" cy="248" r="4" fill="#d9ad54"/>

      <!-- Columnas del peristilo inspiradas en Fuente Álamo -->
      <g fill="#4f463d" stroke="#221d18" stroke-width="1.5">
        <rect x="92" y="112" width="32" height="222"/>
        <rect x="82" y="106" width="52" height="14" fill="#6b5e4f"/>
        <rect x="84" y="328" width="48" height="12" fill="#6b5e4f"/>

        <rect x="225" y="112" width="30" height="222"/>
        <rect x="216" y="106" width="48" height="14" fill="#6b5e4f"/>
        <rect x="218" y="328" width="44" height="12" fill="#6b5e4f"/>

        <rect x="545" y="112" width="30" height="222"/>
        <rect x="536" y="106" width="48" height="14" fill="#6b5e4f"/>
        <rect x="538" y="328" width="44" height="12" fill="#6b5e4f"/>

        <rect x="676" y="112" width="32" height="222"/>
        <rect x="666" y="106" width="52" height="14" fill="#6b5e4f"/>
        <rect x="668" y="328" width="48" height="12" fill="#6b5e4f"/>
      </g>

      <!-- Pavimento de mosaico en perspectiva (homenaje a Fuente Álamo) -->
      <polygon points="0,335 800,335 800,500 0,500" fill="url(#mosaicPattern)"/>
      <polygon points="210,365 590,365 650,470 150,470" fill="none" stroke="#c89e52" stroke-width="3" opacity="0.7"/>
      <!-- Estanque / impluvium central con reflejo -->
      <polygon points="315,392 485,392 505,442 295,442" fill="#132238" stroke="#806c54" stroke-width="4"/>
      <ellipse cx="400" cy="416" rx="52" ry="8" fill="#5e7fa8" opacity="0.28"/>

      <!-- Pedestal con lucerna encendida -->
      <rect x="386" y="255" width="28" height="72" fill="#54483d"/>
      <ellipse cx="400" cy="255" rx="18" ry="6" fill="#736352"/>
      <circle cx="400" cy="242" r="78" fill="url(#lampGlow)"/>
      <path class="svg-flame" d="M400 226 Q408 240 400 250 Q392 240 400 226 Z" fill="#ffd970"/>

      <!-- Silueta discreta de Eliézer a la derecha -->
      <g opacity="0.9">
        <path d="M598 370 Q624 275 652 370 L662 435 L588 435 Z" fill="#232a3d" stroke="#7d6c53" stroke-width="1.5"/>
        <circle cx="624" cy="264" r="18" fill="#3a332e"/>
        <path d="M604 260 Q624 236 645 260 L640 285 L608 285 Z" fill="#2d3448"/>
      </g>

      <!-- Cartela arquitectónica sutil -->
      <rect x="16" y="16" width="252" height="28" rx="14" fill="#10131c" opacity="0.72"/>
      <text x="30" y="34" fill="#e0b354" font-family="Georgia, serif" font-size="12" font-weight="bold">
        FUENTE ÁLAMO · PERISTILO (S. I)
      </text>
    </svg>
  `,

  /* ESCENA 2: CASTILLO ANZUR (Torreón pétreo y hemiciclo del Consejo) */
  castillo_anzur: `
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="caWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#191b24"/>
          <stop offset="100%" stop-color="#2c2824"/>
        </linearGradient>
        <radialGradient id="brazierGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff9d42" stop-opacity="0.75"/>
          <stop offset="60%" stop-color="#b84a1c" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#b84a1c" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Interior abovedado en piedra caliza -->
      <rect width="800" height="500" fill="url(#caWall)"/>

      <!-- Sillares de piedra (evocación de Castillo Anzur) -->
      <g stroke="#3d3832" stroke-width="1.5" opacity="0.45" fill="none">
        <line x1="0" y1="80" x2="800" y2="80"/><line x1="0" y1="140" x2="800" y2="140"/>
        <line x1="0" y1="200" x2="800" y2="200"/><line x1="0" y1="260" x2="800" y2="260"/>
        <line x1="120" y1="80" x2="120" y2="140"/><line x1="280" y1="140" x2="280" y2="200"/>
        <line x1="520" y1="140" x2="520" y2="200"/><line x1="680" y1="80" x2="680" y2="140"/>
      </g>

      <!-- Gran arco de medio punto central y silueta del torreón al exterior -->
      <path d="M230 330 L230 140 Q400 20 570 140 L570 330 Z" fill="#111626" stroke="#695c4b" stroke-width="6"/>
      <!-- Ventana con cielo nocturno y silueta de la torre de Castillo Anzur en la colina -->
      <circle cx="482" cy="112" r="22" fill="#f4e0b1" opacity="0.88"/>
      <path d="M234 255 Q335 210 420 225 T566 245 L566 326 L234 326 Z" fill="#181c28"/>
      <rect x="366" y="138" width="68" height="96" fill="#2a2829" stroke="#574e44" stroke-width="2"/>
      <!-- Almenas sutiles reinterpretadas como torreón antiguo -->
      <rect x="366" y="128" width="14" height="12" fill="#2a2829"/>
      <rect x="393" y="128" width="14" height="12" fill="#2a2829"/>
      <rect x="420" y="128" width="14" height="12" fill="#2a2829"/>

      <!-- Estrado central elevado (Caifás) -->
      <rect x="280" y="292" width="240" height="44" fill="#3f362c" stroke="#856e4d" stroke-width="2"/>
      <rect x="315" y="255" width="170" height="38" fill="#4f4336" stroke="#9e8258" stroke-width="2"/>
      <!-- Silueta de Caifás en el estrado -->
      <path d="M372 255 Q400 198 428 255 Z" fill="#2b212a" stroke="#c89e52" stroke-width="1.5"/>
      <circle cx="400" cy="202" r="14" fill="#3a302b"/>
      <rect x="387" y="182" width="26" height="13" rx="6" fill="#d9cfba"/>

      <!-- Suelo y hemiciclo semicircular de piedra -->
      <polygon points="0,335 800,335 800,500 0,500" fill="#201d1b"/>
      <path d="M90 360 Q400 475 710 360 L675 335 Q400 425 125 335 Z" fill="#3c342b" stroke="#6e5e4b" stroke-width="2"/>

      <!-- Atril con rollo de la Torá a la izquierda -->
      <rect x="135" y="278" width="54" height="72" fill="#473828" stroke="#7d6444" stroke-width="2"/>
      <rect x="130" y="266" width="64" height="16" rx="5" fill="#e0cda6"/>
      <circle cx="132" cy="274" r="6" fill="#9c743c"/>
      <circle cx="192" cy="274" r="6" fill="#9c743c"/>

      <!-- Pebeteros de bronce ardiendo -->
      <g>
        <circle cx="245" cy="262" r="76" fill="url(#brazierGlow)"/>
        <path d="M230 278 L260 278 L254 328 L236 328 Z" fill="#4a3c2d"/>
        <path class="svg-flame" d="M245 244 Q256 262 245 276 Q234 262 245 244 Z" fill="#ffbe55"/>

        <circle cx="555" cy="262" r="76" fill="url(#brazierGlow)"/>
        <path d="M540 278 L570 278 L564 328 L546 328 Z" fill="#4a3c2d"/>
        <path class="svg-flame" d="M555 244 Q566 262 555 276 Q544 262 555 244 Z" fill="#ffbe55"/>
      </g>

      <!-- Testigos discutiendo a la derecha -->
      <g opacity="0.88">
        <path d="M600 375 Q622 292 645 375 Z" fill="#2d2b38"/>
        <circle cx="622" cy="282" r="14" fill="#40362f"/>
        <path d="M650 385 Q674 300 698 385 Z" fill="#352a28"/>
        <circle cx="674" cy="288" r="14" fill="#453931"/>
      </g>

      <rect x="16" y="16" width="275" height="28" rx="14" fill="#10131c" opacity="0.72"/>
      <text x="30" y="34" fill="#e0b354" font-family="Georgia, serif" font-size="12" font-weight="bold">
        CASTILLO ANZUR · SALA DEL CONSEJO
      </text>
    </svg>
  `,

  /* ESCENA 3: PUENTE DE MIRAGENIL (Arcos de piedra sobre el Genil, luna llena y brasero) */
  puente_miragenil: `
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pmSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#090d1b"/>
          <stop offset="60%" stop-color="#19253f"/>
          <stop offset="100%" stop-color="#2d3242"/>
        </linearGradient>
        <linearGradient id="riverWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#111d30"/>
          <stop offset="100%" stop-color="#09101c"/>
        </linearGradient>
        <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffaa42" stop-opacity="0.88"/>
          <stop offset="55%" stop-color="#cf541b" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#cf541b" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Cielo de madrugada con primeros destellos del alba -->
      <rect width="800" height="500" fill="url(#pmSky)"/>
      <circle cx="635" cy="92" r="38" fill="#faebbf" opacity="0.94"/>
      <circle cx="635" cy="92" r="64" fill="#faebbf" opacity="0.12"/>
      <g fill="#ffffff" opacity="0.65">
        <circle cx="95" cy="60" r="1.4"/><circle cx="215" cy="42" r="1.5"/>
        <circle cx="340" cy="70" r="1.2"/><circle cx="485" cy="48" r="1.6"/>
      </g>

      <!-- Colinas de fondo -->
      <path d="M0 245 Q180 185 370 225 T800 205 L800 320 L0 320 Z" fill="#161b29"/>

      <!-- Río Genil / Torrente nocturno con reflejo lunar -->
      <rect x="0" y="275" width="800" height="125" fill="url(#riverWater)"/>
      <g fill="#f5dfaa" opacity="0.34">
        <rect x="605" y="294" width="60" height="4" rx="2"/>
        <rect x="595" y="308" width="78" height="4" rx="2"/>
        <rect x="612" y="324" width="46" height="3" rx="2"/>
        <rect x="600" y="340" width="66" height="3" rx="2"/>
      </g>

      <!-- Puente de Miragenil: calzada de piedra y arcos monumentales -->
      <rect x="0" y="218" width="800" height="22" fill="#4e463d" stroke="#29241f" stroke-width="2"/>
      <rect x="0" y="240" width="800" height="82" fill="#3a332c"/>
      <!-- Ojos (arcos) del puente -->
      <path d="M55 322 L55 292 Q125 236 195 292 L195 322 Z" fill="#101b2e"/>
      <path d="M235 322 L235 292 Q305 236 375 292 L375 322 Z" fill="#101b2e"/>
      <path d="M415 322 L415 292 Q485 236 555 292 L555 322 Z" fill="#101b2e"/>
      <path d="M595 322 L595 292 Q665 236 735 292 L735 322 Z" fill="#101b2e"/>
      <!-- Pilastras tajamares -->
      <polygon points="195,255 235,255 225,332 205,332" fill="#4c4339"/>
      <polygon points="375,255 415,255 405,332 385,332" fill="#4c4339"/>
      <polygon points="555,255 595,255 585,332 565,332" fill="#4c4339"/>

      <!-- Patio empedrado en primer plano -->
      <polygon points="0,355 800,355 800,500 0,500" fill="#23201e"/>
      <path d="M0 355 L800 355" stroke="#665848" stroke-width="4"/>

      <!-- Brasero de hierro encendido en el centro del patio -->
      <circle cx="400" cy="378" r="120" fill="url(#fireGlow)"/>
      <path d="M368 386 L432 386 L422 418 L378 418 Z" fill="#2a2422" stroke="#6e5a47" stroke-width="2"/>
      <line x1="378" y1="418" x2="368" y2="452" stroke="#181412" stroke-width="5"/>
      <line x1="422" y1="418" x2="432" y2="452" stroke="#181412" stroke-width="5"/>
      <path class="svg-flame" d="M400 338 Q422 365 412 386 L388 386 Q378 365 400 338 Z" fill="#ff9436"/>
      <path class="svg-flame" d="M400 352 Q411 368 405 385 L395 385 Q389 368 400 352 Z" fill="#ffe17d"/>

      <!-- Silueta Guardia (izquierda) -->
      <g>
        <path d="M168 430 Q192 316 218 430 Z" fill="#262c38" stroke="#6d5d4b" stroke-width="1.5"/>
        <circle cx="192" cy="304" r="16" fill="#3a312c"/>
        <line x1="224" y1="264" x2="224" y2="438" stroke="#998b74" stroke-width="3"/>
      </g>

      <!-- Silueta Forastero galileo en la sombra (derecha) -->
      <g opacity="0.9">
        <path d="M604 422 Q630 315 656 422 Z" fill="#1d222e"/>
        <circle cx="630" cy="304" r="16" fill="#332c28"/>
      </g>

      <rect x="16" y="16" width="290" height="28" rx="14" fill="#10131c" opacity="0.72"/>
      <text x="30" y="34" fill="#e0b354" font-family="Georgia, serif" font-size="12" font-weight="bold">
        PUENTE DE MIRAGENIL · EL BRASERO
      </text>
    </svg>
  `
};
