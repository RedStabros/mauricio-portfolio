// Central profile content and bilingual UI strings.
// Edit this file to update projects, roles, stack groups, or copy in both languages.

export type Locale = 'es' | 'en';

export const FOUR_ALL_URL = (
  import.meta.env.PUBLIC_4ALL_URL || 'https://apps4all.mauriciosg.com'
).replace(/\/+$/, '');

export interface LocalizedText {
  es: string;
  en: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail';
}

export interface StackCategory {
  id: string;
  label: LocalizedText;
  items: string[];
}

export interface FeaturedProjectLink {
  label: LocalizedText;
  href: string | LocalizedText;
}

export interface FeaturedAppGroup {
  category: LocalizedText;
  accentDot: string;
  apps: Array<{
    name: string;
    slug: string;
    icon: string;
    description: LocalizedText;
  }>;
}

export interface FeaturedProject {
  id: string;
  name: string;
  role: LocalizedText;
  period: LocalizedText;
  status: 'production' | 'enterprise';
  nonProfit?: boolean;
  badges?: LocalizedText[];
  metrics?: Array<{
    value: string;
    label: LocalizedText;
  }>;
  summary: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  appCatalog?: {
    triggerLabel: LocalizedText;
    groups: FeaturedAppGroup[];
  };
  stack: string[];
  links: FeaturedProjectLink[];
}

export interface ExperienceItem {
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: LocalizedText;
  period: string;
}

export interface LanguageItem {
  name: LocalizedText;
  level: LocalizedText;
  detail?: LocalizedText;
}

export const PROFILE = {
  name: 'Mauricio Saldarriaga Garcia',
  shortName: 'Mauricio Saldarriaga',
  role: {
    es: 'Full-Stack & Mobile Engineer',
    en: 'Full-Stack & Mobile Engineer',
  },
  availability: {
    es: 'Disponible para roles remotos · Inglés EF SET C2 (R&L) / B1-B2 Speaking',
    en: 'Open to remote roles · English EF SET C2 (R&L) / B1-B2 Speaking',
  },
  location: 'Bogotá, Colombia',
  cvPath: '/cv.pdf',
  bio: {
    es: 'Ingeniero de Software orientado a producto con casi 4 años construyendo apps móviles multiplataforma y ecosistemas web escalables. Domino el ciclo completo (SDLC): desde arquitectura de datos y seguridad RLS hasta interfaces de alta precisión en React Native, Vue.js y TypeScript.',
    en: 'Product-minded Software Engineer with nearly 4 years building cross-platform mobile apps and scalable web ecosystems. I drive the full SDLC—from database architecture and RLS security to precision interfaces in React Native, Vue.js, and TypeScript.',
  },
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/RedStabros',
      handle: '@RedStabros',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/maurosaldagarcia',
      handle: 'in/maurosaldagarcia',
      icon: 'linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:contact@mauriciosg.com',
      handle: 'contact@mauriciosg.com',
      icon: 'mail',
    },
  ] satisfies SocialLink[],

  stack: [
    {
      id: 'mobile',
      label: { es: 'Mobile', en: 'Mobile' },
      items: ['React Native', 'Expo', 'NativeWind', 'TypeScript', 'C++ (Google Oboe)', 'Android Auto', 'Google Play'],
    },
    {
      id: 'frontend',
      label: { es: 'Frontend', en: 'Frontend' },
      items: ['Vue.js', 'React.js', 'Astro', 'Tailwind CSS', 'react-i18next', 'Figma'],
    },
    {
      id: 'backend',
      label: { es: 'Backend & DB', en: 'Backend & DB' },
      items: ['Node.js', 'Express', 'PostgreSQL', 'Supabase (RLS)', 'Prisma ORM', 'REST / GraphQL', 'JWT Auth'],
    },
    {
      id: 'tools-ai',
      label: { es: 'Herramientas / IA', en: 'Tools / AI' },
      items: ['Turborepo', 'pnpm', 'Cloudflare Pages', 'Gradle / RSA-4096', 'Claude Code', 'Google Gemini', 'Git'],
    },
  ] satisfies StackCategory[],

  featuredProjects: [
    {
      id: 'apps-4all',
      name: 'Para Todos (4All)',
      role: {
        es: 'Creador & Arquitecto Mobile / Sistemas (22 Apps Android)',
        en: 'Creator & Lead Mobile / Systems Architect (22 Android Apps)',
      },
      period: {
        es: 'En Producción (22 Apps)',
        en: 'In Production (22 Apps)',
      },
      status: 'production',
      nonProfit: true,
      badges: [
        { es: '100% Offline', en: '100% Offline' },
        { es: '0 Trackers / 0 Ads', en: '0 Trackers / 0 Ads' },
        { es: 'C++ Oboe, OpenGL ES 2.0 & 15 Widgets', en: 'C++ Oboe, OpenGL ES 2.0 & 15 Widgets' },
        { es: 'Gratis · PolyForm No Comercial', en: 'Free · PolyForm Noncommercial' },
      ],
      metrics: [
        { value: '22', label: { es: 'apps Android firmadas', en: 'signed Android apps' } },
        { value: '15', label: { es: 'widgets nativos Kotlin', en: 'native Kotlin widgets' } },
        { value: '26', label: { es: 'idiomas', en: 'languages' } },
        { value: '0', label: { es: 'permisos de red', en: 'network permissions' } },
      ],
      summary: {
        es: 'Ecosistema de 22 aplicaciones Android de utilidad diaria diseñadas con arquitectura Local-First y Privacy-by-Design: sin cuentas, sin anuncios, sin telemetría y con el permiso de internet bloqueado a nivel de manifiesto. Incluye motor audiófilo C++ Oboe, editor fotográfico GPU OpenGL ES 2.0, editor/compresor de video por hardware AndroidX Media3, 15 widgets nativos en Kotlin en 10 apps, cifrado local AES-256-GCM + PBKDF2, localización en 26 idiomas y distribución zero-backend.',
        en: 'An ecosystem of 22 everyday Android utility apps engineered with a strict Local-First and Privacy-by-Design architecture: zero accounts, zero ads, zero telemetry, and network permissions blocked at the manifest level. Includes a C++ Oboe audio engine, an OpenGL ES 2.0 GPU photo editor, an AndroidX Media3 hardware video editor & compressor, 15 native Kotlin widgets across 10 apps, local AES-256-GCM + PBKDF2 encryption, 26-language localization, and zero-backend delivery.',
      },
      highlights: {
        es: [
          'Ingeniería nativa en C++, Kotlin y OpenGL ES 2.0: motor audiófilo en C++ (Google Oboe) con visualizador 60–120 FPS, EQ paramétrico de 5 bandas y Android Auto; motor gráfico GPU GLSL single-pass (Estudio 4All) con 92 filtros Split-Tone y Modo Belleza bilateral YCbCr en 13 taps; y 15 widgets nativos Android en Kotlin en 10 apps (0 KB de dependencias externas).',
          'Privacidad y criptografía local verificable: cifrado AES-256-GCM + PBKDF2-HMAC-SHA256 (120.000 iteraciones) respaldado por Android KeyStore, biometría y FLAG_SECURE en apps de salud/bóveda, escáner QR offline ZXing, compresión ZIP AES-256, edición y unión vectorial de PDFs (pdf-lib + PdfRenderer) y limpieza EXIF/GPS.',
          'Monorepo Turborepo + pnpm (@apps4all/ui-components, @apps4all/i18n) y pipeline automatizado en PowerShell + Gradle para compilar los 20 APKs ARM ligeros con keystores RSA-4096 independientes, verificación aapt2/apksigner, Obtainium y hashes SHA-256 en versions.json (licencia PolyForm Noncommercial 1.0.0).',
        ],
        en: [
          'Native C++, Kotlin & OpenGL ES 2.0 engineering: audiophile C++ engine (Google Oboe) with 60–120 FPS visualizer, 5-band parametric EQ, and Android Auto; single-pass GLSL GPU photo engine (Photo Studio 4All) with 92 split-tone filters and 13-tap YCbCr bilateral beauty mode; plus 15 native Kotlin Android widgets across 10 apps (0 KB extra dependencies).',
          'Verifiable local-first cryptography & privacy: AES-256-GCM + PBKDF2-HMAC-SHA256 (120,000 iterations) backed by Android KeyStore, biometrics, and FLAG_SECURE on health/vault apps, offline ZXing QR decoding, native AES-256 ZIP archiving, vector PDF tooling & merging (pdf-lib + PdfRenderer), and EXIF/GPS scrubbing.',
          'Turborepo + pnpm monorepo (@apps4all/ui-components, @apps4all/i18n) with an automated PowerShell + Gradle release pipeline building 20 ARM-only signed APKs using isolated RSA-4096 keystores, aapt2/apksigner verification, Obtainium support, and SHA-256 manifests in versions.json (PolyForm Noncommercial 1.0.0).',
        ],
      },
      appCatalog: {
        triggerLabel: {
          es: 'Explorar las 22 aplicaciones del ecosistema (Productividad · Utilidades · Tiempo y Matemáticas)',
          en: 'Browse all 22 apps in the ecosystem (Productivity · Utilities · Time & Math)',
        },
        groups: [
          {
            category: { es: 'Productividad', en: 'Productivity' },
            accentDot: '#3B82F6',
            apps: [
              {
                name: 'Apuntes 4All',
                slug: 'apuntes-4all',
                icon: '/icons/4all/apuntes-4all.webp',
                description: {
                  es: 'Notas rápidas con vista Markdown, fotos locales, checklists y bóveda privada cifrada con biometría.',
                  en: 'Quick notes with Markdown preview, local photos, checklists, and a biometric-encrypted private vault.',
                },
              },
              {
                name: 'Seguridad 4All',
                slug: 'seguridad-4all',
                icon: '/icons/4all/seguridad-4all.webp',
                description: {
                  es: 'Generador de contraseñas y passphrases (128 palabras), medidor de entropía, auto-limpieza del portapapeles (30s) y bóveda biométrica.',
                  en: 'Password and 128-word passphrase generator, entropy meter, 30s clipboard auto-clear, and biometric encrypted vault.',
                },
              },
              {
                name: 'PDF 4All',
                slug: 'pdf-4all',
                icon: '/icons/4all/pdf-4all.webp',
                description: {
                  es: 'Suite de 14 herramientas PDF offline: visor con contraseña, cifrado AES-256 y desbloqueo, firma manuscrita 300 DPI, fotos ↔ PDF, numerar páginas, escanear, unir, dividir, organizar, optimizar, rotar 90° y marcas de agua.',
                  en: '14-tool offline PDF suite: encrypted reader, AES-256 protect & unlock, 300 DPI hand signature, photos ↔ PDF, page numbers, camera scan, merge, split, reorder, optimize, rotate 90°, and watermarks.',
                },
              },
              {
                name: 'Docs 4All',
                slug: 'docs-4all',
                icon: '/icons/4all/docs-4all.webp',
                description: {
                  es: 'Visor ultraligero offline para .docx, .xlsx, .csv, .md y .txt con zoom, buscador y exportación a PDF.',
                  en: 'Lightweight offline viewer for .docx, .xlsx, .csv, .md, and .txt with zoom, search, and PDF export.',
                },
              },
              {
                name: 'Notas de Voz 4All',
                slug: 'notas-voz-4all',
                icon: '/icons/4all/notas-voz-4all.webp',
                description: {
                  es: 'Grabadora M4A/AAC con pausa/reanudar, grabación con pantalla apagada, etiquetas, velocidad variable y recorte no destructivo.',
                  en: 'M4A/AAC recorder with pause/resume, screen-off recording, tags, variable speed playback, and non-destructive trimming.',
                },
              },
              {
                name: 'CV 4All',
                slug: 'cv-4all',
                icon: '/icons/4all/cv-4all.webp',
                description: {
                  es: 'Creador de hojas de vida 100% ATS (6 plantillas), comparador de palabras clave offline, carta de presentación y unión de soportes en 1 PDF.',
                  en: '100% ATS resume builder (6 templates), offline keyword matcher, cover letter studio, and 1-PDF certificate packet merger.',
                },
              },
              {
                name: 'Recetario 4All',
                slug: 'recetario-4all',
                icon: '/icons/4all/recetario-4all.webp',
                description: {
                  es: 'Libro de cocina familiar offline con fotos, notas de voz M4A, escalador de porciones, modo cocina y libros PDF inteligentes.',
                  en: 'Offline family cookbook with multi-photos, M4A voice notes, culinary portion scaler, keep-awake cooking mode, and smart PDF books.',
                },
              },
            ],
          },
          {
            category: { es: 'Utilidades', en: 'Utilities' },
            accentDot: '#14B8A6',
            apps: [
              {
                name: 'QR 4All',
                slug: 'qr-4all',
                icon: '/icons/4all/qr-4all.webp',
                description: {
                  es: 'Generador en 10 formatos con gradientes, marcos y logos (Nivel H), escáner Solo QR / QR+Barras y respaldo JSON.',
                  en: '10-format QR generator with gradients, frames, and custom logos (Level H), QR/barcode scanner, and JSON backups.',
                },
              },
              {
                name: 'ZIP 4All',
                slug: 'zip-4all',
                icon: '/icons/4all/zip-4all.webp',
                description: {
                  es: 'Compresor y extractor ZIP nativo con cifrado AES-256 e inspección/extracción selectiva.',
                  en: 'Native ZIP compressor and extractor with AES-256 encryption and selective archive inspection.',
                },
              },
              {
                name: 'Fotos Ligeras 4All',
                slug: 'fotos-ligeras-4all',
                icon: '/icons/4all/fotos-ligeras-4all.webp',
                description: {
                  es: 'Compresor por lotes con escudo de privacidad EXIF/GPS, rotación 90° y comparador antes/después.',
                  en: 'Batch image compressor with EXIF/GPS privacy scrubbing, 90° rotation, and before/after visual comparison.',
                },
              },
              {
                name: 'Lupa y Linterna 4All',
                slug: 'lupa-4all',
                icon: '/icons/4all/lupa-4all.webp',
                description: {
                  es: 'Magnificador 1x-4x con congelación nítida, filtros clínicos de alto contraste y linterna LED.',
                  en: '1x-4x magnifier with crisp frame freeze, high-contrast clinical filters, and LED flashlight.',
                },
              },
              {
                name: 'Reproductor 4All',
                slug: 'reproductor-4all',
                icon: '/icons/4all/reproductor-4all.webp',
                description: {
                  es: 'Reproductor audiófilo offline con motor C++ Google Oboe, Mixer DJ Crossfade Dual-Deck, EQ de 5 bandas, visualizador Aurora, onda real por canción, subcola prioritaria y Android Auto nativo.',
                  en: 'Offline audiophile player powered by C++ Google Oboe, Dual-Deck DJ Crossfade Mixer, 5-band EQ, Aurora radial visualizer, real per-track waveform, FIFO priority queue, and native Android Auto.',
                },
              },
              {
                name: 'Ciclo 4All',
                slug: 'ciclo-4all',
                icon: '/icons/4all/ciclo-4all.webp',
                description: {
                  es: 'Calendario menstrual 100% privado con simbología lunar, 9 temas inmersivos, gráficas de 6 ciclos, modo embarazo ligero, informe ginecológico PDF, AES-256 y widget 2×2.',
                  en: '100% private lunar period tracker with 9 immersive color themes, 6-cycle charts, lightweight pregnancy mode, gynecologist PDF report, AES-256 backup, and 2×2 widget.',
                },
              },
              {
                name: 'Medicinas 4All',
                slug: 'medicinas-4all',
                icon: '/icons/4all/medicinas-4all.webp',
                description: {
                  es: 'Control familiar de medicamentos, programador "Comienza ya", Modo Mayor (A+), horario 12h/24h, citas médicas, bóveda PDF y 2 widgets scrolleables (4×2 y 5×3).',
                  en: 'Family medication tracker with "Start Now" auto-scheduler, Senior Mode (A+), 12h/24h clock, appointments, medical PDF vault, and 2 scrollable widgets (4×2 & 5×3).',
                },
              },
              {
                name: 'Estudio 4All',
                slug: 'estudio-4all',
                icon: '/icons/4all/estudio-4all.webp',
                description: {
                  es: 'Editor de fotos por GPU OpenGL ES 2.0 con 92 filtros Split-Tone, Modo Belleza bilateral (13 taps), stickers/textos girables y exportación 1:1 limpia.',
                  en: 'OpenGL ES 2.0 GPU photo editor with 92 split-tone filters, 13-tap bilateral beauty mode, rotatable SVG stickers/text, and 1:1 watermark-free export.',
                },
              },
              {
                name: 'Videos Ligeros 4All',
                slug: 'videos-ligeros-4all',
                icon: '/icons/4all/videos-ligeros-4all.png',
                description: {
                  es: 'Compresor y conversor de video por hardware (Media3) hasta -80% de peso: MP4 H.264, HEVC (-40%), audio M4A, recorte rápido e historial con acciones.',
                  en: 'Hardware-accelerated (Media3) video compressor & converter up to 80% smaller: MP4 H.264, HEVC (-40%), M4A audio extraction, quick trim, and actionable history.',
                },
              },
              {
                name: 'Video 4All',
                slug: 'video-4all',
                icon: '/icons/4all/video-4all.png',
                description: {
                  es: 'Editor de video multipista por GPU Media3 para redes sociales (repo dedicado): 92 filtros, transiciones, curvas de velocidad, PIP, subtítulos SRT, voz en off y compresión HEVC/M4A.',
                  en: 'Multi-track Media3 GPU social video editor (dedicated repo): 92 filters, transitions, speed ramps, PIP, SRT subtitles, voiceover, and HEVC/M4A export.',
                },
              },
            ],
          },
          {
            category: { es: 'Tiempo y Matemáticas', en: 'Time & Math' },
            accentDot: '#F59E0B',
            apps: [
              {
                name: 'Enfoque 4All',
                slug: 'enfoque-4all',
                icon: '/icons/4all/enfoque-4all.webp',
                description: {
                  es: 'Temporizador Pomodoro antidesfase con etiquetas de tarea, ambientes sonoros offline, matriz de rachas y exportación JSON.',
                  en: 'Drift-free Pomodoro timer with task tags, offline ambient soundscapes, streak matrix, and JSON export.',
                },
              },
              {
                name: 'Cuentas 4All',
                slug: 'cuentas-4all',
                icon: '/icons/4all/cuentas-4all.webp',
                description: {
                  es: 'Calculadora de propinas, comensales guardados, platos compartidos y redondeo de efectivo.',
                  en: 'Tip and bill splitter supporting saved diners, shared dishes, and cash rounding.',
                },
              },
              {
                name: 'Medidas 4All',
                slug: 'medidas-4all',
                icon: '/icons/4all/medidas-4all.webp',
                description: {
                  es: 'Conversor universal en 10 categorías físicas y digitales con favoritos fijados y buscador.',
                  en: 'Universal unit converter across 10 physical and digital categories with pinned favorites and instant search.',
                },
              },
              {
                name: 'Azar 4All',
                slug: 'azar-4all',
                icon: '/icons/4all/azar-4all.webp',
                description: {
                  es: 'Ruleta 360° con memoria local, dados, moneda y divisor de equipos Fisher-Yates.',
                  en: '360° decision wheel with local memory, dice, coin flip, and Fisher-Yates team splitter.',
                },
              },
              {
                name: 'Festivos 4All',
                slug: 'festivos-4all',
                icon: '/icons/4all/festivos-4all.webp',
                description: {
                  es: 'Calendario perpetuo multipaís con filtro "Solo Puentes", calculadora de días hábiles y exportación a calendario nativo.',
                  en: 'Multi-country perpetual holiday calendar with long-weekend filter, business-day calculator, and native calendar export.',
                },
              },
            ],
          },
        ],
      },
      stack: [
        'React Native',
        'Expo',
        'TypeScript',
        'NativeWind v4',
        'C++ (Google Oboe)',
        'Android Auto',
        'Turborepo',
        'Astro',
        'Cloudflare Pages',
      ],
      links: [
        {
          label: { es: 'Ver Portal Web', en: 'Live Web Portal' },
          href: { es: `${FOUR_ALL_URL}/es/`, en: `${FOUR_ALL_URL}/en/` },
        },
        {
          label: { es: 'Descargar APKs', en: 'Download APKs' },
          href: 'https://github.com/RedStabros/apps-4all/releases',
        },
        {
          label: { es: 'Código en GitHub', en: 'GitHub Monorepo' },
          href: 'https://github.com/RedStabros/apps-4all',
        },
        {
          label: { es: 'SHA-256 Manifest', en: 'SHA-256 Manifest' },
          href: `${FOUR_ALL_URL}/versions.json`,
        },
      ],
    },
    {
      id: 'ciudad-friki-app',
      name: 'Ciudad Friki — App Móvil',
      role: {
        es: 'Founder & Lead Mobile / Full-Stack Engineer',
        en: 'Founder & Lead Mobile / Full-Stack Engineer',
      },
      period: {
        es: 'Nov 2025 — Presente',
        en: 'Nov 2025 — Present',
      },
      status: 'production',
      nonProfit: true,
      metrics: [
        { value: '850+', label: { es: 'usuarios', en: 'users' } },
        { value: '500+', label: { es: 'descargas en Google Play', en: 'Google Play downloads' } },
        { value: '5.0 / 5', label: { es: 'calificación', en: 'Play Store rating' } },
      ],
      summary: {
        es: 'Aplicación móvil multiplataforma sin ánimo de lucro para comunidades y eventos masivos, publicada globalmente en Google Play Store con minijuegos y mecánicas gamificadas.',
        en: 'Non-profit cross-platform mobile application for communities and large-scale events, published globally on Google Play with in-app mini-games and gamified mechanics.',
      },
      highlights: {
        es: [
          'Desarrollo de minijuegos y motor de recompensas con trivias, retos interactivos y validación de asistencia en sitio vía escaneo QR.',
          'Cliente móvil en React Native y TypeScript con autenticación JWT, geolocalización y sincronización directa con el backend.',
          'Ciclo completo liderado de forma autónoma: diseño en Figma, registro de propiedad intelectual y publicación en Google Play.',
        ],
        en: [
          'In-app game development and dynamic rewards engine featuring trivia, interactive challenges, and QR attendance validation for on-site staff.',
          'Mobile client built with React Native and TypeScript supporting JWT auth, geolocation check-ins, and real-time backend sync.',
          'End-to-end solo delivery from Figma prototyping and intellectual property registration to global Google Play releases.',
        ],
      },
      stack: ['React Native', 'Expo', 'TypeScript', 'Game Dev', 'QR & Geolocation', 'JWT'],
      links: [
        {
          label: { es: 'Google Play', en: 'Google Play' },
          href: 'https://play.google.com/store/apps/details?id=com.redstabros.ciudadfriki',
        },
      ],
    },
    {
      id: 'ciudad-friki-web',
      name: 'Ciudad Friki — Ecosistema Web',
      role: {
        es: 'Founder & Lead Full-Stack Engineer',
        en: 'Founder & Lead Full-Stack Engineer',
      },
      period: {
        es: 'Nov 2025 — Presente',
        en: 'Nov 2025 — Present',
      },
      status: 'production',
      nonProfit: true,
      summary: {
        es: 'Plataforma web en producción desplegada en Cloudflare Pages con paridad funcional respecto a la app móvil, gestión de reseñas, retos QR y arquitectura segura sobre Supabase.',
        en: 'Production web platform deployed on Cloudflare Pages with feature parity alongside the mobile app, covering reviews, QR challenges, and secure Supabase data architecture.',
      },
      highlights: {
        es: [
          'Arquitectura backend en Node.js, Express, Prisma ORM y PostgreSQL (Supabase) con transacciones atómicas y seguridad Row-Level Security (RLS).',
          'Interfaz web moderna en Vue.js y TypeScript sincronizada en tiempo real con la app móvil para comunidad y operación de eventos.',
          'Despliegue continuo y optimización en el Edge sobre Cloudflare Pages con dominio propio ciudadfriki.app.',
        ],
        en: [
          'Backend architecture built on Node.js, Express, Prisma ORM, and PostgreSQL (Supabase) with atomic transactions and strict Row-Level Security (RLS).',
          'Modern Vue.js and TypeScript web client synchronized with the mobile app for community engagement and live event operations.',
          'Continuous edge deployment on Cloudflare Pages under the custom domain ciudadfriki.app.',
        ],
      },
      stack: ['Vue.js', 'TypeScript', 'Node.js', 'Supabase (RLS)', 'Prisma', 'PostgreSQL', 'Cloudflare Pages'],
      links: [
        {
          label: { es: 'Web en Producción', en: 'Live Web App' },
          href: 'https://ciudadfriki.app/',
        },
      ],
    },
  ] satisfies FeaturedProject[],

  experience: [
    {
      company: 'Ciudad Friki',
      role: {
        es: 'Founder & Lead Full-Stack Engineer',
        en: 'Founder & Lead Full-Stack Engineer',
      },
      period: { es: 'Nov 2025 — Presente', en: 'Nov 2025 — Present' },
      location: 'Bogotá, Colombia',
      summary: {
        es: 'Liderazgo técnico integral de producto: diseño en Figma, arquitectura backend, desarrollo móvil/web, registro de propiedad intelectual y publicación global en Google Play.',
        en: 'End-to-end solo product engineering: Figma prototyping, backend architecture, mobile/web development, IP registration, and global Google Play release.',
      },
      stack: ['React Native', 'Vue.js', 'Node.js', 'Supabase', 'Prisma'],
    },
    {
      company: 'GSS Group',
      role: {
        es: 'Frontend Engineer',
        en: 'Frontend Engineer',
      },
      period: { es: 'Mar 2023 — Presente', en: 'Mar 2023 — Present' },
      location: 'Bogotá, Colombia',
      summary: {
        es: 'Desarrollo frontend para plataformas corporativas en Vue.js y Tailwind CSS. Integración de flujos de ingeniería asistidos por IA (Claude Code, Gemini). Inicio previo como Practicante de Desarrollo (Sep 2022 — Mar 2023).',
        en: 'Frontend engineering for enterprise web platforms using Vue.js and Tailwind CSS. Pioneered AI-assisted workflows (Claude Code, Gemini). Previously Software Dev Intern (Sep 2022 — Mar 2023).',
      },
      stack: ['Vue.js', 'Tailwind CSS', 'Claude Code', 'Gemini'],
    },
    {
      company: 'ODONTOSS & Independiente',
      role: {
        es: 'Systems Manager & IT Consultant',
        en: 'Systems Manager & IT Consultant',
      },
      period: { es: '2008 — 2022', en: '2008 — 2022' },
      location: 'Medellín, Colombia',
      summary: {
        es: 'Gestión integral de infraestructura TI, arquitectura de redes (VPN), seguridad de sistemas y operación de accesos remotos.',
        en: 'End-to-end IT infrastructure management, network architecture (VPN setups), systems security, and remote access operations.',
      },
      stack: ['Infrastructure', 'VPN / Networking', 'System Security'],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      institution: 'UNAD Colombia',
      degree: {
        es: 'Ingeniería de Sistemas (B.E.)',
        en: 'B.E. Systems Engineering',
      },
      period: '2024 — 2028',
    },
    {
      institution: 'SENA',
      degree: {
        es: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información',
        en: 'Associate Degree in Software Analysis & Development',
      },
      period: '2020 — 2023',
    },
    {
      institution: 'Universidad El Bosque',
      degree: {
        es: 'Developer MinTIC 2022 — Software y Aplicaciones Multimedia',
        en: 'MinTIC 2022 Software & Multimedia Applications',
      },
      period: '2021',
    },
  ] satisfies EducationItem[],

  languages: [
    {
      name: { es: 'Español', en: 'Spanish' },
      level: { es: 'Nativo', en: 'Native' },
    },
    {
      name: { es: 'Inglés', en: 'English' },
      level: { es: 'EF SET C2 (Lectura y Escucha)', en: 'EF SET C2 (Reading & Listening)' },
      detail: { es: 'Conversacional B1-B2', en: 'B1-B2 Speaking (Working proficiency)' },
    },
    {
      name: { es: 'Italiano', en: 'Italian' },
      level: { es: 'Elemental', en: 'Elementary' },
    },
  ] satisfies LanguageItem[],

  collaboration: {
    relocationTitle: {
      es: 'Remoto y reubicación global',
      en: 'Remote & global relocation',
    },
    relocationBody: {
      es: 'Trabajo de forma remota y estoy dispuesto a reubicarme en cualquier parte del mundo si el rol y el equipo son los adecuados.',
      en: 'Available for remote work and open to relocating anywhere in the world for the right team and engineering challenge.',
    },
    nonProfitTitle: {
      es: 'Proyectos sin ánimo de lucro',
      en: 'Non-profit initiatives',
    },
    nonProfitBody: {
      es: 'Me encantan los proyectos sin ánimo de lucro. Si lideras uno y necesitas apoyo técnico, escríbeme y hablemos, sin cargos.',
      en: 'I love supporting non-profit projects. If you are building one and need engineering help, reach out and let us talk, at no charge.',
    },
    nonProfitCta: {
      es: 'Conversemos por correo',
      en: 'Start a conversation',
    },
  },
} as const;

export const UI_COPY = {
  es: {
    metaTitle: 'Mauricio Saldarriaga — Ingeniero Full-Stack & Mobile (React Native · Vue · C++)',
    metaDescription:
      'Portafolio de Mauricio Saldarriaga Garcia. Ingeniero Full-Stack y Mobile especializado en React Native, Vue.js, TypeScript, C++ (Oboe), Node.js y Supabase.',
    skipToContent: 'Ir al contenido principal',
    nav: {
      featured: 'Destacados',
      repos: 'GitHub Sync',
      stack: 'Stack',
      experience: 'Experiencia',
    },
    downloadCv: 'Descargar CV',
    copyEmail: 'Copiar email',
    emailCopied: 'Copiado',
    sections: {
      featuredTitle: 'Proyectos Destacados',
      reposTitle: 'GitHub Sync',
      reposSubtitle: 'Sincronizado en el Edge vía Cloudflare Pages Functions · Topic portfolio',
      stackTitle: 'Stack Tecnológico',
      experienceTitle: 'Experiencia y Formación',
      educationLabel: 'Educación',
      languagesLabel: 'Idiomas',
      collaborationLabel: 'Disponibilidad y Colaboración',
    },
    filters: {
      all: 'Todos',
      public: 'Público',
      private: 'Privado',
    },
    badges: {
      openSource: 'Open Source',
      sourceAvailable: 'Código Público · No comercial',
      publicRepo: 'Código Público',
      privateProd: 'Privado · Producción',
      production: 'En Producción',
      nonProfit: 'Sin ánimo de lucro',
      enterprise: 'Enterprise',
    },
    actions: {
      sourceCode: 'Código',
      liveDemo: 'Demo / App',
      retry: 'Reintentar',
    },
    reposState: {
      loading: 'Sincronizando repositorios desde GitHub...',
      empty: 'No se encontraron repositorios con el topic portfolio.',
      emptyFilter: 'No hay repositorios en esta categoría.',
      error: 'No fue posible sincronizar los repositorios en este momento.',
      mockNotice: 'Mostrando repositorios recientes en caché.',
      liveAnnouncementSingular: '1 repositorio mostrado',
      liveAnnouncement: '{n} repositorios mostrados',
      updatedPrefix: 'Actualizado',
      today: 'hoy',
      yesterday: 'hace 1 día',
      daysAgo: 'hace {n} días',
      monthsAgo: 'hace {n} meses',
      yearsAgo: 'hace {n} años',
    },
    footer: {
      madeWithLovePrefix: 'Hecho con amor por',
    },
  },
  en: {
    metaTitle: 'Mauricio Saldarriaga — Full-Stack & Mobile Engineer (React Native · Vue · C++)',
    metaDescription:
      'Portfolio of Mauricio Saldarriaga Garcia. Full-Stack & Mobile Engineer specialized in React Native, Vue.js, TypeScript, C++ (Oboe), Node.js, and Supabase.',
    skipToContent: 'Skip to main content',
    nav: {
      featured: 'Featured',
      repos: 'GitHub Sync',
      stack: 'Stack',
      experience: 'Experience',
    },
    downloadCv: 'Download CV',
    copyEmail: 'Copy email',
    emailCopied: 'Copied',
    sections: {
      featuredTitle: 'Featured Work',
      reposTitle: 'GitHub Sync',
      reposSubtitle: 'Edge-cached via Cloudflare Pages Functions · Topic portfolio',
      stackTitle: 'Tech Stack',
      experienceTitle: 'Experience & Education',
      educationLabel: 'Education',
      languagesLabel: 'Languages',
      collaborationLabel: 'Availability & Collaboration',
    },
    filters: {
      all: 'All',
      public: 'Public',
      private: 'Private',
    },
    badges: {
      openSource: 'Open Source',
      sourceAvailable: 'Source-Available · Non-Commercial',
      publicRepo: 'Public Repo',
      privateProd: 'Private · Production',
      production: 'Production',
      nonProfit: 'Non-profit',
      enterprise: 'Enterprise',
    },
    actions: {
      sourceCode: 'Source',
      liveDemo: 'Live / App',
      retry: 'Retry',
    },
    reposState: {
      loading: 'Syncing repositories from GitHub...',
      empty: 'No repositories found with the portfolio topic.',
      emptyFilter: 'No repositories match this filter.',
      error: 'Unable to sync repositories right now.',
      mockNotice: 'Showing cached recent repositories.',
      liveAnnouncementSingular: 'Showing 1 repository',
      liveAnnouncement: 'Showing {n} repositories',
      updatedPrefix: 'Updated',
      today: 'today',
      yesterday: '1 day ago',
      daysAgo: '{n} days ago',
      monthsAgo: '{n} months ago',
      yearsAgo: '{n} years ago',
    },
    footer: {
      madeWithLovePrefix: 'Made with love by',
    },
  },
} as const;
