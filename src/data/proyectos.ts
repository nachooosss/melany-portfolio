/**
 * Contenido del portafolio editorial.
 * Transcrito de referencia/Melany_Portafolio_Editorial_Vino.html.
 * Las imágenes viven en /public/proyectos/<slug>/.
 */

export type Foto = {
  src: string;
  alt: string;
  /** Texto izquierdo del pie de foto (normalmente igual al alt). */
  caption: string;
  /** Texto derecho del pie de foto. */
  nota?: string;
};

export type Lamina = {
  codigo: string;
  titulo: string;
  descripcion: string;
  src: string;
  ancha?: boolean;
};

export type Color = { nombre: string; hex: string };

/** Títulos en dos líneas: la segunda va en cursiva. */
export type Titulo2 = [string, string];

export type Proyecto = {
  slug: string;
  numero: string;
  /** Nombre corto (menú radial en móvil). */
  corto: string;
  /** "Comercial", "Gastronómico"… (tarjeta del índice) */
  categoria: string;
  resumen: string;
  portada: string;
  eyebrow: string;
  titulo: string[];
  tituloEm?: string;
  tituloTamano?: "mid" | "long";
  sub: string;
  intro: string;
  meta: string;
  hero: Foto;
  concepto: {
    foto: Foto;
    titulo: Titulo2;
    texto: string;
    nota: string;
    /** Etiqueta de la sección (por defecto "El concepto"). Si se indica, se
     *  añade al menú del proyecto con su propia ancla. */
    etiqueta?: string;
  };
  materialidad: {
    regla: [string, string];
    titulo: Titulo2;
    texto: string;
    foto?: Foto;
    detalles: [Foto, Foto];
    paleta: Color[];
    /** Foto a todo el ancho después de los detalles. */
    fotoFinal?: Foto;
  };
  planos?: {
    regla: string;
    titulo: Titulo2;
    texto: string;
    tres?: boolean;
    laminas: Lamina[];
  };
};

const img = (slug: string, file: string) => `/proyectos/${slug}/${file}.webp`;

export const sitio = {
  nombre: "Melany Santiesteban",
  eyebrow: "Portafolio de interiores / Panamá · 2026",
  frase: "Diseñar para vivir y sentir el espacio.",
  intro:
    "Me interesa cómo la luz, los materiales y la distribución pueden transformar la experiencia de un lugar. Busco propuestas con identidad, sensibilidad y una relación clara entre lo que se imagina y lo que se desarrolla.",
  retrato: "/retrato.webp",
  contacto: {
    texto:
      "Interesada en integrarme a equipos de diseño y arquitectura donde pueda aportar mi mirada creativa y seguir desarrollando mi práctica profesional.",
  },
  nota: "Visualizaciones de propuestas académicas y conceptuales con postproducción. No corresponden a fotografías de obras ejecutadas.",
};

export const proyectos: Proyecto[] = [
  {
    slug: "estampa",
    numero: "01",
    corto: "Estampa",
    categoria: "Comercial",
    resumen: "Moda, tecnología y gastronomía.",
    portada: img("estampa", "general"),
    eyebrow: "01 / Interiorismo comercial",
    titulo: ["Estampa", "House"],
    tituloTamano: "mid",
    sub: "Una tienda que invita a quedarse.",
    intro:
      "Moda, tecnología y gastronomía conviven en un mismo recorrido. Las formas orgánicas, los nichos iluminados y una paleta cálida construyen una identidad común.",
    meta: "Concept store · 233 m² · Proyecto académico",
    hero: {
      src: img("estampa", "general"),
      alt: "01 / Exhibición y recorrido",
      caption: "01 / Exhibición y recorrido",
      nota: "Estampa House",
    },
    concepto: {
      foto: {
        src: img("estampa", "fachada"),
        alt: "02 / Fachada y vitrina",
        caption: "02 / Fachada y vitrina",
        nota: "Identidad comercial",
      },
      titulo: ["Una identidad", "que se recorre."],
      texto:
        "La fachada anuncia el lenguaje visual del interior mediante paneles geométricos, iluminación y una vitrina que da protagonismo a las prendas.",
      nota: "Fachada · Marca · Recorrido",
    },
    materialidad: {
      regla: ["Estampa House / Experiencia", "02 — Materialidad"],
      titulo: ["Moda, tecnología", "y una pausa."],
      texto:
        "El probador virtual y la cafetería integrada enriquecen la experiencia de compra. Los materiales y las formas crean continuidad entre las distintas zonas.",
      foto: {
        src: img("estampa", "virtual"),
        alt: "03 / Probador virtual",
        caption: "03 / Probador virtual",
        nota: "Experiencia interactiva",
      },
      detalles: [
        {
          src: img("estampa", "cafe"),
          alt: "04 / Cafetería",
          caption: "04 / Cafetería",
          nota: "Una pausa dentro del recorrido",
        },
        {
          src: img("estampa", "detalle"),
          alt: "05 / Exhibición de calzado",
          caption: "05 / Exhibición de calzado",
          nota: "Nichos y espejo retroiluminado",
        },
      ],
      paleta: [
        { nombre: "Vino", hex: "#8c2726" },
        { nombre: "Terracota", hex: "#b66b50" },
        { nombre: "Nogal", hex: "#563524" },
        { nombre: "Arena", hex: "#cfb18c" },
        { nombre: "Beige", hex: "#e6d7bc" },
        { nombre: "Bronce", hex: "#a48d70" },
      ],
    },
    planos: {
      regla: "Estampa House / Cuaderno técnico",
      titulo: ["Del concepto", "al plano."],
      texto:
        "Distribución, relación entre fachada e interior y diseño de mobiliario de exhibición.",
      laminas: [
        {
          codigo: "E–01",
          titulo: "Planta arquitectónica",
          descripcion: "Organización del espacio comercial y sus zonas.",
          src: img("estampa", "planta"),
        },
        {
          codigo: "E–03",
          titulo: "Detalles de mobiliario",
          descripcion:
            "Mesas orgánica y circular, plantas, alzados e isométricos.",
          src: img("estampa", "mueble"),
        },
        {
          codigo: "E–02",
          titulo: "Fachada y sección longitudinal",
          descripcion: "Composición exterior y relación con el interior.",
          src: img("estampa", "seccion"),
          ancha: true,
        },
      ],
    },
  },
  {
    slug: "shake-shack",
    numero: "02",
    corto: "Shake Shack",
    categoria: "Gastronómico",
    resumen: "Dos marcas, una identidad espacial compartida.",
    portada: img("shake-shack", "fachada"),
    eyebrow: "02 / Interiorismo gastronómico",
    titulo: ["Shake Shack"],
    tituloEm: "× American’s Cookies",
    tituloTamano: "long",
    sub: "Dos marcas, un mismo espacio.",
    intro:
      "El verde y el rosa distinguen las identidades comerciales mientras una fachada común organiza la atención al público y la cocina.",
    meta: "Food court · Proyecto académico",
    hero: {
      src: img("shake-shack", "fachada"),
      alt: "01 / Fachada comercial en uso",
      caption: "01 / Fachada comercial en uso",
      nota: "Shake Shack × American’s Cookies",
    },
    concepto: {
      foto: {
        src: img("shake-shack", "limpia"),
        alt: "02 / Vista frontal",
        caption: "02 / Vista frontal",
        nota: "Mostradores y señalética",
      },
      titulo: ["Una fachada,", "dos identidades."],
      texto:
        "Las marcas comparten una lectura continua del mostrador y diferencian sus áreas mediante color, gráfica y acabados.",
      nota: "Identidad · Atención al público",
    },
    materialidad: {
      regla: ["Shake Shack / Operación", "02 — Interior"],
      titulo: ["Detrás", "del mostrador."],
      texto:
        "El diseño de la cocina considera equipamiento, superficies de trabajo y la organización de las áreas de preparación, almacenamiento y despacho.",
      detalles: [
        {
          src: img("shake-shack", "cocina"),
          alt: "03 / Cocina de producción",
          caption: "03 / Cocina de producción",
          nota: "Preparación y despacho",
        },
        {
          src: img("shake-shack", "prep"),
          alt: "04 / Preparación y almacenamiento",
          caption: "04 / Preparación y almacenamiento",
          nota: "Equipamiento de cocina",
        },
      ],
      paleta: [
        { nombre: "Verde", hex: "#3b4d37" },
        { nombre: "Rosa", hex: "#d3a09f" },
        { nombre: "Madera", hex: "#6d4b36" },
        { nombre: "Acero", hex: "#b9b8b1" },
        { nombre: "Marfil", hex: "#e5ddd0" },
        { nombre: "Carbón", hex: "#3e3935" },
      ],
    },
    planos: {
      regla: "Shake Shack / Cuaderno técnico",
      titulo: ["El espacio", "en funcionamiento."],
      texto:
        "La elevación acotada se complementa con los recorridos operativos y los trazados de ventilación y extracción.",
      laminas: [
        {
          codigo: "S–01",
          titulo: "Elevación frontal",
          descripcion: "Composición de la fachada, señalética y mostradores.",
          src: img("shake-shack", "elevacion"),
          ancha: true,
        },
        {
          codigo: "S–02",
          titulo: "Planta de circulación",
          descripcion:
            "Recorridos de personal, alimentos y producto terminado.",
          src: img("shake-shack", "circulacion"),
        },
        {
          codigo: "S–03",
          titulo: "Ventilación y extracción",
          descripcion: "Trazado de ductos y ubicación de campanas.",
          src: img("shake-shack", "extraccion"),
        },
      ],
    },
  },
  {
    slug: "filomena",
    numero: "03",
    corto: "Filomena",
    categoria: "Gastronómico",
    resumen: "Una experiencia entre interior y paisaje.",
    portada: img("filomena", "fachada"),
    eyebrow: "03 / Interiorismo gastronómico",
    titulo: ["Filomena"],
    tituloTamano: "mid",
    sub: "Cucina di Mare.",
    intro:
      "Una propuesta gastronómica que conecta la piedra, los tonos cálidos y la luz con el paisaje. La terraza y los espacios interiores construyen distintas formas de disfrutar una misma atmósfera.",
    meta: "",
    hero: {
      src: img("filomena", "fachada"),
      alt: "01 / Fachada y acceso",
      caption: "01 / Fachada y acceso",
      nota: "Filomena · Cucina di Mare",
    },
    concepto: {
      foto: {
        src: img("filomena", "terraza"),
        alt: "02 / Terraza",
        caption: "02 / Terraza",
        nota: "Relación con el paisaje",
      },
      titulo: ["Entre el paisaje", "y la mesa."],
      texto:
        "La terraza se abre al entorno mediante una cubierta de listones. La luz natural, las texturas y el mobiliario crean continuidad con el interior.",
      nota: "Terraza · Paisajismo · Experiencia",
    },
    materialidad: {
      regla: ["Filomena / En detalle", "02 — Materialidad"],
      titulo: ["Una atmósfera", "que se siente."],
      texto:
        "Piedra de textura marcada, cerámica de tonos vino, textiles terracota y una iluminación integrada definen el carácter de los ambientes.",
      foto: {
        src: img("filomena", "salon"),
        alt: "03 / Salón principal",
        caption: "03 / Salón principal",
        nota: "Contraste entre piedra y cerámica",
      },
      detalles: [
        {
          src: img("filomena", "acuario"),
          alt: "04 / Área de mesas",
          caption: "04 / Área de mesas",
          nota: "Acuario y estantería iluminada",
        },
        {
          src: img("filomena", "bar"),
          alt: "05 / Barra",
          caption: "05 / Barra",
          nota: "Nichos y cielo raso orgánico",
        },
      ],
      paleta: [
        { nombre: "Vino", hex: "#6a201b" },
        { nombre: "Terracota", hex: "#b76b48" },
        { nombre: "Piedra", hex: "#c7a685" },
        { nombre: "Arena", hex: "#a58a6a" },
        { nombre: "Oliva", hex: "#63543c" },
        { nombre: "Chocolate", hex: "#4c3327" },
      ],
    },
    planos: {
      regla: "Filomena / Cuaderno técnico",
      titulo: ["De la atmósfera", "a la distribución."],
      texto:
        "La documentación permite relacionar los ambientes interiores, la composición de la fachada y el tratamiento de las áreas exteriores.",
      tres: true,
      laminas: [
        {
          codigo: "F–01",
          titulo: "Elevación de fachada",
          descripcion: "Composición exterior y acceso principal.",
          src: img("filomena", "elevacion"),
          ancha: true,
        },
        {
          codigo: "F–02",
          titulo: "Planta arquitectónica",
          descripcion: "Distribución interior, mobiliario y circulación.",
          src: img("filomena", "planta"),
        },
        {
          codigo: "F–03",
          titulo: "Planta de cielo raso e iluminación",
          descripcion: "Geometrías orgánicas y trazado de iluminación.",
          src: img("filomena", "luz"),
        },
        {
          codigo: "F–04",
          titulo: "Planta de paisajismo y emplazamiento",
          descripcion: "Áreas exteriores, vegetación y niveles.",
          src: img("filomena", "paisaje"),
        },
      ],
    },
  },
  {
    slug: "aurea",
    numero: "04",
    corto: "Áurea",
    categoria: "Residencial",
    resumen: "Una estancia entre luz y materia.",
    portada: img("aurea", "general"),
    eyebrow: "04 / Interiorismo residencial",
    titulo: ["Áurea"],
    sub: "Una estancia entre luz y materia.",
    intro:
      "La geometría circular y la iluminación indirecta definen una sala de estar que encuentra su equilibrio entre la calidez de la madera, los tonos terrosos y la profundidad del verde.",
    meta: "Proyecto conceptual · Diseño interior",
    hero: {
      src: img("aurea", "general"),
      alt: "01 / Perspectiva general",
      caption: "01 / Perspectiva general",
      nota: "Áurea — Sala residencial",
    },
    concepto: {
      foto: {
        src: img("aurea", "frontal"),
        alt: "02 / Ritmo y luz",
        caption: "02 / Ritmo y luz",
        nota: "Vista frontal",
      },
      titulo: ["Geometría", "envolvente."],
      texto:
        "El ritmo de los círculos se contrapone a los arcos y al mobiliario de líneas suaves. La luz integrada subraya las formas, mientras los textiles aportan una sensación de intimidad.",
      nota: "Composición · Mobiliario · Iluminación",
    },
    materialidad: {
      regla: ["Áurea / En detalle", "02 — Materialidad"],
      titulo: ["Texturas que", "dan carácter."],
      texto:
        "Una paleta de verdes profundos, terracotas y maderas oscuras construye una atmósfera cálida, matizada por textiles claros y reflejos metálicos.",
      foto: {
        src: img("aurea", "luz-natural"),
        alt: "03 / Luz natural",
        caption: "03 / Luz natural",
        nota: "La sala durante el día",
      },
      detalles: [
        {
          src: img("aurea", "textiles"),
          alt: "04 / Textiles y acabados",
          caption: "04 / Textiles y acabados",
        },
        {
          src: img("aurea", "madera"),
          alt: "05 / Detalle de madera",
          caption: "05 / Detalle de madera",
        },
      ],
      paleta: [
        { nombre: "Verde bosque", hex: "#233829" },
        { nombre: "Terracota", hex: "#AF704C" },
        { nombre: "Madera oscura", hex: "#3B281D" },
        { nombre: "Chocolate", hex: "#694034" },
        { nombre: "Bronce", hex: "#A98A58" },
        { nombre: "Arena", hex: "#DBCCB4" },
      ],
    },
  },
  {
    slug: "olive-retreat",
    numero: "05",
    corto: "Olive Retreat",
    categoria: "Residencial",
    resumen: "Un espacio personal entre calma y color.",
    portada: img("olive-retreat", "general"),
    eyebrow: "05 / Interiorismo residencial",
    titulo: ["Olive", "Retreat"],
    tituloTamano: "mid",
    sub: "Un espacio para volver a uno mismo.",
    intro:
      "Una propuesta de rediseño personal que reúne descanso, organización y una identidad visual propia. Los tonos neutros y el verde salvia dialogan con la geometría de las láminas de inspiración Bauhaus.",
    meta: "Rediseño residencial · Diseño interior",
    hero: {
      src: img("olive-retreat", "general"),
      alt: "01 / Perspectiva general",
      caption: "01 / Perspectiva general",
      nota: "Área de descanso",
    },
    concepto: {
      etiqueta: "Distribución",
      foto: {
        src: img("olive-retreat", "axonometria"),
        alt: "Dormitorio Bauhaus en tonos oliva y crema — vista axonométrica",
        caption: "02 / Vista axonométrica",
        nota: "Modelo espacial",
      },
      titulo: ["El espacio", "cotidiano."],
      texto:
        "La cama y el tocador definen dos ámbitos complementarios. El mobiliario compacto, los espejos y las superficies claras ayudan a mantener una lectura visual ordenada del dormitorio.",
      nota: "Descanso · Organización · Mobiliario",
    },
    materialidad: {
      regla: ["Habitación / En detalle", "02 — Materialidad"],
      titulo: ["Calma, luz", "y contraste."],
      texto:
        "La madera, los textiles en verde suave y el revestimiento de franjas se equilibran con la iluminación cálida. Los acentos gráficos introducen color sin dominar el ambiente.",
      detalles: [
        {
          src: img("olive-retreat", "cama"),
          alt: "03 / Cabecero y arte",
          caption: "03 / Cabecero y arte",
          nota: "Luz de acento",
        },
        {
          src: img("olive-retreat", "tocador"),
          alt: "04 / Tocador y espejos",
          caption: "04 / Tocador y espejos",
          nota: "Iluminación integrada",
        },
      ],
      fotoFinal: {
        src: img("olive-retreat", "textiles"),
        alt: "05 / Textiles y textura",
        caption: "05 / Textiles y textura",
        nota: "Detalle de ambientación",
      },
      paleta: [
        { nombre: "Marfil", hex: "#E5DDCF" },
        { nombre: "Arena", hex: "#B4A18A" },
        { nombre: "Verde salvia", hex: "#A1A38D" },
        { nombre: "Olivo", hex: "#454831" },
        { nombre: "Madera", hex: "#96683D" },
        { nombre: "Terracota", hex: "#B8552B" },
      ],
    },
  },
];

/** Nombre completo del proyecto en una línea. */
export const nombreDe = (p: Proyecto) =>
  p.titulo.join(" ") + (p.tituloEm ? ` ${p.tituloEm}` : "");

/** Proyecto anterior y siguiente (circular) para la navegación entre proyectos. */
export function vecinosDe(p: Proyecto) {
  const i = proyectos.findIndex((x) => x.slug === p.slug);
  const n = proyectos.length;
  return {
    anterior: proyectos[(i - 1 + n) % n],
    siguiente: proyectos[(i + 1) % n],
  };
}

export const getProyecto = (slug: string) =>
  proyectos.find((p) => p.slug === slug);

/** Todas las imágenes ampliables de un proyecto, en orden de aparición. */
export function galeriaDe(p: Proyecto): Foto[] {
  const fotos: Foto[] = [p.hero, p.concepto.foto];
  if (p.materialidad.foto) fotos.push(p.materialidad.foto);
  fotos.push(...p.materialidad.detalles);
  if (p.materialidad.fotoFinal) fotos.push(p.materialidad.fotoFinal);
  p.planos?.laminas.forEach((l) =>
    fotos.push({
      src: l.src,
      alt: l.titulo,
      caption: `${l.codigo} · ${l.titulo}`,
    }),
  );
  return fotos;
}
