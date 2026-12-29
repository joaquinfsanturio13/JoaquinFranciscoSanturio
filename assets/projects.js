/*
  PROYECTOS — editá este archivo para agregar o cambiar proyectos.
  - slug: nombre corto para la URL (sin espacios ni acentos)
  - cover: imagen de portada (assets/img/...). Si queda vacío se muestra un placeholder.
  - images: lista de imágenes de la página del proyecto, en orden.
    También acepta { text: "Título" } para un subtítulo y { pair: ["a.jpg","b.jpg"] } para dos fotos lado a lado.
  Los textos marcados [COMPLETAR] son provisorios.
*/
window.PROJECTS = [
  {
    slug: "escalera-madera-y-hierro",
    title: "Escalera Madera y Hierro",
    year: "2026",
    client: "Vivienda particular, junto a estudio de arquitectura",
    materials: "Hierro, madera",
    role: "Diseño, coordinación con el estudio y fabricación en taller",
    description: "Herrería de obra por encargo para una casa con un tragaluz imponente. La premisa era aprovechar esa luz natural en la escalera, que baja hasta el sótano. Se resolvió como una escalera caracol en hierro y madera, materiales pensados para durar, sostenida por su propio pasamanos. Fui el diseñador a cargo: llevé la coordinación con el estudio de arquitectura y la fabricación en taller de la escalera completa, las barandas y los pasamanos.",
    cover: "assets/img/escalera/render-1.jpg",
    images: [
      "assets/img/escalera/render-1.jpg",
      "assets/img/escalera/render-4.jpg",
      "assets/img/escalera/render-2.jpg",
      "assets/img/escalera/render-3.jpg",
      "assets/img/escalera/render-5.jpg",
      "assets/img/escalera/plano.jpg",
      { text: "Del render a la obra" },
      { pair: ["assets/img/escalera/obra-1.jpg", "assets/img/escalera/obra-2.jpg"] }
    ]
  },
  {
    slug: "carpinteria",
    title: "Carpintería",
    year: "2024 — 2025",
    client: "Carpintería Kyla, para hogares particulares",
    materials: "Madera maciza, enchapado",
    role: "Diseño y ejecución",
    description: "Muebles que nacen de una casa en particular y de la vida que pasa adentro. Son trabajos a medida realizados para Carpintería Kyla, cada uno pensado para un espacio, una familia y una rutina concretos. Algunos en enchapado, otros en madera maciza: la veta a la vista y el oficio en cada encuentro. La cuna está pensada para crecer junto a quien la usa: suma un cambiador y una baranda desmontable que, cuando llega el momento, la convierte en cama.",
    cover: "assets/img/carpinteria/cuna-1.jpg",
    images: [
      { text: "Cuna convertible" },
      "assets/img/carpinteria/cuna-1.jpg",
      "assets/img/carpinteria/cuna-2.jpg",
      "assets/img/carpinteria/cuna-3.jpg",
      { text: "Biblioteca" },
      "assets/img/carpinteria/biblioteca-1.jpg",
      "assets/img/carpinteria/biblioteca-2.jpg",
      { text: "Escritorio y mueble aéreo" },
      "assets/img/carpinteria/escritorio-1.jpg",
      { pair: ["assets/img/carpinteria/escritorio-2.jpg", "assets/img/carpinteria/escritorio-3.jpg"] }
    ]
  },
  {
    slug: "carteleria-bar-bajo",
    title: "Cartelería Bar BAJO",
    year: "2026",
    client: "Bar BAJO",
    materials: "Impresión 3D",
    role: "Diseño, impresión 3D y colocación",
    description: "Cartelería para la fachada del Bar BAJO, resuelta de principio a fin: diseño, impresión 3D y colocación en el local. Cuatro letras con volumen, de aire art déco, se despegan de un fondo verde profundo enmarcado en color crema. De noche, la luz que las baña desde arriba proyecta su sombra sobre el panel y el nombre gana presencia desde la vereda. El trabajo recorre todo el camino, del modelo digital al cartel puesto en la calle.",
    cover: "assets/img/bajo/portada-render.jpg",
    images: [
      "assets/img/bajo/render-1.jpg",
      "assets/img/bajo/render-2.jpg",
      "assets/img/bajo/render-3.jpg",
      { text: "Del render a la obra" },
      "assets/img/bajo/obra-1.jpg"
    ]
  },
  {
    slug: "mobiliario-aluminio",
    title: "Línea de mobiliario en aluminio",
    year: "2025",
    client: "MetPino SRL",
    materials: "Aluminio",
    role: "Diseño, desarrollo técnico y renders",
    description: "Línea de mobiliario fabricada íntegramente en aluminio, pensada para durar, ser liviana y resistir la corrosión. Desarrollo de planos constructivos, resolución de encuentros estructurales y optimización de corte y ensamblado para producción en serie. [COMPLETAR]",
    cover: "",
    images: ["", "", ""]
  },
  {
    slug: "visualizacion-3d",
    title: "Visualización 3D",
    year: "2025",
    client: "MetPino SRL",
    materials: "Fusion 360 / KeyShot",
    role: "Modelado y render",
    description: "Modelado 3D y renderizado de productos y entornos para presentación a clientes. [COMPLETAR]",
    cover: "",
    images: ["", "", ""]
  },
  {
    slug: "gringo",
    title: "Proyecto Gringo",
    year: "2023",
    client: "Gringo SRL",
    materials: "[COMPLETAR]",
    role: "Diseño industrial",
    description: "[COMPLETAR] Descripción del proyecto, el problema que resolvía y el resultado.",
    cover: "",
    images: ["", ""]
  },
  {
    slug: "impresion-3d",
    title: "Objetos impresos en 3D",
    year: "2017 — hoy",
    client: "Munin & Hugin",
    materials: "Impresión 3D",
    role: "Diseño y fabricación",
    description: "[COMPLETAR] Objetos diseñados y fabricados con impresión 3D en el estudio propio.",
    cover: "",
    images: ["", ""]
  },
  {
    slug: "proyecto-academico",
    title: "Proyecto académico",
    year: "[AÑO]",
    client: "FADU — UBA",
    materials: "[COMPLETAR]",
    role: "Diseño industrial",
    description: "[COMPLETAR] Proyecto de la carrera de Diseño Industrial.",
    cover: "",
    images: ["", ""]
  }
];

window.CONTACT = {
  name: "Joaquín Francisco Santurio",
  email: "Joaquinfsanturio@gmail.com",
  linkedin: "https://www.linkedin.com/in/joaquin-santurio-01ba2a137/",
  instagram: "https://instagram.com/JoacoSanturio",
  behance: "https://www.behance.net/joaquinfsabe4f"
};
