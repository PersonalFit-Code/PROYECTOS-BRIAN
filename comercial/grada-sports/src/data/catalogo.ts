/**
 * ARCHIVO GENERADO por scripts/generar_datos.py. No lo edites a mano: cambia el script y vuelve a
 * ejecutarlo. Sale del catálogo real de Grada Sports (4043 productos); aquí va una
 * selección de 96 para la demo. No hay precios: Grada trabaja con presupuesto.
 */
export interface Imagen {
  src: string;
  ancho: number;
  alto: number;
}

export type SeccionSlug = "fitness" | "deportes" | "gimnasia" | "instalaciones" | "entrenamiento" | "psicomotricidad" | "ocio-y-recreo";

export interface Grupo {
  slug: string;
  nombre: string;
  /** Hay algún producto de este grupo en la selección de la demo. */
  enDemo: boolean;
}

export interface Seccion {
  slug: SeccionSlug;
  nombre: string;
  descripcion: string;
  imagen: Imagen;
  /** Productos que tiene esta sección en el catálogo completo de Grada. */
  total: number;
  grupos: Grupo[];
}

export interface Producto {
  slug: string;
  id: string;
  nombre: string;
  seccion: SeccionSlug;
  grupo: string;
  subgrupo: string;
  marca?: string;
  resumen: string;
  parrafos: string[];
  puntos: string[];
  especificaciones: [string, string][];
  variantes?: { cabeceras: string[]; filas: string[][] };
  mini: Imagen;
  foto?: Imagen;
  /** Material con el que se equipa un box o gimnasio funcional. */
  box?: boolean;
  /** Sale en el carrusel de la portada. */
  destacado?: boolean;
}

export const TOTAL_CATALOGO = 4043;

export const PRECIO = "Precio bajo consulta";

export const ESCENAS: Record<"hero1" | "hero2" | "hero3", Imagen> = {"hero1": {"src": "/escenas/hero1.webp", "ancho": 800, "alto": 800}, "hero2": {"src": "/escenas/hero2.webp", "ancho": 680, "alto": 680}, "hero3": {"src": "/escenas/hero3.webp", "ancho": 680, "alto": 510}};

export const SECCIONES: Seccion[] = [
  {
    "slug": "fitness",
    "nombre": "Fitness",
    "descripcion": "Cardio, musculación, peso libre y entrenamiento funcional para boxes, gimnasios y salas.",
    "imagen": {
      "src": "/escenas/fitness.webp",
      "ancho": 800,
      "alto": 800
    },
    "total": 848,
    "grupos": [
      {
        "slug": "cardio",
        "nombre": "Cardio",
        "enDemo": true
      },
      {
        "slug": "musculacion",
        "nombre": "Musculación",
        "enDemo": true
      },
      {
        "slug": "peso-libre",
        "nombre": "Peso libre",
        "enDemo": true
      },
      {
        "slug": "funcional",
        "nombre": "Entrenamiento funcional",
        "enDemo": true
      },
      {
        "slug": "clases",
        "nombre": "Clases colectivas",
        "enDemo": false
      },
      {
        "slug": "recuperacion",
        "nombre": "Recuperación y fisio",
        "enDemo": false
      },
      {
        "slug": "contacto",
        "nombre": "Boxeo y contacto",
        "enDemo": false
      },
      {
        "slug": "suelos",
        "nombre": "Suelos deportivos",
        "enDemo": true
      },
      {
        "slug": "almacenaje",
        "nombre": "Almacenaje",
        "enDemo": true
      },
      {
        "slug": "evaluacion",
        "nombre": "Evaluación corporal",
        "enDemo": false
      }
    ]
  },
  {
    "slug": "deportes",
    "nombre": "Deportes",
    "descripcion": "Material para deportes de equipo, raqueta, atletismo, natación y actividades al aire libre.",
    "imagen": {
      "src": "/escenas/deportes.webp",
      "ancho": 510,
      "alto": 680
    },
    "total": 1759,
    "grupos": [
      {
        "slug": "equipo",
        "nombre": "Equipo",
        "enDemo": true
      },
      {
        "slug": "individuales",
        "nombre": "Individuales",
        "enDemo": true
      },
      {
        "slug": "raqueta",
        "nombre": "Raqueta",
        "enDemo": true
      },
      {
        "slug": "equipamiento-deportivo",
        "nombre": "Equipamiento Deportivo",
        "enDemo": true
      },
      {
        "slug": "outdoor",
        "nombre": "Outdoor",
        "enDemo": true
      },
      {
        "slug": "acuaticos",
        "nombre": "Acuáticos",
        "enDemo": true
      },
      {
        "slug": "diversos",
        "nombre": "Diversos",
        "enDemo": true
      }
    ]
  },
  {
    "slug": "gimnasia",
    "nombre": "Gimnasia",
    "descripcion": "Colchonetas, quitamiedos, aparatos y trampolines para gimnasia artística y rítmica.",
    "imagen": {
      "src": "/escenas/gimnasia.webp",
      "ancho": 656,
      "alto": 680
    },
    "total": 152,
    "grupos": [
      {
        "slug": "colchonetas-y-quitamiedos",
        "nombre": "Colchonetas y Quitamiedos",
        "enDemo": true
      },
      {
        "slug": "aparatos",
        "nombre": "Aparatos",
        "enDemo": true
      },
      {
        "slug": "gimnasia-en-trampolin",
        "nombre": "Gimnasia en Trampolín",
        "enDemo": true
      },
      {
        "slug": "gimnasia-infantil",
        "nombre": "Gimnasia Infantil",
        "enDemo": true
      },
      {
        "slug": "gimnasia-ritmica",
        "nombre": "Gimnasia Rítmica",
        "enDemo": true
      },
      {
        "slug": "material-de-entrenamiento-de-gimnasio",
        "nombre": "Material de Entrenamiento de Gimnasio",
        "enDemo": true
      }
    ]
  },
  {
    "slug": "instalaciones",
    "nombre": "Instalaciones",
    "descripcion": "Porterías, redes, canastas, postes, marcadores, banquillos y vestuarios.",
    "imagen": {
      "src": "/escenas/instalaciones.webp",
      "ancho": 680,
      "alto": 680
    },
    "total": 483,
    "grupos": [
      {
        "slug": "redes",
        "nombre": "Redes",
        "enDemo": true
      },
      {
        "slug": "suelos",
        "nombre": "Suelos",
        "enDemo": false
      },
      {
        "slug": "porterias",
        "nombre": "Porterías",
        "enDemo": true
      },
      {
        "slug": "mesas-postes-y-banquillo-de-jugadores",
        "nombre": "Mesas, Postes y Banquillo de Jugadores",
        "enDemo": true
      },
      {
        "slug": "banos",
        "nombre": "Vestuarios",
        "enDemo": true
      },
      {
        "slug": "estadio",
        "nombre": "Estadio",
        "enDemo": true
      },
      {
        "slug": "marcadores-y-sonido",
        "nombre": "Marcadores y Sonido",
        "enDemo": true
      },
      {
        "slug": "muebles",
        "nombre": "Muebles",
        "enDemo": true
      },
      {
        "slug": "almacenamiento",
        "nombre": "Almacenamiento",
        "enDemo": true
      }
    ]
  },
  {
    "slug": "entrenamiento",
    "nombre": "Entrenamiento",
    "descripcion": "Conos, vallas, escaleras de agilidad, pizarras y material para entrenar equipos.",
    "imagen": {
      "src": "/escenas/entrenamiento.webp",
      "ancho": 680,
      "alto": 680
    },
    "total": 421,
    "grupos": [
      {
        "slug": "material-de-entrenamiento",
        "nombre": "Material de entrenamiento",
        "enDemo": true
      },
      {
        "slug": "entrenamiento-deportivo",
        "nombre": "Entrenamiento Deportivo",
        "enDemo": true
      }
    ]
  },
  {
    "slug": "psicomotricidad",
    "nombre": "Psicomotricidad",
    "descripcion": "Figuras de espuma, kits y juegos para psicomotricidad y educación viaria.",
    "imagen": {
      "src": "/escenas/psicomotricidad.webp",
      "ancho": 680,
      "alto": 680
    },
    "total": 211,
    "grupos": [
      {
        "slug": "educacion-psicomotora",
        "nombre": "Educación Psicomotora",
        "enDemo": true
      },
      {
        "slug": "educacion-viaria",
        "nombre": "Educación Viaria",
        "enDemo": true
      }
    ]
  },
  {
    "slug": "ocio-y-recreo",
    "nombre": "Ocio y recreo",
    "descripcion": "Juegos alternativos, tradicionales y de mesa para patios, campamentos y centros.",
    "imagen": {
      "src": "/escenas/ocio-y-recreo.webp",
      "ancho": 680,
      "alto": 680
    },
    "total": 169,
    "grupos": [
      {
        "slug": "juegos-alternativos",
        "nombre": "Juegos Alternativos",
        "enDemo": true
      },
      {
        "slug": "juegos-tradicionales",
        "nombre": "Juegos Tradicionales",
        "enDemo": true
      },
      {
        "slug": "juegos-de-mesa",
        "nombre": "Juegos de Mesa",
        "enDemo": true
      }
    ]
  }
];

export const PRODUCTOS: Producto[] = [
 {
  "slug": "squat-rack-pro",
  "id": "tg1068",
  "nombre": "Squat Rack Pro",
  "seccion": "fitness",
  "grupo": "musculacion",
  "subgrupo": "Racks, rigs y jaulas",
  "resumen": "El Squat Rack Pro es una estación profesional de entrenamiento de fuerza diseñada para gimnasios, boxes de entrenamiento funcional y estudios de entrenamiento personal.",
  "mini": {
   "src": "/catalogo/mini/tg1068.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "El Squat Rack Pro es una estación profesional de entrenamiento de fuerza diseñada para gimnasios, boxes de entrenamiento funcional y estudios de entrenamiento personal. Su estructura robusta y su reducida ocupación del suelo permiten combinar ejercicios con peso libre, calistenia y movimientos rotacionales en una misma estación.",
   "Fabricado con una estructura tubular cuadrada de acero de 7,5×7,5cm y un peso total de 70kg, este rack está diseñado para ofrecer estabilidad durante los entrenamientos con cargas elevadas. Las perforaciones verticales permiten ajustar la altura de los soportes J-Cups y de los brazos de seguridad Spotter Arms.",
   "Ambos accesorios incorporan protección de goma para ayudar a conservar el acabado y el moleteado de las barras. En la parte superior, incorpora una barra para realizar pull-ups y muscle-ups. En la base, cuenta con un accesorio Landmine articulado para ejercicios rotacionales del tronco, remos en T y presses angulados con barra olímpica.",
   "Los soportes traseros permiten almacenar los discos de peso y mantener la zona de entrenamiento organizada. J-Cups y Spotter. Accesorio.",
   "Diámetro de encaje de los J-Cups y Spotter."
  ],
  "puntos": [
   "Estructura tubular de 7,5×7,5cm: construcción robusta de acero con un peso total de 70kg",
   "Arms incluidos: soportes para la barra y brazos de seguridad con protección de goma",
   "Barra superior para calistenia: permite realizar ejercicios como pull-ups y muscle-ups",
   "Landmine articulado: permite realizar ejercicios rotacionales, remos en T y presses angulados con barra olímpica",
   "Almacenamiento de discos: soportes traseros para organizar los discos de peso",
   "Ajuste de altura: perforaciones con un diámetro de encaje de 17mm para colocar los J-Cups y los Spotter Arms",
   "Dimensiones versátiles: 132cm de profundidad y una anchura de 125cm sin los soportes para discos y de 170cm con ellos",
   "Estructura tubular cuadrada: 7,5×7,5cm",
   "Arms: 17mm",
   "Accesorios incluidos: conjunto de J-Cups, conjunto de Spotter Arms y manguito articulado Landmine",
   "Profundidad: 132cm",
   "Anchura sin soportes para discos: 125cm",
   "Anchura con soportes para discos: 170cm",
   "Altura total: 220cm",
   "Peso total de la estructura: 70kg",
   "Nota: la barra y los discos de peso no están incluidos"
  ],
  "especificaciones": [
   [
    "Barra superior para calistenia",
    "permite realizar ejercicios como pull-ups y muscle-ups.Accesorio"
   ],
   [
    "Nota",
    "la barra y los discos de peso no están incluidos"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1068.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true,
  "destacado": true
 },
 {
  "slug": "barra-olimpica-power-training",
  "id": "tg210",
  "nombre": "Barra Olímpica Power Training",
  "seccion": "fitness",
  "grupo": "peso-libre",
  "subgrupo": "Barras",
  "resumen": "La Barra Olímpica Power Training es una barra de musculación de gama media diseñada para ofrecer resistencia, durabilidad y versatilidad durante los ejercicios de entrenamiento de fuerza.",
  "mini": {
   "src": "/catalogo/mini/tg210.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "La Barra Olímpica Power Training es una barra de musculación de gama media diseñada para ofrecer resistencia, durabilidad y versatilidad durante los ejercicios de entrenamiento de fuerza. Es una opción adecuada para gimnasios domésticos y estudios de entrenamiento personal, permitiendo realizar diferentes ejercicios de musculación con peso libre.",
   "Fabricada en acero de alta resistencia, con aproximadamente 180.000 PSI, esta barra está diseñada para soportar cargas de hasta 300kg. Su estructura completamente cromada proporciona un acabado cuidado y protección de la superficie. La zona de agarre incorpora ranuras y moleteado, que contribuyen a conseguir una sujeción firme durante los ejercicios.",
   "Las mangas no incorporan rodamientos, una característica importante que conviene tener en cuenta al elegir la barra según el tipo de entrenamiento. La Barra Olímpica Power Training está disponible en tres longitudes: 153cm, 183cm y 220cm, con diferentes pesos, diámetros de agarre y zonas de carga.",
   "Esta variedad permite elegir la configuración que mejor se adapte al espacio disponible y a las necesidades de entrenamiento. Para conservar el acabado y evitar la oxidación, se recomienda utilizarla en espacios interiores y limpiarla con un paño seco. No se recomienda su uso en exteriores, ya que existe riesgo de oxidación.",
   "Las barras deben limpiarse con un paño seco."
  ],
  "puntos": [
   "Elevada resistencia estructural: fabricada en acero con aproximadamente 180.000 PSI, soporta una carga máxima de 300kg, siendo adecuada para diferentes ejercicios de musculación",
   "Acabado totalmente cromado: el revestimiento cromado proporciona protección de la superficie y un acabado estético cuidado",
   "Tres longitudes disponibles: disponible en versiones de 153cm, 183cm y 220cm, con diferentes dimensiones y pesos para adaptarse a distintas necesidades de entrenamiento",
   "Zona de agarre moleteada: las ranuras y el moleteado contribuyen a proporcionar una sujeción firme y segura durante los ejercicios",
   "Versatilidad de uso: indicada para gimnasios domésticos y estudios de entrenamiento personal, adaptándose a diferentes espacios de entrenamiento",
   "Construcción sin rodamientos: las mangas no incorporan rodamientos, una característica que diferencia esta barra de los modelos equipados con sistemas de rodamientos",
   "Gama: Media",
   "Material: Acero de alta resistencia",
   "Resistencia del acero: Aproximadamente 180.000 PSI",
   "Capacidad máxima de carga: 300kg",
   "Acabado: Cromado integral",
   "Mecanismo de las mangas: Sin rodamientos",
   "Largo: 153cm | Diámetro del mango: 25mm | Área de carga: 25cm | Área del mango: 97cm | Peso: 13kg",
   "Largo: 183cm | Diámetro del mango: 30mm | Área de carga: 32cm | Área del mango: 112cm | Peso: 15kg",
   "Largo: 220cm | Diámetro del mango: 30mm | Área de carga: 39cm | Área del mango: 134cm | Peso: 18kg"
  ],
  "especificaciones": [
   [
    "Gama",
    "Media"
   ],
   [
    "Material",
    "Acero de alta resistencia"
   ],
   [
    "Capacidad máxima de carga",
    "300kg"
   ],
   [
    "Acabado",
    "Cromado integral"
   ],
   [
    "Mecanismo de las mangas",
    "Sin rodamientos"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg210.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true,
  "destacado": true
 },
 {
  "slug": "disco-olimpico-bumper-negro",
  "id": "tg233",
  "nombre": "Disco Olímpico Bumper Negro",
  "seccion": "fitness",
  "grupo": "peso-libre",
  "subgrupo": "Discos",
  "resumen": "El Disco Olímpico Bumper Negro es un disco de musculación fabricado en caucho de alta resistencia, diseñado para halterofilia, entrenamiento funcional, Cross Training y musculación.",
  "mini": {
   "src": "/catalogo/mini/tg233.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "El Disco Olímpico Bumper Negro es un disco de musculación fabricado en caucho de alta resistencia, diseñado para halterofilia, entrenamiento funcional, Cross Training y musculación. Preparado para soportar sesiones de entrenamiento exigentes, combina una estructura robusta de caucho negro con un anillo metálico central reforzado, garantizando la compatibilidad con barras olímpicas de 50mm.",
   "Su composición de caucho ayuda a amortiguar el impacto al entrar en contacto con el suelo, contribuyendo a reducir el ruido y el desgaste del pavimento durante los entrenamientos. Disponible en 5kg, 10kg, 15kg, 20kg y 25kg, presenta un diámetro exterior uniforme de 45cm en todas las versiones.",
   "Los modelos de 10kg a 25kg tienen una dureza Shore de 90, mientras que el modelo de 5kg presenta una dureza Shore de 98, proporcionando mayor rigidez para ayudar a evitar deformaciones. Con diferentes grosores según el peso, permite ajustar la carga de entrenamiento manteniendo el mismo diámetro exterior.",
   "Dureza."
  ],
  "puntos": [
   "Resistencia superior a 10.000 caídas: diseñado y probado para soportar impactos repetidos, ofreciendo durabilidad en entrenamientos exigentes de halterofilia y entrenamiento funcional",
   "Caucho negro de alta resistencia: material robusto que ayuda a amortiguar impactos, reducir ruidos y minimizar el desgaste del pavimento",
   "Anillo metálico central reforzado: proporciona una zona de inserción resistente, compatible con barras olímpicas de 50 mm",
   "Diámetro exterior uniforme de 45cm: mantiene la misma dimensión en todas las versiones, independientemente del peso seleccionado",
   "Shore adaptada al peso: dureza de 90 en los modelos de 10kg a 25kg y de 98 en el modelo de 5kg, para una mayor rigidez y resistencia a la deformación",
   "Cinco opciones de peso: disponible en 5kg, 10kg, 15kg, 20kg y 25kg, permitiendo adaptar la carga a la intensidad y los objetivos del entrenamiento",
   "Compatibilidad olímpica: orificio central de 50–51mm, diseñado para su uso con barras olímpicas de 50mm",
   "Categoría: Halterofilia / Entrenamiento Funcional / Musculación",
   "Material: Caucho negro de alta resistencia",
   "Anillo central: Metálico",
   "Resistencia probada: Más de 10.000 caídas",
   "Diámetro exterior: 45cm",
   "Diámetro del orificio central: 50–51mm",
   "Compatibilidad: Barras olímpicas de 50mm",
   "Pesos disponibles: 5kg, 10kg, 15kg, 20kg y 25kg",
   "Shore: 90 (10kg a 25kg) | 98 (5kg)",
   "Grosor - 5kg: 23mm | 10kg: 40mm | 15kg: 57mm | 20kg: 72mm | 25kg: 86mm",
   "Color: Negro"
  ],
  "especificaciones": [
   [
    "Categoría",
    "Halterofilia / Entrenamiento Funcional / Musculación"
   ],
   [
    "Material",
    "Caucho negro de alta resistencia"
   ],
   [
    "Anillo central",
    "Metálico"
   ],
   [
    "Resistencia probada",
    "Más de 10.000 caídas"
   ],
   [
    "Diámetro exterior",
    "45cm"
   ],
   [
    "Diámetro del orificio central",
    "50–51mm"
   ],
   [
    "Compatibilidad",
    "Barras olímpicas de 50mm"
   ],
   [
    "Pesos disponibles",
    "5kg, 10kg, 15kg, 20kg y 25kg"
   ],
   [
    "Shore",
    "90 (10kg a 25kg) | 98 (5kg)"
   ],
   [
    "Color",
    "Negro"
   ],
   [
    "Unidad de venta",
    "Precio por unidad"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg233.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true,
  "destacado": true
 },
 {
  "slug": "kettlebell-ajustable",
  "id": "js0024302",
  "nombre": "Kettlebell Ajustable",
  "seccion": "fitness",
  "grupo": "peso-libre",
  "subgrupo": "Kettlebells",
  "resumen": "Kettlebell regulable compuesto por cuatro discos de arena de diferentes peso (2uds de 1,5kg y 2uds de 2,5kg).",
  "mini": {
   "src": "/catalogo/mini/js0024302.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Kettlebell regulable compuesto por cuatro discos de arena de diferentes peso (2uds de 1,5kg y 2uds de 2,5kg). Cuenta con asa adaptable y cómoda para regular su peso. Para ejercicios de musculación como sentadillas, abdominales o levantamiento turco.",
   "Posibilidad de trabajar con los discos de forma libre."
  ],
  "puntos": [
   "Peso máximo total: 9kg",
   "Peso: 10kg"
  ],
  "especificaciones": [
   [
    "Peso máximo total",
    "9kg"
   ],
   [
    "Packaging",
    "27x27x22cm"
   ],
   [
    "Peso",
    "10kg"
   ],
   [
    "Material",
    "Arena Nylon Poliéster"
   ],
   [
    "Deporte",
    "Fitness"
   ],
   [
    "Nivel de habilidad",
    "Intermedio"
   ],
   [
    "Uso",
    "Individual"
   ],
   [
    "País de origen",
    "China"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Peso",
    "Ancho",
    "Alto",
    "Profundo"
   ],
   "filas": [
    [
     "10kg",
     "22cm",
     "27cm",
     "27cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js0024302.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true,
  "destacado": true
 },
 {
  "slug": "glute-plyo-box",
  "id": "tg2393",
  "nombre": "Glute Plyo Box",
  "seccion": "fitness",
  "grupo": "funcional",
  "subgrupo": "Cajones y pliometría",
  "resumen": "El Glute Plyo Box es un equipo de entrenamiento utilizado principalmente para ejercicios de fortalecimiento muscular, potencia y explosión, especialmente en la zona de los glúteos y las piernas.",
  "mini": {
   "src": "/catalogo/mini/tg2393.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "El Glute Plyo Box es un equipo de entrenamiento utilizado principalmente para ejercicios de fortalecimiento muscular, potencia y explosión, especialmente en la zona de los glúteos y las piernas. Inicialmente fue diseñado para trabajar toda la parte inferior del cuerpo, pero debido a su versatilidad es posible entrenar la parte superior.",
   "Lona antideslizante para evitar resbalones durante los ejercicios. El GPB incluye cuatro anillas en la parte inferior para sujetar bandas o elásticos para entrenar pecho, espalda, bíceps o tríceps. Dimensiones.",
   "Pequeña. Grande."
  ],
  "puntos": [
   "Largo: 60cm",
   "Anchura: 55cm",
   "Altura: 36,5/27,5cm",
   "Largo: 75cm",
   "Anchura: 75cm",
   "Altura: 45/32cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "60cm"
   ],
   [
    "Anchura",
    "55cm"
   ],
   [
    "Altura",
    "36,5/27,5cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2393.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "slam-ball",
  "id": "tg226",
  "nombre": "Slam Ball",
  "seccion": "fitness",
  "grupo": "funcional",
  "subgrupo": "Balones medicinales y wall balls",
  "resumen": "Excelente opción para el acondicionamiento y fortalecimiento muscular.",
  "mini": {
   "src": "/catalogo/mini/tg226.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Excelente opción para el acondicionamiento y fortalecimiento muscular. Esta pelota no rebota debido a la arena que contiene en su interior. Al lanzarla contra el suelo y volver a agarrarla, todos los músculos participarán en un trabajo global.",
   "Diámetro (aproximado)3kg, 4kg, 5kg, 6kg, 7kg, 8kg, 9kg, 10kg: 23cm12kg: 26cm15kg: 27cm18kg, 20kg, 25kg, 30kg: 29cm35kg, 40kg: 33cm."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg226.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "air-rower",
  "id": "tg1132",
  "nombre": "Air Rower",
  "seccion": "fitness",
  "grupo": "cardio",
  "subgrupo": "Remos",
  "resumen": "El Air Rower es una máquina de remo de aire diseñada para realizar entrenamientos cardiovasculares y musculares en el hogar y en estudios de entrenamiento personal.",
  "mini": {
   "src": "/catalogo/mini/tg1132.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "El Air Rower es una máquina de remo de aire diseñada para realizar entrenamientos cardiovasculares y musculares en el hogar y en estudios de entrenamiento personal. Su sistema de resistencia aerodinámica adapta la carga al esfuerzo del usuario: cuanto mayor sea la fuerza aplicada en la tirada, mayor será la resistencia generada.",
   "Con 10 niveles de resistencia regulables, permite ajustar la intensidad del entrenamiento con transiciones suaves entre niveles. La transmisión por cadena de acero inoxidable y el monocarril de aluminio anodizado contribuyen a una tracción duradera y a un deslizamiento fluido del asiento.",
   "Los apoyos para los pies ajustables y la consola LCD completan una solución práctica para el entrenamiento personalizado. Antes de seleccionar esta opción, confirme a continuación las dimensiones de los productos montados."
  ],
  "puntos": [
   "Resistencia aerodinámica adaptativa: la rueda de aire ajusta la resistencia según la fuerza aplicada en cada tirada.10 niveles de resistencia: permite regular la intensidad con transiciones suaves entre niveles",
   "Cadena de acero inoxidable: sistema de transmisión diseñado para un uso duradero",
   "Monocarril de aluminio anodizado: favorece un deslizamiento fluido del asiento durante el movimiento",
   "Apoyos para los pies ajustables: plataformas con correas de fibra para adaptar la sujeción de los pies",
   "Consola LCD: permite consultar métricas como distancia, calorías y frecuencia cardíaca, además de utilizar programas por objetivos",
   "Estructura plegable: permite guardar la máquina en posición vertical para ahorrar espacio",
   "Uso doméstico y entrenamiento personal: diseñado exclusivamente para hogares y estudios de entrenamiento personal",
   "Uso previsto: exclusivamente doméstico y/o para estudios de entrenamiento personal",
   "Tipo de resistencia: aerodinámica, mediante aire",
   "Niveles de resistencia: 10, con transición suave",
   "Transmisión: cadena de acero inoxidable",
   "Carril: monocarril de aluminio anodizado",
   "Monitor/Consola: pantalla digital LCD con indicación de distancia, calorías y frecuencia cardíaca, y programas por objetivos",
   "Ajuste de los pies: apoyos regulables con correas de fibra",
   "Almacenamiento: estructura plegable en vertical para ahorrar espacio",
   "Nota #1: Cuando no esté utilizando el remo, el volante debe ser colocado en la ranura de descanso, ya que esto permite que la cadena no se tense, lo que causará menos desgaste en la cadena",
   "Nota #2: La cadena del remo debe ser lubricada regularmente para garantizar el buen funcionamiento del equipo",
   "Nota #3: Si opta por el servicio de montaje \"Entregado montado a nivel del suelo\", los productos se enviarán totalmente montados, a excepción del Air Rower y el Air Ski, que tendrán un componente sin montar"
  ],
  "especificaciones": [
   [
    "Uso previsto",
    "exclusivamente doméstico y/o para estudios de entrenamiento personal"
   ],
   [
    "Tipo de resistencia",
    "aerodinámica, mediante aire"
   ],
   [
    "Niveles de resistencia",
    "10, con transición suave"
   ],
   [
    "Transmisión",
    "cadena de acero inoxidable"
   ],
   [
    "Carril",
    "monocarril de aluminio anodizado"
   ],
   [
    "Ajuste de los pies",
    "apoyos regulables con correas de fibra"
   ],
   [
    "Almacenamiento",
    "estructura plegable en vertical para ahorrar espacio"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1132.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "air-bike",
  "id": "tg1090",
  "nombre": "Air Bike",
  "seccion": "fitness",
  "grupo": "cardio",
  "subgrupo": "Bicis de aire",
  "resumen": "La Air Bike es una bicicleta de entrenamiento cardiovascular diseñada exclusivamente para uso doméstico y estudios de entrenamiento personal.",
  "mini": {
   "src": "/catalogo/mini/tg1090.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "La Air Bike es una bicicleta de entrenamiento cardiovascular diseñada exclusivamente para uso doméstico y estudios de entrenamiento personal. Gracias al movimiento sincronizado de brazos y piernas, permite realizar un entrenamiento cardiovascular y muscular de cuerpo completo, con una intensidad adaptable al esfuerzo del usuario.",
   "Su sistema de resistencia aerodinámica adaptativa utiliza una rueda de ventilador que ajusta la carga según la velocidad y la fuerza aplicadas. Cuanto más rápido y con más fuerza pedalea y empuja los agarres el usuario, mayor es la resistencia generada, lo que permite variar dinámicamente la intensidad durante la sesión.",
   "El asiento acolchado se regula vertical y horizontalmente para adaptar la posición de entrenamiento a cada usuario. La consola LCD permite consultar métricas como distancia, calorías y tiempo, además de incluir programas orientados a objetivos. También incorpora un soporte para botella de agua y ruedas delanteras para facilitar el desplazamiento.",
   "Antes de seleccionar esta opción, confirme a continuación las dimensiones de los productos montados."
  ],
  "puntos": [
   "Entrenamiento integral sincronizado: trabaja simultáneamente el tren superior e inferior para un ejercicio cardiovascular y muscular completo",
   "Resistencia aerodinámica adaptativa: la rueda de ventilador ajusta la resistencia según la velocidad y la fuerza aplicadas",
   "Asiento acolchado regulable: ajuste vertical y horizontal para adaptar la posición de entrenamiento al usuario",
   "Consola LCD por objetivos: permite consultar distancia, calorías y tiempo, con programas orientados a metas",
   "Entrenamiento interválico: permite realizar sesiones con variaciones de intensidad y programas por objetivos",
   "Soporte para botella integrado: mantiene la botella de agua al alcance durante el ejercicio",
   "Ruedas delanteras de transporte: facilitan el desplazamiento de la bicicleta cuando es necesario",
   "Diseñada para hogares y estudios: indicada exclusivamente para entornos domésticos y estudios de entrenamiento personal",
   "Uso previsto: exclusivamente doméstico y/o para estudios de entrenamiento personal",
   "Tipo de resistencia: aerodinámica, mediante rueda de ventilador adaptativa",
   "Mecánica de brazos y pedales: movimiento sincronizado de brazos y piernas",
   "Ajuste del asiento: acolchado, regulable vertical y horizontalmente",
   "Monitor/Consola: pantalla digital LCD con métricas de distancia, calorías y tiempo, y programas orientados a objetivos",
   "Accesorios integrados: soporte para botella de agua y ruedas delanteras de transporte",
   "Nota #1: Si opta por el servicio de montaje \"Entregado montado a nivel del suelo\", los productos se enviarán totalmente montados, a excepción del Air Rower y el Air Ski, que tendrán un componente sin montar"
  ],
  "especificaciones": [
   [
    "Uso previsto",
    "exclusivamente doméstico y/o para estudios de entrenamiento personal"
   ],
   [
    "Tipo de resistencia",
    "aerodinámica, mediante rueda de ventilador adaptativa"
   ],
   [
    "Mecánica de brazos y pedales",
    "movimiento sincronizado de brazos y piernas"
   ],
   [
    "Ajuste del asiento",
    "acolchado, regulable vertical y horizontalmente"
   ],
   [
    "Accesorios integrados",
    "soporte para botella de agua y ruedas delanteras de transporte"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1090.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "barra-mancuerna-30-mm",
  "id": "tg951",
  "nombre": "Barra-Mancuerna (30 mm)",
  "seccion": "fitness",
  "grupo": "peso-libre",
  "subgrupo": "Mancuernas",
  "resumen": "Pequeña barra metálica con mango revestido de 40cm.",
  "mini": {
   "src": "/catalogo/mini/tg951.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Pequeña barra metálica con mango revestido de 40cm. Para discos con aro de 30mm. Permite realizar mancuernas de diferente peso utilizando discos de distintos pesos.",
   "Incluye dos muelles de seguridad."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg951.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "barra-dominadas-blanca",
  "id": "js0509060",
  "nombre": "Barra Dominadas Blanca",
  "seccion": "fitness",
  "grupo": "funcional",
  "subgrupo": "Anillas, paralelas y suspensión",
  "resumen": "FABRICACION NACIONAL Sección de la barra: 30mm.",
  "mini": {
   "src": "/catalogo/mini/js0509060.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [],
  "puntos": [
   "FABRICACION NACIONAL Sección de la barra: 30mm"
  ],
  "especificaciones": [
   [
    "Sección de la barra",
    "30mm"
   ],
   [
    "Material",
    "Metálico"
   ],
   [
    "Deporte",
    "Fitness"
   ],
   [
    "Nivel de habilidad",
    "Iniciación"
   ],
   [
    "Uso",
    "Individual"
   ],
   [
    "Tipo de producto",
    "Barra"
   ],
   [
    "País de origen",
    "Spain"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Peso",
    "Ancho",
    "Alto",
    "Profundo"
   ],
   "filas": [
    [
     "0kg",
     "40cm",
     "50cm",
     "117cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js0509060.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "gancho-de-pared-para-cuerdas-de-entrenamiento",
  "id": "tg1077",
  "nombre": "Gancho de Pared para Cuerdas de Entrenamiento",
  "seccion": "fitness",
  "grupo": "funcional",
  "subgrupo": "Trineos y accesorios",
  "resumen": "Accesorio de pared para cuerdas de entrenamiento.",
  "mini": {
   "src": "/catalogo/mini/tg1077.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Accesorio de pared para cuerdas de entrenamiento."
  ],
  "puntos": [
   "Dimensiones: Largo: 30cm | Ancho: 5cm | Ancho de la media luna: 13cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "30cm |"
   ],
   [
    "Ancho",
    "5cm |"
   ],
   [
    "Ancho de la media luna",
    "13cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1077.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "rodillos-de-caucho",
  "id": "tg361",
  "nombre": "Rodillos de Caucho",
  "seccion": "fitness",
  "grupo": "suelos",
  "subgrupo": "Suelos de caucho",
  "resumen": "Suelo en rollo de caucho para zonas de fitness.",
  "mini": {
   "src": "/catalogo/mini/tg361.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Suelo en rollo de caucho para zonas de fitness. Ideal para zonas de cross-training, zonas de pesas libres, zonas de entrenamiento funcional o incluso para uso doméstico. Clasificación R9 para suelos antideslizantes y clasificación C para zonas húmedas (la clasificación varía de A a C, siendo C la best).",
   "Clasificación CE (cumple con la norma EN 13893. Sólo vendemos rollos con las medidas indicadas. No se recomienda la exposición directa al sol."
  ],
  "puntos": [
   "Suelo antideslizante y con la norma EN 13501-1",
   "Ignífugo)",
   "Nota: Las fotografías mostradas son de un rollo de 4 mm de espesor"
  ],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg361.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "banco-ajustable",
  "id": "tg1029",
  "nombre": "Banco Ajustable",
  "seccion": "fitness",
  "grupo": "peso-libre",
  "subgrupo": "Bancos",
  "resumen": "El Banco Ajustable es un equipo de musculación versátil, diseñado para uso doméstico y semiprofesional.",
  "mini": {
   "src": "/catalogo/mini/tg1029.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "El Banco Ajustable es un equipo de musculación versátil, diseñado para uso doméstico y semiprofesional. Su robusta estructura de hierro negro mate proporciona estabilidad y un soporte fiable para una amplia variedad de ejercicios de fuerza con pesos libres. El sistema de doble regulación del respaldo y el asiento permite seleccionar posiciones planas, inclinadas y declinadas, facilitando el trabajo de diferentes grupos musculares desde distintos ángulos.",
   "El acolchado de 7cm de grosor ofrece una superficie cómoda y firme durante el entrenamiento. Para facilitar su desplazamiento, incorpora dos ruedas en uno de sus extremos y un asa frontal que permite levantar y transportar el banco con facilidad. Con una capacidad máxima de 300kg por usuario, es una opción práctica para gimnasios domésticos y estudios de entrenamiento personal."
  ],
  "puntos": [
   "Uso doméstico y semiprofesional: adecuado para gimnasios en casa, estudios de entrenamiento personal y centros deportivos",
   "Doble regulación del respaldo y el asiento: permite seleccionar posiciones planas, inclinadas y declinadas para variar los ángulos de trabajo",
   "Estructura robusta de hierro: acabado negro mate que proporciona estabilidad durante el entrenamiento",
   "Acolchado ergonómico de 7cm: ofrece comodidad y un soporte firme durante los ejercicios",
   "Fácil desplazamiento: dos ruedas integradas y un asa frontal facilitan levantar y mover el banco",
   "Capacidad máxima de 300kg: admite usuarios de hasta el peso máximo indicado",
   "Uso: Doméstico o semiprofesional",
   "Estructura: Hierro negro mate",
   "Regulación: Respaldo y asiento ajustables",
   "Posiciones: Plana, inclinada y declinada",
   "Movilidad: Dos ruedas integradas y asa frontal",
   "Longitud total: 140cm",
   "Anchura total: 55cm",
   "Altura del banco: 42cm",
   "Dimensiones del acolchado: 125×28×7cm",
   "Peso del equipo: 25kg",
   "Peso máximo por usuario: 300kg"
  ],
  "especificaciones": [
   [
    "Uso",
    "Doméstico o semiprofesional"
   ],
   [
    "Estructura",
    "Hierro negro mate"
   ],
   [
    "Regulación",
    "Respaldo y asiento ajustables"
   ],
   [
    "Posiciones",
    "Plana, inclinada y declinada"
   ],
   [
    "Movilidad",
    "Dos ruedas integradas y asa frontal"
   ],
   [
    "Longitud total",
    "140cm"
   ],
   [
    "Anchura total",
    "55cm"
   ],
   [
    "Altura del banco",
    "42cm"
   ],
   [
    "Peso del equipo",
    "25kg"
   ],
   [
    "Peso máximo por usuario",
    "300kg"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1029.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "cuerda-entrenamiento-funcional-con-gancho-en-el-extremo",
  "id": "js24149",
  "nombre": "Cuerda Entrenamiento Funcional con Gancho en el Extremo",
  "seccion": "fitness",
  "grupo": "funcional",
  "subgrupo": "Combas y cuerdas de batida",
  "resumen": "Cuerda de entrenamiento funcional con gancho en uno de los extremos para facilitar su enganche.",
  "mini": {
   "src": "/catalogo/mini/js24149.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Cuerda de entrenamiento funcional con gancho en uno de los extremos para facilitar su enganche. El beneficio del entrenamiento con cuerdas es doble; proporciona un entrenamiento cardiovascular intenso al mismo tiempo que trabaja la fuerza de agarre y la parte superior del cuerpo. (No incluye sistema de fijación, solo el gancho)."
  ],
  "puntos": [],
  "especificaciones": [
   [
    "Deporte",
    "Fitness"
   ],
   [
    "Nivel de habilidad",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "País de origen",
    "China"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Color",
    "Talla",
    "Peso",
    "Ancho",
    "Alto",
    "Profundo"
   ],
   "filas": [
    [
     "NEGRO",
     "9 M",
     "8kg",
     "27cm",
     "30cm",
     "27cm"
    ],
    [
     "NEGRO",
     "12 M",
     "10kg",
     "31cm",
     "32cm",
     "31cm"
    ],
    [
     "NEGRO",
     "15 M",
     "14kg",
     "30cm",
     "38cm",
     "30cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js24149.webp",
   "ancho": 561,
   "alto": 561
  },
  "box": true
 },
 {
  "slug": "air-ski",
  "id": "tg1135",
  "nombre": "Air Ski",
  "seccion": "fitness",
  "grupo": "cardio",
  "subgrupo": "Ski",
  "resumen": "El Air Ski es un ergómetro de esquí diseñado exclusivamente para uso doméstico y estudios de entrenamiento personal.",
  "mini": {
   "src": "/catalogo/mini/tg1135.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "El Air Ski es un ergómetro de esquí diseñado exclusivamente para uso doméstico y estudios de entrenamiento personal. Permite realizar entrenamientos intensivos centrados en el fortalecimiento y acondicionamiento del tren superior, la espalda, los hombros y el core, convirtiéndose en una opción versátil para complementar rutinas de entrenamiento cardiovascular y muscular.",
   "Su sistema de resistencia aerodinámica adaptativa ajusta la carga según la fuerza aplicada en cada tirón. Con 10 niveles de resistencia regulables, permite adaptar la intensidad del ejercicio a distintos objetivos, desde el acondicionamiento cardiovascular hasta el entrenamiento de potencia.",
   "El equipo incluye una plataforma independiente con acabado antideslizante, diseñada para proporcionar estabilidad durante el ejercicio. Las empuñaduras ergonómicas antideslizantes, los cables con poleas de giro fluido y la consola digital retroiluminada completan una solución práctica para entrenar en casa o en un estudio de entrenamiento personal.",
   "Antes de seleccionar esta opción, confirme a continuación las dimensiones de los productos montados."
  ],
  "puntos": [
   "Entrenamiento centrado en el tren superior: trabaja brazos, espalda, hombros y core mediante movimientos de tracción",
   "Resistencia aerodinámica adaptativa: la resistencia aumenta o disminuye según la fuerza aplicada por el usuario.10 niveles de resistencia: permite ajustar la intensidad mediante la regulación mecánica del flujo de aire",
   "Empuñaduras ergonómicas antideslizantes: proporcionan un agarre seguro y cómodo durante el ejercicio",
   "Poleas de giro fluido: facilitan el movimiento de los cables durante cada tirón",
   "Consola digital retroiluminada: permite consultar tiempo, distancia, calorías y frecuencia cardíaca, además de ofrecer programas por objetivos",
   "Plataforma independiente antideslizante: proporciona una base estable para realizar los ejercicios",
   "Movilidad integrada: las ruedas incorporadas en la base facilitan el desplazamiento del equipo",
   "Uso doméstico y entrenamiento personal: diseñado exclusivamente para hogares y estudios de entrenamiento personal",
   "Uso previsto: exclusivamente doméstico y/o para estudios de entrenamiento personal",
   "Tipo de resistencia: aerodinámica, mediante aire",
   "Niveles de resistencia: 10, con regulación mecánica del flujo de aire",
   "Empuñaduras: ergonómicas y antideslizantes",
   "Cables y poleas: sistema de cables con poleas de giro fluido",
   "Monitor/Consola: pantalla digital LCD retroiluminada con indicación de tiempo, distancia, calorías y frecuencia cardíaca, y programas por objetivos",
   "Instalación/Soporte: incluye plataforma independiente de suelo con revestimiento antideslizante",
   "Movilidad: ruedas de transporte integradas en la base de la plataforma",
   "Nota #1: Si opta por el servicio de montaje \"Entregado montado a nivel del suelo\", los productos se enviarán totalmente montados, a excepción del Air Rower y el Air Ski, que tendrán un componente sin montar"
  ],
  "especificaciones": [
   [
    "Uso previsto",
    "exclusivamente doméstico y/o para estudios de entrenamiento personal"
   ],
   [
    "Tipo de resistencia",
    "aerodinámica, mediante aire"
   ],
   [
    "Niveles de resistencia",
    "10, con regulación mecánica del flujo de aire"
   ],
   [
    "Empuñaduras",
    "ergonómicas y antideslizantes"
   ],
   [
    "Cables y poleas",
    "sistema de cables con poleas de giro fluido"
   ],
   [
    "Movilidad",
    "ruedas de transporte integradas en la base de la plataforma"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1135.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "soporte-redondo-para-barras-olimpicas",
  "id": "tg1055",
  "nombre": "Soporte Redondo para Barras Olímpicas",
  "seccion": "fitness",
  "grupo": "almacenaje",
  "subgrupo": "Soportes de barras y discos",
  "resumen": "Soporte para barra olímpica.",
  "mini": {
   "src": "/catalogo/mini/tg1055.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Soporte para barra olímpica. Una gran herramienta para ahorrar espacio. Capacidad para almacenar ocho barras.",
   "Dimensiones."
  ],
  "puntos": [
   "Diámetro: 40cm",
   "Altura: 15cm"
  ],
  "especificaciones": [
   [
    "Diámetro",
    "40cm"
   ],
   [
    "Altura",
    "15cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1055.webp",
   "ancho": 600,
   "alto": 600
  },
  "box": true
 },
 {
  "slug": "lona-textil-padel",
  "id": "jsA005839",
  "nombre": "Lona Textil Pádel",
  "seccion": "deportes",
  "grupo": "raqueta",
  "subgrupo": "Pádel",
  "resumen": "Lona textil publicitaria sublimada a todo color.",
  "mini": {
   "src": "/catalogo/mini/jsA005839.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Lona textil publicitaria sublimada a todo color. Fabricada en tejido 100% poliéster perforado flag mesh. Cuenta con 6 ollados en el perfil de la misma para su colocación con bridas en la verja de la pista de pádel.",
   "Consultar la posibilidad de personalización total de este tipo de producto."
  ],
  "puntos": [
   "Medidas: 1800x900mm"
  ],
  "especificaciones": [
   [
    "Material",
    "100% poliéster"
   ],
   [
    "Deporte",
    "Pádel"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Accesorio"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/jsA005839.webp",
   "ancho": 800,
   "alto": 800
  },
  "destacado": true
 },
 {
  "slug": "tablero-de-baloncesto-metal-modelo-street-120x90-cm",
  "id": "tg667",
  "nombre": "Tablero de Baloncesto Metal Modelo Street 120x90 cm",
  "seccion": "deportes",
  "grupo": "equipo",
  "subgrupo": "Baloncesto",
  "resumen": "Tablero de baloncesto en metal perforado Modelo Street 1,20 x 0,90mt Construcción en chapa de 4mm Apto para exterior (indestructible) Fijación al poste en cualquier punto.",
  "mini": {
   "src": "/catalogo/mini/tg667.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Tablero de baloncesto en metal perforado Modelo Street 1,20 x 0,90mt Construcción en chapa de 4mm Apto para exterior (indestructible) Fijación al poste en cualquier punto."
  ],
  "puntos": [
   "Medida entre agujeros: 12,6cm entre centros (ancho)",
   "Alto entre agujeros: 11cm"
  ],
  "especificaciones": [
   [
    "Medida entre agujeros",
    "12,6cm entre centros (ancho)"
   ],
   [
    "Alto entre agujeros",
    "11cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg667.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "porteria-de-futbol-7-plegable",
  "id": "tg1232",
  "nombre": "Portería de Fútbol 7 Plegable",
  "seccion": "deportes",
  "grupo": "equipo",
  "subgrupo": "Fútbol",
  "resumen": "Construcción en perfil de aluminio reforzado interiormente y con ranura especial para recibir los elementos de fijación de la red.",
  "mini": {
   "src": "/catalogo/mini/tg1232.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Construcción en perfil de aluminio reforzado interiormente y con ranura especial para recibir los elementos de fijación de la red. Frontal desmontable de sección redonda de 120mm. Elementos de fijación de la red de PVC con forma redondeada para evitar lesiones.",
   "Conforme a los requisitos de la norma EN748. No incluye redes (montadas el campo de búsqueda FUTE169. MAIN o FUTE072)."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg1232.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "canasta-de-entrenamiento-y-precision-de-voleibol",
  "id": "tg2648",
  "nombre": "Canasta de Entrenamiento y Precisión de Voleibol",
  "seccion": "deportes",
  "grupo": "equipo",
  "subgrupo": "Voleibol",
  "resumen": "El Cesto de Entrenamiento y Precisión de Voleibol está diseñado para mejorar la precisión, la coordinación y el control técnico de los jugadores durante los entrenamientos de voleibol.",
  "mini": {
   "src": "/catalogo/mini/tg2648.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "El Cesto de Entrenamiento y Precisión de Voleibol está diseñado para mejorar la precisión, la coordinación y el control técnico de los jugadores durante los entrenamientos de voleibol. Ideal para colocadores, atacantes y sacadores, permite practicar colocaciones, saques y ataques mediante ejercicios específicos, contribuyendo a perfeccionar la técnica y la regularidad de los movimientos.",
   "Su estructura tubular metálica robusta, fabricada en hierro reforzado con un acabado protector y bordes redondeados, está diseñada para proporcionar estabilidad durante el uso. La altura regulable entre 2,77 m y 3,37 m y la inclinación ajustable del cesto entre 0° y 90° permiten configurar el equipo para diferentes objetivos de entrenamiento.",
   "El cesto incorpora una red superior de nailon sin nudos y una bolsa inferior de recogida de balones de 99 x 76 cm, que facilita la organización del material y reduce el tiempo dedicado a recoger los balones. Las ruedas giratorias multidireccionales con freno facilitan el desplazamiento y la colocación del equipo, por lo que resulta adecuado para pabellones, gimnasios y otros espacios de entrenamiento interiores o exteriores.",
   "Altura e Inclinación Regulables — Altura ajustable entre 2,77 m y 3,37 m e inclinación del cesto entre 0° y 90°, para variar la configuración de los ejercicios de precisión. Estructura Metálica Robusta — Construcción de hierro reforzado con pintura protectora y bordes redondeados, diseñada para proporcionar estabilidad y mayor seguridad durante el entrenamiento.",
   "Red y Bolsa de Recogida Integrada — Red superior de nailon sin nudos y bolsa inferior de 99 x 76 cm para retener los balones y facilitar su recogida después de los ejercicios. Ruedas con Sistema de Freno — Ruedas giratorias multidireccionales que facilitan el desplazamiento y la colocación del equipo, con un sistema de bloqueo para mejorar la estabilidad cuando está parado.",
   "Altura del Cesto — Ajustable entre 2,77 m y 3,37 m. Puntos de Regulación de Altura. Indicados — 2,97 m y 3,37 m; confirmar el funcionamiento del ajuste mínimo de 2,77 m.",
   "Inclinación del Cesto — Ajustable entre 0° y 90°. Dimensiones de la Bolsa de Recogida — 99 x 76 cm. Material de la Estructura — Hierro reforzado con pintura protectora.",
   "Acabado — Bordes redondeados. Material de la Red — Nailon resistente sin nudos. Movilidad — Ruedas giratorias multidireccionales.",
   "Sistema de Bloqueo — Freno en las ruedas. Uso Recomendado — Entrenamiento de precisión, colocaciones, saques y ataques de voleibol. Niveles de Uso — Principiante, intermedio y profesional.",
   "Entornos de Uso — Interiores y exteriores, sobre superficies adecuadas y estables."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg2648.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "porteria-balonmano-de-playa-aluminio-redondo",
  "id": "tg2392",
  "nombre": "Portería Balonmano de Playa Aluminio Redondo",
  "seccion": "deportes",
  "grupo": "equipo",
  "subgrupo": "Balonmano",
  "resumen": "Construcción de perfil de aluminio, reforzado en el interior y con una ranura especial para recibir las piezas de fijación de la red.",
  "mini": {
   "src": "/catalogo/mini/tg2392.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Construcción de perfil de aluminio, reforzado en el interior y con una ranura especial para recibir las piezas de fijación de la red. Piezas de fijación de la red de PVC con forma redondeada para evitar lesiones. Parte delantera desmontable con sección redonda lacada de 80mm.",
   "Parte trasera desmontable con tubo redondo galvanizado de 32mm. Cumple las normas de seguridad EN749 y tiene una garantía anticorrosión de 5 años. No incluye redes (introduzca ANDE018, ANDE048.",
   "MAIN o ANDE074. MAIN en el campo de búsqueda). Se entrega desmontado.",
   "Dimensiones."
  ],
  "puntos": [
   "Anchura: 300cm",
   "Altura: 200cm",
   "Profundidad: 100cm"
  ],
  "especificaciones": [
   [
    "Anchura",
    "300cm"
   ],
   [
    "Altura",
    "200cm"
   ],
   [
    "Profundidad",
    "100cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2392.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "banco-de-pista-de-tenis",
  "id": "tg486",
  "nombre": "Banco de Pista de Tenis",
  "seccion": "deportes",
  "grupo": "raqueta",
  "subgrupo": "Tenis",
  "resumen": "Gracias a su longitud compacta, este banco se puede utilizar en cualquier lugar.",
  "mini": {
   "src": "/catalogo/mini/tg486.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Gracias a su longitud compacta, este banco se puede utilizar en cualquier lugar. Se compone de dos patas de plástico macizo y 9 listones de perfil multicámara especiales. Para garantizar la larga durabilidad de los asientos, es necesario seleccionar materiales de alta calidad.",
   "El banco se puede desmontar completamente para guardarlo. Se puede transportar rápida y fácilmente. Los anchos pies de plástico, equipados también con un dispositivo de atornillado, garantizan un soporte seguro.",
   "Peso aproximado. 10,7 kg/16,8 kg."
  ],
  "puntos": [
   "Disponible en 2 dimensiones: 1,20m y 2,0m",
   "Detalles técnicos: Longitud: 120 cm/200 cm",
   "Personas: hasta 2 personas/hasta 3 personas",
   "Capacidad de carga: 160 kg",
   "Profundidad del asiento: 54 cm",
   "Altura del asiento: 44 cm",
   "Tamaño del asiento: 120/200 x 38 cm",
   "Altura del respaldo: 35 cm"
  ],
  "especificaciones": [
   [
    "Longitud",
    "120 cm/200 cm"
   ],
   [
    "Personas",
    "hasta 2 personas/hasta 3 personas"
   ],
   [
    "Capacidad de carga",
    "160 kg"
   ],
   [
    "Profundidad del asiento",
    "54 cm"
   ],
   [
    "Altura del asiento",
    "44 cm"
   ],
   [
    "Tamaño del asiento",
    "120/200 x 38 cm"
   ],
   [
    "Altura del respaldo",
    "35 cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg486.webp",
   "ancho": 565,
   "alto": 565
  }
 },
 {
  "slug": "par-de-postes-de-salto-de-alta",
  "id": "tg565",
  "nombre": "Par de Postes de Salto de Alta",
  "seccion": "deportes",
  "grupo": "individuales",
  "subgrupo": "Atletismo",
  "resumen": "Par de postes de salto de altura aptos para uso escolar Poste de aluminio con alturas insertadas desde 75cm hasta 200cm Base en forma de T para proporcionar una mejor estabilidad.",
  "mini": {
   "src": "/catalogo/mini/tg565.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Par de postes de salto de altura aptos para uso escolar Poste de aluminio con alturas insertadas desde 75cm hasta 200cm Base en forma de T para proporcionar una mejor estabilidad. Dimensiones."
  ],
  "puntos": [
   "Largo: 60cm",
   "Ancho: 45cm",
   "Alto: 200cm",
   "Peso: 11kg"
  ],
  "especificaciones": [
   [
    "Largo",
    "60cm"
   ],
   [
    "Ancho",
    "45cm"
   ],
   [
    "Alto",
    "200cm"
   ],
   [
    "Peso",
    "11kg"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg565.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "conexion-de-rodillo-de-espuma",
  "id": "tg424",
  "nombre": "Conexión de Rodillo de Espuma",
  "seccion": "deportes",
  "grupo": "acuaticos",
  "subgrupo": "Natación",
  "resumen": "Conexión para rodillos de espuma Construcción de espuma de polietileno.",
  "mini": {
   "src": "/catalogo/mini/tg424.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Conexión para rodillos de espuma Construcción de espuma de polietileno. Disponible con 2, 4 o 6 orificios para conectar rodillos de espuma."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg424.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "red-de-entrenamiento-de-tiro-balonmano-futbol-sala",
  "id": "tg1595",
  "nombre": "Red de Entrenamiento de Tiro Balonmano/fútbol Sala",
  "seccion": "deportes",
  "grupo": "equipo",
  "subgrupo": "Fútbol sala",
  "resumen": "Muro de red para entrenamiento de tiros libres o penales en balonmano o fútbol sala Gran ayuda en trabajos técnicos y de precisión Para ser utilizado en porterías de balonmano o fútbol sala.",
  "mini": {
   "src": "/catalogo/mini/tg1595.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Muro de red para entrenamiento de tiros libres o penales en balonmano o fútbol sala Gran ayuda en trabajos técnicos y de precisión Para ser utilizado en porterías de balonmano o fútbol sala."
  ],
  "puntos": [
   "Dimensiones: 3.00x2.00m"
  ],
  "especificaciones": [
   [
    "Dimensiones",
    "3.00x2.00m"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1595.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "mesa-tenis-de-mesa-exterior-guajira",
  "id": "jsA001981",
  "nombre": "Mesa Tenis de Mesa Exterior Guajira",
  "seccion": "deportes",
  "grupo": "raqueta",
  "subgrupo": "Tenis de Mesa",
  "resumen": "Mesa de tenis de mesa exterior con tablero formado de ACP de 4mm, marco de 15x30mm y soporte de 30x30mm.",
  "mini": {
   "src": "/catalogo/mini/jsA001981.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Mesa de tenis de mesa exterior con tablero formado de ACP de 4mm, marco de 15x30mm y soporte de 30x30mm. Incluye set de red y poste, sistema de fácil apertura y seguridad integral. Ruedas de plástico de 200mm de diámetro, con freno en 2 de ellas.",
   "Además, incluye un soporte para raquetas y pelotas, capacidad para 4 pelotas y 2 raquetas. Consultar portes con el Departamento de Logística."
  ],
  "puntos": [
   "Dimensiones: 274x152,5x76cm",
   "Peso: 55kg",
   "Peso: 67,5kg"
  ],
  "especificaciones": [
   [
    "Deporte",
    "Tenis de mesa"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Mesa"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/jsA001981.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "anillo-cosido-fixe-dynema",
  "id": "tg174",
  "nombre": "Anillo Cosido Fixe Dynema",
  "seccion": "deportes",
  "grupo": "outdoor",
  "subgrupo": "Escalada",
  "resumen": "Anilla Cosida Fix Dynema13mm Para montar una reunión, un amarre o ampliar un punto de anclaje.",
  "mini": {
   "src": "/catalogo/mini/tg174.webp",
   "ancho": 300,
   "alto": 300
  },
  "marca": "Fixe",
  "parrafos": [
   "Anilla Cosida Fix Dynema13mm Para montar una reunión, un amarre o ampliar un punto de anclaje. Muy resistente a la abrasión."
  ],
  "puntos": [
   "Disponible en cuatro longitudes: 50cm, 65cm, 80cm y 125cm"
  ],
  "especificaciones": [
   [
    "Disponible en cuatro longitudes",
    "50cm, 65cm, 80cm y 125cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg174.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "red-badminton-deluxe",
  "id": "js0013502",
  "nombre": "Red Badminton Deluxe",
  "seccion": "deportes",
  "grupo": "raqueta",
  "subgrupo": "Bádminton",
  "resumen": "Red bádminton deluxe fabricada en nylon de malla 18 mm con cinta en la parte superior.",
  "mini": {
   "src": "/catalogo/mini/js0013502.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Red bádminton deluxe fabricada en nylon de malla 18 mm con cinta en la parte superior."
  ],
  "puntos": [
   "Medidas: largo: 6,10mts; alto: 0,76mts"
  ],
  "especificaciones": [
   [
    "Material",
    "Pp"
   ],
   [
    "Deporte",
    "Bádminton"
   ],
   [
    "Nivel",
    "Intermedio, Malla, 18x18mm"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Redes"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0013502.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "marcador-cambios-chacotes",
  "id": "js0004074",
  "nombre": "Marcador Cambios Chacotes",
  "seccion": "deportes",
  "grupo": "diversos",
  "subgrupo": "Arbitraje",
  "resumen": "Marcador de cambios (entrada y salida) doble cara.",
  "mini": {
   "src": "/catalogo/mini/js0004074.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Marcador de cambios (entrada y salida) doble cara. Cuenta con 4 dígitos que se forman con placas reversibles. Numeración del 0 al 99."
  ],
  "puntos": [
   "Medidas: 84x38,5x2cm"
  ],
  "especificaciones": [
   [
    "Material",
    "Plástico"
   ],
   [
    "Deporte",
    "Multideporte"
   ],
   [
    "Nivel",
    "Iniciación"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Accesorio"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0004074.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "red-pickleball",
  "id": "js0014914",
  "nombre": "Red Pickleball",
  "seccion": "deportes",
  "grupo": "raqueta",
  "subgrupo": "Pickleball",
  "resumen": "Red portátil para jugar al pickleball.",
  "mini": {
   "src": "/catalogo/mini/js0014914.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Red portátil para jugar al pickleball. Cuenta con bolsa para guardado y transporte. Incluye estructura metálica para colocación de la red.",
   "Fácil. De montar."
  ],
  "puntos": [
   "Medida: 670x92cm",
   "Ancho de las patas: 71cm",
   "Peso: 6kg"
  ],
  "especificaciones": [
   [
    "Material",
    "Metálico, PVC"
   ],
   [
    "Deporte",
    "Pickleball"
   ],
   [
    "Nivel",
    "Avanzado"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Redes"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0014914.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "lote-10-petos-stripes",
  "id": "js77036P",
  "nombre": "Lote 10 Petos Stripes",
  "seccion": "deportes",
  "grupo": "equipamiento-deportivo",
  "subgrupo": "Chalecos",
  "resumen": "Peto para entrenamientos y multiusos.",
  "mini": {
   "src": "/catalogo/mini/js77036P.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Peto para entrenamientos y multiusos. Diseñado con líneas verticales alternadas en degradado de color. Se vende en lote de 10 unidades.",
   "Medidas del peto disponibles en la sección Documentos."
  ],
  "puntos": [],
  "especificaciones": [
   [
    "Unidades",
    "10"
   ],
   [
    "Material",
    "100% poliéster"
   ],
   [
    "Deporte",
    "Multideporte"
   ],
   [
    "Nivel",
    "Iniciación, Acabado, Regular, Diseño, Logo marca, Formato, Parte arriba, Gramaje, 140gsm, Patrón, Regular fit, Tejido, Malla, Tipo prenda, Entrenamiento, Tipo manga, Sisa, Tipo de cuello, Redondo, Tipo cintura, Recta"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Textil"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Color",
    "Talla"
   ],
   "filas": [
    [
     "AMARILLO FLúOR",
     "Junior"
    ],
    [
     "Senior",
     "Consultar"
    ],
    [
     "AZUL FLúOR",
     "Junior"
    ],
    [
     "Naranja fluor",
     "Junior"
    ],
    [
     "VERDE FLúOR",
     "Junior"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js77036P.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "mangas-para-porteria-de-futbol-playa-par",
  "id": "tg2351",
  "nombre": "Mangas para Portería de Fútbol Playa (par)",
  "seccion": "deportes",
  "grupo": "equipo",
  "subgrupo": "Fútbol Playa",
  "resumen": "Mangas y bases para portería de fútbol playa.",
  "mini": {
   "src": "/catalogo/mini/tg2351.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Mangas y bases para portería de fútbol playa. Estas bases se entierran en la arena y permiten colocar y retirar la portería. Dimensiones."
  ],
  "puntos": [
   "Diámetro interior: 120mm"
  ],
  "especificaciones": [
   [
    "Diámetro interior",
    "120mm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2351.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "soporte-metalico-colchonetas-aros-y-cuerdas-new",
  "id": "js0010615",
  "nombre": "Soporte Metálico Colchonetas, Aros y Cuerdas New",
  "seccion": "gimnasia",
  "grupo": "colchonetas-y-quitamiedos",
  "subgrupo": "Colchonetas",
  "resumen": "Estructura metálica para fijar en la pared.",
  "mini": {
   "src": "/catalogo/mini/js0010615.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Estructura metálica para fijar en la pared. Idóneo para el almacenaje de cuerdas, aros..."
  ],
  "puntos": [
   "Medidas: 37,5x26x8cm"
  ],
  "especificaciones": [
   [
    "Medidas",
    "37,5x26x8cm"
   ],
   [
    "Material",
    "Metálico"
   ],
   [
    "Deporte",
    "Multideporte"
   ],
   [
    "Nivel de habilidad",
    "Iniciación"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Soporte"
   ],
   [
    "País de origen",
    "China"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Peso",
    "Ancho",
    "Alto",
    "Profundo"
   ],
   "filas": [
    [
     "0.61kg",
     "26cm",
     "37.5cm",
     "8cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js0010615.webp",
   "ancho": 600,
   "alto": 600
  },
  "destacado": true
 },
 {
  "slug": "conjunto-de-aparatos-de-gimnasia-artistica",
  "id": "tg2305",
  "nombre": "Conjunto de Aparatos de Gimnasia Artística",
  "seccion": "gimnasia",
  "grupo": "aparatos",
  "subgrupo": "Anillas",
  "resumen": "Juego de cuatro aparatos para gimnasia artística infantil (3 a 14 años).",
  "mini": {
   "src": "/catalogo/mini/tg2305.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Juego de cuatro aparatos para gimnasia artística infantil (3 a 14 años). El juego incluye cuatro colchonetas de caída unidas por velcro. La minicolchoneta central evita que los alumnos caigan al foso entre los aparatos.",
   "También puede servir de plataforma de apoyo para que los entrenadores ayuden a los alumnos. Todos los aparatos son regulables en altura. El conjunto completo ocupa una superficie aproximada de 16m2.",
   "Dimensiones de la colchoneta."
  ],
  "puntos": [
   "Aparatos: - Anillas- Barras paralelas simétricas- Barras paralelas asimétricas- Barra fija",
   "Largo: 250cm",
   "Anchura: 150cm",
   "Espesor: 20cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "250cm"
   ],
   [
    "Anchura",
    "150cm"
   ],
   [
    "Espesor",
    "20cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2305.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "minitrampolin-escolar-abierto",
  "id": "tg1330",
  "nombre": "Minitrampolín Escolar Abierto",
  "seccion": "gimnasia",
  "grupo": "gimnasia-en-trampolin",
  "subgrupo": "Minitramp",
  "resumen": "Fabricado en acero y carbono de alta calidad, con alta resistencia, lo que le confiere una gran seguridad.",
  "mini": {
   "src": "/catalogo/mini/tg1330.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Fabricado en acero y carbono de alta calidad, con alta resistencia, lo que le confiere una gran seguridad. La zona de salto está fabricada en nailon trenzado y equipada con un muelle elástico de alta resistencia. Ambos lados están equipados con protecciones azules para prevenir accidentes.",
   "La superficie del equipo está tratada mediante un proceso de recubrimiento electrostático y el ajuste de altura se fija mediante tornillos desmontables para garantizar la flexibilidad y la seguridad del proceso de elevación. Modelo ideal para el primer ciclo escolar.",
   "Dimensiones."
  ],
  "puntos": [
   "Longitud: 123cm",
   "Ancho: 123cm",
   "Longitud de la zona de salto: 70cm",
   "Ancho de la zona de salto: 63cm",
   "Peso: 35kg"
  ],
  "especificaciones": [
   [
    "Longitud",
    "123cm"
   ],
   [
    "Ancho",
    "123cm"
   ],
   [
    "Longitud de la zona de salto",
    "70cm"
   ],
   [
    "Ancho de la zona de salto",
    "63cm"
   ],
   [
    "Peso",
    "35kg"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1330.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "plano-inclinado-para-gimnasia",
  "id": "tg2211",
  "nombre": "Plano Inclinado para Gimnasia",
  "seccion": "gimnasia",
  "grupo": "gimnasia-infantil",
  "subgrupo": "Espumas para Gimnasia Infantil",
  "resumen": "Plano inclinado con funda y espuma.",
  "mini": {
   "src": "/catalogo/mini/tg2211.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Plano inclinado con funda y espuma. Material lavable y antifúngico. Funda de PVC suave y no abrasiva y superficie inferior antideslizante para evitar el movimiento durante el ejercicio.",
   "Dimensiones."
  ],
  "puntos": [
   "Largo: 120cm",
   "Anchura: 60cm",
   "Altura: 25cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "120cm"
   ],
   [
    "Anchura",
    "60cm"
   ],
   [
    "Altura",
    "25cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2211.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "balon-gimnasia-ritmica",
  "id": "tg298",
  "nombre": "Balón Gimnasia Rítmica",
  "seccion": "gimnasia",
  "grupo": "gimnasia-ritmica",
  "subgrupo": "Balones",
  "resumen": "Modelo diseñado para uso en clubes fabricado con materias primas no tóxicas.",
  "mini": {
   "src": "/catalogo/mini/tg298.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Modelo diseñado para uso en clubes fabricado con materias primas no tóxicas. No apto para uso exterior. Peso y medidas reglamentarios.",
   "Dimensiones16.5cm | 320gr | Hasta 11 años19cm | 420gr | Más de 11 años."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg298.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "herraje-para-escalera-horizontal-2-uds",
  "id": "js0501817",
  "nombre": "Herraje para Escalera Horizontal -2 Uds",
  "seccion": "gimnasia",
  "grupo": "material-de-entrenamiento-de-gimnasio",
  "subgrupo": "Espalderas y Bancos Suecos",
  "resumen": "Herraje para sujeción de escalera horizontal a pared mediante doble pletina incorporada.",
  "mini": {
   "src": "/catalogo/mini/js0501817.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Herraje para sujeción de escalera horizontal a pared mediante doble pletina incorporada. Fabricado en acero y lacado con pintura poliéster. Vuelo total de 1mt (50cm par la escalera y 50cm libres).",
   "Incluye tornillería para su instalación. Agujero para las brocas de 15mm para tornillo de anclaje de 12mm. Este producto se vende en juego de dos unidades y se fabrica de forma nacional."
  ],
  "puntos": [
   "Peso: 14kg",
   "Medidas: 100x50cm"
  ],
  "especificaciones": [
   [
    "Unidades",
    "2"
   ],
   [
    "Material",
    "Acero"
   ],
   [
    "Deporte",
    "Actividades gimnásticas"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Recambio"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0501817.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "cinturon-de-almacenamiento-de-colchon-de-caida",
  "id": "tg1314",
  "nombre": "Cinturón de Almacenamiento de Colchón de Caída",
  "seccion": "gimnasia",
  "grupo": "colchonetas-y-quitamiedos",
  "subgrupo": "Quitamiedos",
  "resumen": "Cinturón para guardar colchones de caída cerca de paredes Con este accesorio muy sencillo, es posible mantener los colchones de caída guardados en posición vertical, sin riesgo de caída y con un importante ahorro de espacio El cinturón tiene una longitud de 4,0 m si está cerrado mediante velcro Pared.",
  "mini": {
   "src": "/catalogo/mini/tg1314.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Cinturón para guardar colchones de caída cerca de paredes Con este accesorio muy sencillo, es posible mantener los colchones de caída guardados en posición vertical, sin riesgo de caída y con un importante ahorro de espacio El cinturón tiene una longitud de 4,0 m si está cerrado mediante velcro Pared.",
   "Los tornillos de fijación no están incluidos."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg1314.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "barra-fija-desmontable-para-principiantes",
  "id": "tg1338",
  "nombre": "Barra Fija Desmontable para Principiantes",
  "seccion": "gimnasia",
  "grupo": "aparatos",
  "subgrupo": "Barras",
  "resumen": "Barra fija desmontable para niños de hasta 9 años.",
  "mini": {
   "src": "/catalogo/mini/tg1338.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Barra fija desmontable para niños de hasta 9 años. Diseñado para uso escolar o de club. Armazón de madera.",
   "Altura ajustable a 13 alturas diferentes cada 5cm. Muy ligero y fácil de transportar. No necesita fijarse al suelo.",
   "Incluye cuatro colchones acolchados unidos entre sí. Dimensiones."
  ],
  "puntos": [
   "Anchura: 130cm",
   "Profundidad: 120cm",
   "Altura: 90-150cm"
  ],
  "especificaciones": [
   [
    "Anchura",
    "130cm"
   ],
   [
    "Profundidad",
    "120cm"
   ],
   [
    "Altura",
    "90-150cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1338.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "eurotramp-mini-trampolin-doble-ultimate",
  "id": "tg1283",
  "nombre": "Eurotramp Mini Trampolín Doble Ultimate",
  "seccion": "gimnasia",
  "grupo": "gimnasia-en-trampolin",
  "subgrupo": "Minitramp Dobles",
  "resumen": "Minitrampolín doble Eurotramp Ultimate de 4x4 mm;.",
  "mini": {
   "src": "/catalogo/mini/tg1283.webp",
   "ancho": 300,
   "alto": 300
  },
  "marca": "Eurotramp",
  "parrafos": [
   "Minitrampolín doble Eurotramp Ultimate de 4x4 mm;."
  ],
  "puntos": [
   "Dimensiones: 350 x 190 x 70 cm; Zona de salto: correas de nailon de 6 mm que miden 292 x 92 cm; Impulsión: 98 resortes de acero; Protecciones laterales; Se suministra con un par de ruedas; Aprobado por FIG"
  ],
  "especificaciones": [
   [
    "Zona de salto",
    "correas de nailon de 6 mm que miden 292 x 92 cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1283.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "roller-flip-gimnasia-infantil",
  "id": "tg1323",
  "nombre": "Roller Flip Gimnasia Infantil",
  "seccion": "gimnasia",
  "grupo": "gimnasia-infantil",
  "subgrupo": "Espumas para Gimnasia Infantil",
  "resumen": "Roller Flip para gimnasia infantil.",
  "mini": {
   "src": "/catalogo/mini/tg1323.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Roller Flip para gimnasia infantil. Material impermeable y fácil de limpiar. Ideal para apoyo del Flip por la parte trasera, soporte invertido y enrollamientos por la parte delantera Interior fabricado en espuma de alta densidad consistente y ligera."
  ],
  "puntos": [
   "Dimensiones: Ø95x70cm"
  ],
  "especificaciones": [
   [
    "Dimensiones",
    "Ø95x70cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1323.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "rodillo-de-cuerda-de-gimnasia",
  "id": "tg318",
  "nombre": "Rodillo de Cuerda de Gimnasia",
  "seccion": "gimnasia",
  "grupo": "gimnasia-ritmica",
  "subgrupo": "Cuerdas y Cintas",
  "resumen": "Rollo de cuerda de gimnasia de 50 metros de largo.",
  "mini": {
   "src": "/catalogo/mini/tg318.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Rollo de cuerda de gimnasia de 50 metros de largo. Permite cortar según las necesidades de cada persona."
  ],
  "puntos": [
   "Grosor: 10mm"
  ],
  "especificaciones": [
   [
    "Grosor",
    "10mm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg318.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "apoyos-para-gimnasia",
  "id": "tg333",
  "nombre": "Apoyos para Gimnasia",
  "seccion": "gimnasia",
  "grupo": "material-de-entrenamiento-de-gimnasio",
  "subgrupo": "Accesorios",
  "resumen": "Una excelente herramienta para entrenar el equilibrio.",
  "mini": {
   "src": "/catalogo/mini/tg333.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Una excelente herramienta para entrenar el equilibrio. Modelo fabricado en madera apto para clases de educación física y entrenamiento en gimnasio. Las diferentes alturas permiten adaptarse a cualquier edad.",
   "Dimensiones."
  ],
  "puntos": [
   "Largo de la base: 35cm",
   "Ancho de la base: 27 a 30cm",
   "Largo del soporte: 9cm",
   "Ancho del soporte: 5.5 cm",
   "Altura total: 20cm, 35cm o 50cm"
  ],
  "especificaciones": [
   [
    "Largo de la base",
    "35cm"
   ],
   [
    "Ancho de la base",
    "27 a 30cm"
   ],
   [
    "Largo del soporte",
    "9cm"
   ],
   [
    "Ancho del soporte",
    "5.5 cm"
   ],
   [
    "Altura total",
    "20cm, 35cm o 50cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg333.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "red-de-padel-elite",
  "id": "tg1643",
  "nombre": "Red de Pádel Elite",
  "seccion": "instalaciones",
  "grupo": "redes",
  "subgrupo": "Deportes de Raqueta",
  "resumen": "Modelo de red fabricado en hilo de polipropileno de 4mm sin nudos.",
  "mini": {
   "src": "/catalogo/mini/tg1643.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Modelo de red fabricado en hilo de polipropileno de 4mm sin nudos. Diseñado para su uso en competiciones con malla de 100x100mm. Banda superior de tela de PVC blanco de 50mm.",
   "Bandas laterales de PVC negro de 50mm. Tensión mediante cable de acero galvanizado y plastificado. Dimensiones."
  ],
  "puntos": [
   "Ancho: 10,00m",
   "Altura: 0,95m"
  ],
  "especificaciones": [
   [
    "Ancho",
    "10,00m"
   ],
   [
    "Altura",
    "0,95m"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1643.webp",
   "ancho": 600,
   "alto": 600
  },
  "destacado": true
 },
 {
  "slug": "juego-porterias-aluminio-balonmano-futbol-sala-8080-trasladables-con-base-tubo-redondo",
  "id": "js0012510",
  "nombre": "Juego Porterías Aluminio Balonmano-Fútbol Sala 80×80 Trasladables con Base Tubo Redondo",
  "seccion": "instalaciones",
  "grupo": "porterias",
  "subgrupo": "Balonmano y fútbol sala",
  "resumen": "Anclar siempre a suelo.",
  "mini": {
   "src": "/catalogo/mini/js0012510.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Anclar siempre a suelo. Todas las porterías TRASLADABLES EQUIPAMENT de futbol sala/balonmano incluyen, marco de postes y larguero en aluminio, acero o madera dependiendo que portería, bases en acero, piezas de unión metálicas (en caso de ser porterías de aluminio se añaden escuadras interiores de unión poste/larguero) ganchos de poliamida para sujetar la red a la parte trasera del marco y a la base y por último también incluye los arquillos metálicos traseros por donde desciende la red.",
   "Cada portería debe estar sujeta al suelo, para ello en la base llevan, cada portería 2 pletinas con agujeros de 1,5 cm para poder atornillarlas al suelo. (Tornillería al suelo no incluida)."
  ],
  "puntos": [],
  "especificaciones": [
   [
    "Unidades",
    "2"
   ],
   [
    "Material",
    "Aluminio"
   ],
   [
    "Deporte",
    "Balonmano, Fútbol sala, Reglamentación, Según UNE-EN 749"
   ],
   [
    "Nivel",
    "Avanzado"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012510.webp",
   "ancho": 800,
   "alto": 800
  },
  "destacado": true
 },
 {
  "slug": "juego-porterias-aluminio-futbol-11-120100-abatibles-con-arquillos-galvanizados-en-caliente",
  "id": "js0012538",
  "nombre": "Juego Porterías Aluminio Fútbol 11 120×100 Abatibles con Arquillos Galvanizados en Caliente",
  "seccion": "instalaciones",
  "grupo": "porterias",
  "subgrupo": "Fútbol 11",
  "resumen": "Producción bajo pedido.",
  "mini": {
   "src": "/catalogo/mini/js0012538.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Producción bajo pedido. Anclar siempre al suelo. Todas las porterías abatibles EQUIPAMENT de aluminio incluyen, marco de postes y larguero en aluminio, escuadras metálicas interiores de unión largueros/ postes, ganchos de poliamida para sujetar la red a la parte trasera del marco y un sistema de abatimiento lateral compuesto por ruedas de diámetro 100 mm y 40 mm de ancho (lleva dos en cada lado), dos postes traseros metálicos al cual se le unen dos fondos graduables también del mismo material.",
   "Incluye sistema de bloqueo de plegado."
  ],
  "puntos": [],
  "especificaciones": [
   [
    "Unidades",
    "2"
   ],
   [
    "Material",
    "Aluminio"
   ],
   [
    "Deporte",
    "Fútbol, Reglamentación, Según UNE-EN 748"
   ],
   [
    "Nivel",
    "Avanzado"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012538.webp",
   "ancho": 800,
   "alto": 800
  },
  "destacado": true
 },
 {
  "slug": "juego-canasta-minibasket-fija-a-viga-vuelo-1-m",
  "id": "js0012779",
  "nombre": "Juego Canasta Minibasket Fija a Viga Vuelo 1 m",
  "seccion": "instalaciones",
  "grupo": "mesas-postes-y-banquillo-de-jugadores",
  "subgrupo": "Conjuntos de Baloncesto Desmontables",
  "resumen": "Canastas para atornillar a vigas metalicas o de hormigon con un sistema de doble pletina similar al de nuestras canastas deluxe.",
  "mini": {
   "src": "/catalogo/mini/js0012779.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Canastas para atornillar a vigas metalicas o de hormigon con un sistema de doble pletina similar al de nuestras canastas deluxe. Vuelo de 1 metro incluye tirantes superiores. Este artículo se fabrica bajo pedido indicándose la sección de la columna o viga."
  ],
  "puntos": [],
  "especificaciones": [
   [
    "Material",
    "Acero"
   ],
   [
    "Deporte",
    "Baloncesto"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012779.webp",
   "ancho": 800,
   "alto": 800
  },
  "destacado": true
 },
 {
  "slug": "juego-porterias-aluminio-futbol-7-120100-mm-abatibles-con-arquillos-cincados",
  "id": "js0012546",
  "nombre": "Juego Porterías Aluminio Fútbol 7 120×100 mm Abatibles con Arquillos Cincados",
  "seccion": "instalaciones",
  "grupo": "porterias",
  "subgrupo": "Fútbol 7 y Playa",
  "resumen": "Todas las porterías abatibles.",
  "mini": {
   "src": "/catalogo/mini/js0012546.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Todas las porterías abatibles. Equipment de aluminio incluyen: marco de postes y larguero en aluminio, escuadras metálicas interiores de unión largueros/postes, ganchos de poliamida para sujetar la red a la parte trasera del marco y un sistema de abatimiento lateral compuesto por ruedas de diámetro 100 mm y 40 mm de ancho (lleva dos en cada lado), dos postes traseros metálicos cincados al cual se le unen dos fondos graduables también del mismo material.",
   "Incluye sistema de bloqueo de plegado. No incluye redes. Estas porterías se fabrican siempre bajo pedido."
  ],
  "puntos": [
   "Importante: Este producto se debe anclar siempre al suelo"
  ],
  "especificaciones": [
   [
    "Unidades",
    "2"
   ],
   [
    "Material",
    "Aluminio"
   ],
   [
    "Deporte",
    "Fútbol, Reglamentación, Según UNE-EN 748"
   ],
   [
    "Nivel",
    "Avanzado"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012546.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "juego-postes-voleibol-metalicos-cuadrados-8080-mm-trasladables",
  "id": "js0012436",
  "nombre": "Juego Postes Voleibol Metálicos Cuadrados 80×80 mm Trasladables",
  "seccion": "instalaciones",
  "grupo": "mesas-postes-y-banquillo-de-jugadores",
  "subgrupo": "Postes de Vóleibol",
  "resumen": "Juego de postes fabricados en acero de sección cuadrada de 80x80mm.",
  "mini": {
   "src": "/catalogo/mini/js0012436.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Juego de postes fabricados en acero de sección cuadrada de 80x80mm. Diseñados para anclar a una base metálica trasladable provista de 2 ruedas de nylon fijas. Dicha base de medidas 80x60cm y fabricada en tubo de acero de sección 40x40x2mm, permite la colocación su parte posterior de un cajón de contrapeso para evitar su vuelco.",
   "El peso aproximado de contrapeso debería ser de unos 80/100kg. Incluye carraca para poder tensar el cable de la red que se quiera colocar y sistema regulador de altura de red, que permite jugar a dicha disciplina las distintas categorías que existen (senior, juveniles, cadetes tanto en categoría femenina como masculina)."
  ],
  "puntos": [],
  "especificaciones": [
   [
    "Unidades",
    "2"
   ],
   [
    "Material",
    "Metálico"
   ],
   [
    "Deporte",
    "Voleibol, Reglamentación, Según UNE-EN 1271"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012436.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "poste-metalico-galvanizado-6-m-para-red-proteccion-con-pletina-para-atornillar",
  "id": "js0509025",
  "nombre": "Poste Metálico Galvanizado 6 m para Red Protección con Pletina para Atornillar",
  "seccion": "instalaciones",
  "grupo": "redes",
  "subgrupo": "Redes de Protección para Espacios Deportivos",
  "resumen": "Poste de acero para atornillar a una en zapata de hormigón para colocación de red y galvanizado (tratamiento que protege de la oxidación ante una alta corrosión, indicada para zonas costeras).",
  "mini": {
   "src": "/catalogo/mini/js0509025.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Poste de acero para atornillar a una en zapata de hormigón para colocación de red y galvanizado (tratamiento que protege de la oxidación ante una alta corrosión, indicada para zonas costeras). Incluye ganchos metálicos para pasar el cable se sujeción. La sección del poste es 80x2mm y la altura máxima de los mismos es de 6, pletina de 20x20 cm y distancia entre agujeros de 16x16 cm.",
   "Están pensados para colocar entre 5 y 6 mts de distancia entre ellos. Recomendado poner en cada extremo los postes de refuerzo, para evitar la tensión máxima que llevan estos postes en dicha posición. Este artículo de fabrica de forma nacional, se produce bajo pedido y se vende por unidad."
  ],
  "puntos": [
   "Importante: Este producto se debe anclar siempre al suelo"
  ],
  "especificaciones": [
   [
    "Material",
    "Acero, Metálico"
   ],
   [
    "Deporte",
    "Multideporte"
   ],
   [
    "Nivel",
    "Avanzado"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0509025.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "banquillo-de-suplentes",
  "id": "js59032B",
  "nombre": "Banquillo de Suplentes",
  "seccion": "instalaciones",
  "grupo": "mesas-postes-y-banquillo-de-jugadores",
  "subgrupo": "Banquillo de Jugadores",
  "resumen": "Banquillos fabricados en una sola pieza, con un perfil metálico pregalvanizado y lacado con pintura poliéster de 40x40x2mm, laterales en policarbonato compacto de 3mm y recubierto posterior y superior mediante planchas de policarbonato celular de 10mm.",
  "mini": {
   "src": "/catalogo/mini/js59032B.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Banquillos fabricados en una sola pieza, con un perfil metálico pregalvanizado y lacado con pintura poliéster de 40x40x2mm, laterales en policarbonato compacto de 3mm y recubierto posterior y superior mediante planchas de policarbonato celular de 10mm. Se pueden hacer con asientos individuales con respaldo de PVC o con asiento corrido y respaldo de madera.",
   "Provisto de 4 pletinas con agujero para anclar al suelo (no incluye tornillería). Opcional la colocación de 4 ruedas para su fácil movilidad y parrilla reposapiés. Se puede fabricar el banquillo de 4, 5, 6, 7, 8, 9, 10 o 12 plazas.",
   "Medidas de largo de cada uno de los banquillos aproximadamente: 4 plazas - 2,05m; 5 plazas - 2,5m; 6 plazas - 2,81m; 7 plazas - 3,1m; 8 plazas - 3,9m; 9 plazas - 4,15m; 10 plazas - 4,60m; 12 plazas - 5,8m. Este artículo conlleva portes debidos. Consulta con el Departamento de Logística los costes del envío.",
   "Equipment se reserva el derecho de modificar cualquier producto sin previo aviso. Ten en cuenta esta información sobre todo en relación a los asientos tanto en color como en forma, que depende muchas veces del fabricante."
  ],
  "puntos": [
   "Medidas de alto por fondo: 2x1mts"
  ],
  "especificaciones": [
   [
    "Material",
    "Hierro, Parte arriba PVC, Policarbonato"
   ],
   [
    "Deporte",
    "Fútbol, Multideporte, Reglamentación, No aplica"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Color",
    "Talla"
   ],
   "filas": [
    [
     "Único",
     "4 plazas"
    ],
    [
     "5 plazas",
     "1,514.62€"
    ],
    [
     "6 plazas",
     "1,674.93€"
    ],
    [
     "7 plazas",
     "1,897.50€"
    ],
    [
     "8 plazas",
     "2,084.77€"
    ],
    [
     "9 plazas",
     "2,280.45€"
    ],
    [
     "10 plazas",
     "2,413.85€"
    ],
    [
     "12 plazas",
     "2,589.80€"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js59032B.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "marcador-electronico-multideporte-compact-91",
  "id": "tg1525",
  "nombre": "Marcador Electrónico Multideporte Compact 91",
  "seccion": "instalaciones",
  "grupo": "marcadores-y-sonido",
  "subgrupo": "Marcadores de Pared",
  "resumen": "CARACTERÍSTICAS FUNCIONALES Cronómetro en sentido ascendente y descendente Cronómetro de 00: 00 a 99h59m.",
  "mini": {
   "src": "/catalogo/mini/tg1525.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "CARACTERÍSTICAS FUNCIONALES Cronómetro en sentido ascendente y descendente Cronómetro de 00: 00 a 99h59m. Décimas de seg. último minuto Puntuación de 0 a 199 Período y configuración de 0 a 9 Fallos de 0 a 9 Indicador de servicio Tiempo de espera Bocina manual y automática 2.9KHz, 95db/2m RelojCARACTERÍSTICA TÉCNICA ICS.",
   "Visibilidad:"
  ],
  "puntos": [
   "Dimensiones: 91x60x9,5 cm",
   "Altura dígitos: 15 cm",
   "VISITANTE, HOME-GUEST Caja exterior en aluminio con pintura en polvo electrostático",
   "Peso: 10 kg"
  ],
  "especificaciones": [
   [
    "Altura dígitos",
    "15 cm"
   ],
   [
    "Peso",
    "10 kg"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1525.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "banco-de-bano-doble-fenolico-3-funciones",
  "id": "tg349",
  "nombre": "Banco de Baño Doble Fenólico 3 Funciones",
  "seccion": "instalaciones",
  "grupo": "banos",
  "subgrupo": "Bancos y Perchas",
  "resumen": "Modelo de banco doble para vestuario fabricado en fenólico.",
  "mini": {
   "src": "/catalogo/mini/tg349.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Modelo de banco doble para vestuario fabricado en fenólico. Resistente a la humedad, lo que evita que sus materiales se pudran. Modelo compuesto por asiento, reposapiés y respaldo.",
   "Dimensiones."
  ],
  "puntos": [
   "Longitudes: 140cm, 185cm, 200cm y 280cm",
   "Profundidad: 77cm",
   "Profundidad del asiento: 36cm",
   "Altura del asiento: 40cm",
   "Altura: 82cm"
  ],
  "especificaciones": [
   [
    "Longitudes",
    "140cm, 185cm, 200cm y 280cm"
   ],
   [
    "Profundidad",
    "77cm"
   ],
   [
    "Profundidad del asiento",
    "36cm"
   ],
   [
    "Altura del asiento",
    "40cm"
   ],
   [
    "Altura",
    "82cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg349.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "tablero-de-baloncesto-pared-ajustable-en-altura",
  "id": "tg683",
  "nombre": "Tablero de Baloncesto Pared Ajustable en Altura",
  "seccion": "instalaciones",
  "grupo": "mesas-postes-y-banquillo-de-jugadores",
  "subgrupo": "Conjuntos de Pared Fija para Baloncesto",
  "resumen": "Tablero de baloncesto para pared con altura regulable.",
  "mini": {
   "src": "/catalogo/mini/tg683.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Tablero de baloncesto para pared con altura regulable. Estructura posterior para fijación a la pared con manivela para regular la altura. Tablero de acrílico protegido en la parte inferior.",
   "Incluye aro flexible y red. Incluye estructura para fijación a la pared. Para colocar en exterior o interior.",
   "No se recomienda realizar mates, ya que se podría dañar el acrílico del tablero. Modelo exclusivo para uso doméstico. Dimensiones."
  ],
  "puntos": [
   "Ancho: 126cm",
   "Altura: 80cm",
   "Saliente: 65cm",
   "Altura: 2,60m y 3,05m",
   "Altura de la estructura: 75cm",
   "Ancho de la estructura: 52cm"
  ],
  "especificaciones": [
   [
    "Ancho",
    "126cm"
   ],
   [
    "Altura",
    "80cm"
   ],
   [
    "Saliente",
    "65cm"
   ],
   [
    "Altura de la estructura",
    "75cm"
   ],
   [
    "Ancho de la estructura",
    "52cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg683.webp",
   "ancho": 474,
   "alto": 474
  }
 },
 {
  "slug": "par-de-redes-hexagonales-porterias-de-futbol-11-sin-nudos",
  "id": "tg277",
  "nombre": "Par de Redes Hexagonales Porterías de Fútbol 11 (sin Nudos)",
  "seccion": "instalaciones",
  "grupo": "redes",
  "subgrupo": "Fútbol 11",
  "resumen": "Modelo de redes fabricadas en hilo de polipropileno de 4 mm sin nudos.",
  "mini": {
   "src": "/catalogo/mini/tg277.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Modelo de redes fabricadas en hilo de polipropileno de 4 mm sin nudos. Diseñadas para uso en exteriores, con malla hexagonal y posibilidad de dos colores. Estas redes cumplen la norma EN748, que establece los requisitos funcionales y de seguridad para las porterías de fútbol.",
   "Dimensiones."
  ],
  "puntos": [
   "Ancho: 7,50m",
   "Altura: 2,50m",
   "Ángulo superior: 2,00m",
   "Ángulo inferior: 2,00m"
  ],
  "especificaciones": [
   [
    "Ancho",
    "7,50m"
   ],
   [
    "Altura",
    "2,50m"
   ],
   [
    "Ángulo superior",
    "2,00m"
   ],
   [
    "Ángulo inferior",
    "2,00m"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg277.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "asiento-pvc-con-respaldo-spark-cr-m4-azul",
  "id": "js0012610",
  "nombre": "Asiento PVC con Respaldo Spark Cr M4 Azul",
  "seccion": "instalaciones",
  "grupo": "estadio",
  "subgrupo": "Asientos y sillas",
  "resumen": "Asiento con respaldo con apoyo lumbar para proporcionar el máximo confort.",
  "mini": {
   "src": "/catalogo/mini/js0012610.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Asiento con respaldo con apoyo lumbar para proporcionar el máximo confort. Asiento cerrado en todo su perímetro de apoyo sobre la grada para facilitar su limpieza. Polipropileno copolimero de primera calidad HD reciclable 100%.",
   "Material aditivado con estabilizador anti-UV. Tornillería no incluida. Peso 1,400 Kg.",
   "8 uds/caja. 120 und/palet. Otros colores y roturas de stock venta mínima por caja: 8 und."
  ],
  "puntos": [
   "Medidas de la caja: 44x80x60cm",
   "Peso: 12kg",
   "Medidas del palet: 230x120x80cm",
   "Peso: 170kg"
  ],
  "especificaciones": [
   [
    "Material",
    "Pvc"
   ],
   [
    "Deporte",
    "Multideporte"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012610.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "juego-postes-padel-aluminio-fijos-seccion-cuadrada-8080-mm",
  "id": "js0012353",
  "nombre": "Juego Postes Pádel Aluminio Fijos Sección Cuadrada 80×80 mm",
  "seccion": "instalaciones",
  "grupo": "mesas-postes-y-banquillo-de-jugadores",
  "subgrupo": "Postes de Tenis",
  "resumen": "Juego de dos postes fabricados en aluminio nervado de sección cuadrada de 80x80mm.",
  "mini": {
   "src": "/catalogo/mini/js0012353.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Juego de dos postes fabricados en aluminio nervado de sección cuadrada de 80x80mm. Diseñados para anclar al suelo mediante botes metálicos* (incluidos), empotrados en zapata de hormigón. Incluye carraca para poder tensar el cable de la red que se quiera colocar.",
   "Se fabrican para que la red quede a la altura reglamentaria de 92cm."
  ],
  "puntos": [
   "Los postes de sección cuadrada se introducen directamente en un bote de 90x90mm de sección y 25cm de profundidad",
   "Importante: Este producto se debe anclar siempre al suelo"
  ],
  "especificaciones": [
   [
    "Unidades",
    "2"
   ],
   [
    "Material",
    "Aluminio"
   ],
   [
    "Deporte",
    "Pádel, Reglamentación, Según UNE-EN 1510"
   ],
   [
    "Nivel",
    "Avanzado"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Equipamiento"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012353.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "kit-de-montaje-de-red-de-proteccion-superior",
  "id": "tg1375",
  "nombre": "Kit de Montaje de Red de Protección Superior",
  "seccion": "instalaciones",
  "grupo": "muebles",
  "subgrupo": "Cortinas Divisorias",
  "resumen": "Kit para fijación de redes de protección en cubiertas de instalaciones deportivas.",
  "mini": {
   "src": "/catalogo/mini/tg1375.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Kit para fijación de redes de protección en cubiertas de instalaciones deportivas."
  ],
  "puntos": [
   "Compuesto por: poleas (2), sierras de cable (4), tensores (2), mosquetones (60) y tornillos"
  ],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg1375.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "carro-portacolchonetas-200-x-100-4-ruedas",
  "id": "js0025203",
  "nombre": "Carro Portacolchonetas 200 X 100, 4 Ruedas",
  "seccion": "instalaciones",
  "grupo": "almacenamiento",
  "subgrupo": "Coche para Transporte de Material",
  "resumen": "Carro fabricado en estructura metálica lacada con pintura poliéster.",
  "mini": {
   "src": "/catalogo/mini/js0025203.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Carro fabricado en estructura metálica lacada con pintura poliéster. Provisto con dos ruedas fijas y giratorias para su fácil manejo."
  ],
  "puntos": [
   "Medidas: 2 x1 mts"
  ],
  "especificaciones": [
   [
    "Medidas",
    "2 x1 mts"
   ],
   [
    "Material",
    "Acero"
   ],
   [
    "Deporte",
    "Multideporte"
   ],
   [
    "Nivel de habilidad",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Portamaterial"
   ],
   [
    "País de origen",
    "Spain"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Peso",
    "Ancho",
    "Alto",
    "Profundo"
   ],
   "filas": [
    [
     "50.5kg",
     "20cm",
     "203cm",
     "100cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js0025203.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "kit-de-entrenamiento-2-bases-arco",
  "id": "tg2097",
  "nombre": "Kit de Entrenamiento 2 Bases + Arco",
  "seccion": "entrenamiento",
  "grupo": "material-de-entrenamiento",
  "subgrupo": "Arcos y Vallas",
  "resumen": "Kit de entrenamiento con 2 bases y 1 arco; Equipo ideal para uso en interiores o en césped sintético; Compuesto por dos bases para rellenar con arena y un arco de 25mm de altura 70cm; ancho: 55cm.",
  "mini": {
   "src": "/catalogo/mini/tg2097.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Kit de entrenamiento con 2 bases y 1 arco; Equipo ideal para uso en interiores o en césped sintético; Compuesto por dos bases para rellenar con arena y un arco de 25mm de altura 70cm; ancho: 55cm."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg2097.webp",
   "ancho": 600,
   "alto": 600
  },
  "destacado": true
 },
 {
  "slug": "chaleco",
  "id": "tg164",
  "nombre": "Chaleco",
  "seccion": "entrenamiento",
  "grupo": "entrenamiento-deportivo",
  "subgrupo": "Chalecos",
  "resumen": "Chalecos de malla especial que facilitan la transpiración.",
  "mini": {
   "src": "/catalogo/mini/tg164.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Chalecos de malla especial que facilitan la transpiración. Colores vivos para distinguir mejor a los equipos. Corte ancho para mayor libertad de movimientos.",
   "Dimensiones(S)."
  ],
  "puntos": [
   "Ancho: 48cm | Alto: 54cm(M)",
   "Anchura: 52cm | Altura: 65cm(L)",
   "Anchura: 59cm | Altura: 73cm(XL)",
   "Anchura: 64cm | Altura: 83cm"
  ],
  "especificaciones": [
   [
    "Ancho",
    "48cm |"
   ],
   [
    "Alto",
    "54cm(M)"
   ],
   [
    "Anchura",
    "52cm |"
   ],
   [
    "Altura",
    "65cm(L)"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg164.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "pletina-para-aro-tubo-deluxe-extraible",
  "id": "js0012963",
  "nombre": "Pletina para Aro Tubo Deluxe Extraíble",
  "seccion": "entrenamiento",
  "grupo": "material-de-entrenamiento",
  "subgrupo": "Bases, Conos, Delimitadores y Palos",
  "resumen": "Pletina para colocar en soporte de aro de canasta y permitir así poner y quitar el aro fácilmente, ideal para aros tubo (recomendado) y aros macizos Equipment.",
  "mini": {
   "src": "/catalogo/mini/js0012963.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Pletina para colocar en soporte de aro de canasta y permitir así poner y quitar el aro fácilmente, ideal para aros tubo (recomendado) y aros macizos Equipment. Se vende por unidad."
  ],
  "puntos": [
   "Medida con tornillos: 15x10x8,5cm",
   "Medida sin tornillos: 15x10x2cm"
  ],
  "especificaciones": [
   [
    "Material",
    "Hierro"
   ],
   [
    "Deporte",
    "Baloncesto"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Accesorio"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/js0012963.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "pared-de-entrenamiento-rebounder",
  "id": "tg2136",
  "nombre": "Pared de Entrenamiento Rebounder",
  "seccion": "entrenamiento",
  "grupo": "entrenamiento-deportivo",
  "subgrupo": "Rebotes",
  "resumen": "Muro de entrenamiento adaptable a cualquier deporte El ángulo de rebote se puede ajustar en función del objetivo de entrenamiento Puede tener múltiples usos, como entrenamiento de portero o pases de baloncesto.",
  "mini": {
   "src": "/catalogo/mini/tg2136.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Muro de entrenamiento adaptable a cualquier deporte El ángulo de rebote se puede ajustar en función del objetivo de entrenamiento Puede tener múltiples usos, como entrenamiento de portero o pases de baloncesto. Incluye cuatro estacas para fijación a césped natural Se entrega desmontado."
  ],
  "puntos": [
   "Dimensiones: Largo: 100cm",
   "Ancho: 100cm",
   "Profundidad: 80cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "100cm"
   ],
   [
    "Ancho",
    "100cm"
   ],
   [
    "Profundidad",
    "80cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2136.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "cesta-12-botellas-de-agua-de-pvc-grado-sin-botellas",
  "id": "tg2041",
  "nombre": "Cesta 12 Botellas de Agua de PVC Grado (sin Botellas)",
  "seccion": "entrenamiento",
  "grupo": "material-de-entrenamiento",
  "subgrupo": "Cestas, Botellas y Accesorios",
  "resumen": "Cesta con capacidad para 12 botellas de agua.",
  "mini": {
   "src": "/catalogo/mini/tg2041.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Cesta con capacidad para 12 botellas de agua. Fabricado en plástico resistente listo para su uso en interiores y exteriores. Botellas no incluidas.",
   "Dimensiones."
  ],
  "puntos": [
   "Largo: 45cm",
   "Anchura: 29cm",
   "Altura: 24cm",
   "Diámetro de la botella: 6,5cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "45cm"
   ],
   [
    "Anchura",
    "29cm"
   ],
   [
    "Altura",
    "24cm"
   ],
   [
    "Diámetro de la botella",
    "6,5cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2041.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "base-de-muneco-con-muelles",
  "id": "tg2145",
  "nombre": "Base de Muñeco con Muelles",
  "seccion": "entrenamiento",
  "grupo": "entrenamiento-deportivo",
  "subgrupo": "Entrenamiento de Campo",
  "resumen": "Base de goma resistente.",
  "mini": {
   "src": "/catalogo/mini/tg2145.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Base de goma resistente. Permite utilizar los muñecos en campos de hierba sintética o en pabellones. Sólo compatible con nuestro MUÑECO DUMMY CON MUELLES.",
   "Dimensiones."
  ],
  "puntos": [
   "Largo: 38cm",
   "Anchura: 26cm",
   "Altura: 26cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "38cm"
   ],
   [
    "Anchura",
    "26cm"
   ],
   [
    "Altura",
    "26cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2145.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "bolsa-escalera-agilidad-y-velocidad",
  "id": "tg2071",
  "nombre": "Bolsa Escalera Agilidad y Velocidad",
  "seccion": "entrenamiento",
  "grupo": "material-de-entrenamiento",
  "subgrupo": "Escaleras de Agilidad",
  "resumen": "Bolsa para transportar y guardar escaleras de velocidad y agilidad.",
  "mini": {
   "src": "/catalogo/mini/tg2071.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Bolsa para transportar y guardar escaleras de velocidad y agilidad."
  ],
  "puntos": [
   "Dimensión: Largo: 50cm | Ancho: 17cm | Alto: 10cm",
   "Capacidad: Escaleras de 5 peldaños: 6 unidades Escaleras de 10 peldaños: 4 unidades Escaleras de 21 peldaños: 1 unidades"
  ],
  "especificaciones": [
   [
    "Largo",
    "50cm |"
   ],
   [
    "Ancho",
    "17cm |"
   ],
   [
    "Alto",
    "10cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2071.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "desviador-de-balon-porteros",
  "id": "jsa005726",
  "nombre": "Desviador de Balón Porteros",
  "seccion": "entrenamiento",
  "grupo": "entrenamiento-deportivo",
  "subgrupo": "Entrenamiento de Portero",
  "resumen": "Domina tus reflejos y lleva tu entrenamiento como portero al siguiente nivel con el desviador de balón porteros.",
  "mini": {
   "src": "/catalogo/mini/jsa005726.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Domina tus reflejos y lleva tu entrenamiento como portero al siguiente nivel con el desviador de balón porteros. Características principales:"
  ],
  "puntos": [
   "Reacción rápida: Incluye múltiples puntos de impacto o paneles que se activan de forma impredecible para mejorar tu agilidad, coordinación ojo-mano y capacidad de reacción ante tiros inesperados",
   "Variabilidad en los ángulos: Con estructuras ajustables que permiten cambiar la dirección y altura de los disparos simulados, logrando diferentes escenarios de entrenamiento (a ras de suelo, medio aire, alta)",
   "Diseño robusto y duradero: Fabricado con materiales resistentes —como plástico de alta intensidad, goma EVA, aluminio u otros componentes reforzados— que soportan impactos repetidos sin deformarse ni romperse",
   "Ligero y portátil: Estructura plegable o desmontable para que puedas transportarlo fácilmente al campo, al gimnasio o al patio",
   "Ideal para entrenamientos individuales o sesiones grupales",
   "Facilidad de instalación: Se adapta sin complicaciones al marco de portería, al suelo o usa fijaciones incluidas",
   "Algunas versiones cuentan con base antideslizante o estacas para asegurar estabilidad",
   "Mejora integral del desempeño: Más allá de los reflejos, fomenta la mejora de la anticipación, el posicionamiento y la confianza, ya que te obliga a cubrir más espacio y a reaccionar rápidamente",
   "Beneficios para el portero:",
   "Potencia la confianza en situaciones reales de juego",
   "Aumenta la seguridad al lanzarse o ubicarse para desviar balones impredecibles",
   "Favorece la velocidad de recuperación tras cada acción",
   "Permite entrenar solo, con entrenador o con compañeros, adaptándose al nivel de cada quien. *No incluye fijaciones"
  ],
  "especificaciones": [
   [
    "Características principales",
    "-"
   ],
   [
    "Material",
    "Foam"
   ],
   [
    "Deporte",
    "Fútbol"
   ],
   [
    "Nivel de habilidad",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Precisión"
   ],
   [
    "País de origen",
    "China"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Peso",
    "Ancho",
    "Alto",
    "Profundo"
   ],
   "filas": [
    [
     "0kg",
     "0cm",
     "0cm",
     "0cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/jsa005726.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "kit-de-obstaculos-020",
  "id": "tg2045",
  "nombre": "Kit de Obstáculos 020",
  "seccion": "entrenamiento",
  "grupo": "material-de-entrenamiento",
  "subgrupo": "Kits de Obstáculos",
  "resumen": "Kit de obstáculos para diversos deportes.",
  "mini": {
   "src": "/catalogo/mini/tg2045.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Kit de obstáculos para diversos deportes. Adecuado para numerosas situaciones de entrenamiento. Para uso en exteriores o interiores.",
   "Colores surtidos."
  ],
  "puntos": [
   "Compuesto por: - Dos bases rígidas- Tres postes de 160cm- Dos fijaciones multidireccionales"
  ],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg2045.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "chaleco-sin-logo",
  "id": "tg110",
  "nombre": "Chaleco (sin Logo)",
  "seccion": "entrenamiento",
  "grupo": "entrenamiento-deportivo",
  "subgrupo": "Chalecos",
  "resumen": "Chalecos de malla especial que facilitan la transpiración.",
  "mini": {
   "src": "/catalogo/mini/tg110.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Chalecos de malla especial que facilitan la transpiración. Colores vivos para distinguir mejor a los equipos. Corte ancho para mayor libertad de movimientos.",
   "Modelo sin logotipo. Dimensiones(S)."
  ],
  "puntos": [
   "Ancho: 48cm | Alto: 54cm(M)",
   "Anchura: 52cm | Altura: 65cm(L)",
   "Anchura: 59cm | Altura: 73cm(XL)",
   "Anchura: 64cm | Altura: 83cm"
  ],
  "especificaciones": [
   [
    "Ancho",
    "48cm |"
   ],
   [
    "Alto",
    "54cm(M)"
   ],
   [
    "Anchura",
    "52cm |"
   ],
   [
    "Altura",
    "65cm(L)"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg110.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "pizarra-futbol-plegable-6090-cm",
  "id": "jsA000213",
  "nombre": "Pizarra Fútbol Plegable 60×90 cm",
  "seccion": "entrenamiento",
  "grupo": "material-de-entrenamiento",
  "subgrupo": "Pizarras tácticas",
  "resumen": "Pizarra con marco metálico, cantoneras y asas para su propio transporte.",
  "mini": {
   "src": "/catalogo/mini/jsA000213.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Pizarra con marco metálico, cantoneras y asas para su propio transporte. Indispensable para cualquier entrenador. Se puede plegar y facilitar así su traslado y guardado."
  ],
  "puntos": [
   "Medida: 90x60cm"
  ],
  "especificaciones": [
   [
    "Material",
    "Aluminio"
   ],
   [
    "Deporte",
    "Fútbol, Multideporte"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Pizarra"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/jsA000213.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "pared-de-entrenamiento-rebounder-doble",
  "id": "tg2142",
  "nombre": "Pared de Entrenamiento Rebounder Doble",
  "seccion": "entrenamiento",
  "grupo": "entrenamiento-deportivo",
  "subgrupo": "Rebotes",
  "resumen": "Doble pared de entrenamiento adaptable a diferentes deportes El ángulo de rebote se puede ajustar en función del objetivo del entrenamiento Puede ser polivalente, como entrenamiento de portero o pases bajos.",
  "mini": {
   "src": "/catalogo/mini/tg2142.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Doble pared de entrenamiento adaptable a diferentes deportes El ángulo de rebote se puede ajustar en función del objetivo del entrenamiento Puede ser polivalente, como entrenamiento de portero o pases bajos. Incluye estacas para fijación a césped natural Se entrega desmontado."
  ],
  "puntos": [
   "Dimensiones: Largo: 210cm Alto de la hamaca más alta: 120cm Altura de la hamaca más baja: 50cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "210cm"
   ],
   [
    "Alto de la hamaca más alta",
    "120cm"
   ],
   [
    "Altura de la hamaca más baja",
    "50cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2142.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "aku-ring-4-unidades",
  "id": "tg1915",
  "nombre": "Aku Ring (4 Unidades)",
  "seccion": "psicomotricidad",
  "grupo": "educacion-psicomotora",
  "subgrupo": "Actividades Colectivas",
  "resumen": "El Anillo Aku ofrece una combinación única de estimulación sensorial, valor educativo y aplicaciones prácticas en una variedad de entornos, incluidos entornos recreativos, educativos y de bienestar.",
  "mini": {
   "src": "/catalogo/mini/tg1915.webp",
   "ancho": 300,
   "alto": 300
  },
  "marca": "Gymnic",
  "parrafos": [
   "El Anillo Aku ofrece una combinación única de estimulación sensorial, valor educativo y aplicaciones prácticas en una variedad de entornos, incluidos entornos recreativos, educativos y de bienestar. Dimensiones."
  ],
  "puntos": [
   "Estimulación sensorial: las protuberancias del Anillo Aku imparten un impulso sensorial agradable, lo que lo hace adecuado para actividades de estimulación sensorial",
   "Actividades lúdicas y educativas: debido a su naturaleza táctil, el Aku Ring se puede utilizar en actividades lúdicas y educativas dirigidas al desarrollo y exploración sensorial",
   "Uso en piscinas: el Aku Ring se utiliza en piscinas para ejercicios de apnea y recuperación para mejorar control de la respiración y fitness general",
   "Diámetro: 17cm"
  ],
  "especificaciones": [
   [
    "Diámetro",
    "17cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1915.webp",
   "ancho": 600,
   "alto": 600
  },
  "destacado": true
 },
 {
  "slug": "raqueta-de-senalizacion-doble-cara-roja-verde",
  "id": "tg799",
  "nombre": "Raqueta de Señalización Doble Cara Roja/verde",
  "seccion": "psicomotricidad",
  "grupo": "educacion-viaria",
  "subgrupo": "Señales de Tráfico",
  "resumen": "Raqueta de señalización de doble cara.",
  "mini": {
   "src": "/catalogo/mini/tg799.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Raqueta de señalización de doble cara. Roja por un lado y verde por el otro. Uso obligatorio en transporte público para niños y jóvenes hasta 16 años.",
   "Equipo fabricado de conformidad con los requisitos legales exigidos: - Ley n.º 13/2006, de 17 de abril, sobre el transporte colectivo de niños- Dirección General de Tráfico (Orden n.º 26 348/2006, de 29 de diciembre)- Dirección General de Tráfico (Orden n.º 2716/2007).",
   "Dimensiones."
  ],
  "puntos": [
   "Largo: 47cm",
   "Ancho: 20cm",
   "Diámetro del cable: 3cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "47cm"
   ],
   [
    "Ancho",
    "20cm"
   ],
   [
    "Diámetro del cable",
    "3cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg799.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "arches-gonge",
  "id": "tg1770",
  "nombre": "Arches Gonge",
  "seccion": "psicomotricidad",
  "grupo": "educacion-psicomotora",
  "subgrupo": "Actividades de Gimnasia",
  "resumen": "Arcos multipropósito diseñados para permitir a los niños inventar nuevas formas de jugar y crear desafíos motores; Las posibilidades son infinitas.",
  "mini": {
   "src": "/catalogo/mini/tg1770.webp",
   "ancho": 300,
   "alto": 300
  },
  "marca": "Gonge",
  "parrafos": [
   "Arcos multipropósito diseñados para permitir a los niños inventar nuevas formas de jugar y crear desafíos motores; Las posibilidades son infinitas. Un arco se puede colocar con el lado curvo hacia arriba."
  ],
  "puntos": [
   "Formando un puente- o hacia abajo, transformándolo en una sierra",
   "Se pueden combinar varios Arcos para formar largos caminos, o incluso colocarlos uno encima del otro para entretener a los niños más aventureros",
   "Los arcos inspirarán a los niños a encontrar nuevas formas de desafiarse a sí mismos, limitados únicamente por su imaginación",
   "Edades: 2-15 años"
  ],
  "especificaciones": [
   [
    "Edades",
    "2-15 años"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1770.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "bicicleta-para-ninos",
  "id": "tg2221",
  "nombre": "Bicicleta para Niños",
  "seccion": "psicomotricidad",
  "grupo": "educacion-viaria",
  "subgrupo": "Vehículos",
  "resumen": "Fabricado en acero galvanizado y pintado con pintura epoxi.",
  "mini": {
   "src": "/catalogo/mini/tg2221.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Fabricado en acero galvanizado y pintado con pintura epoxi. Ruedas de goma con rodamientos. Manillar con empuñaduras de goma para un mejor agarre.",
   "Asiento de plástico resistente. Adecuado para niños de 3 a 10 años. Adecuado para niños que pesen hasta 50kg.",
   "Dimensiones."
  ],
  "puntos": [
   "Largo: 76cm",
   "Anchura: 45cm",
   "Altura del asiento: 35cm",
   "Nota: No se recomienda su uso en pavimentos irregulares, ya que podría acelerar el desgaste de las ruedas"
  ],
  "especificaciones": [
   [
    "Largo",
    "76cm"
   ],
   [
    "Anchura",
    "45cm"
   ],
   [
    "Altura del asiento",
    "35cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2221.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "carpeta-baloncesto-diamond",
  "id": "js0004681",
  "nombre": "Carpeta Baloncesto Diamond",
  "seccion": "psicomotricidad",
  "grupo": "educacion-psicomotora",
  "subgrupo": "Balones Multiusos",
  "resumen": "Carpeta de entrenamiento con cancha de basket de borrado fácil y magnética para colocación de fichas.",
  "mini": {
   "src": "/catalogo/mini/js0004681.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Carpeta de entrenamiento con cancha de basket de borrado fácil y magnética para colocación de fichas. Cuenta gráficos a color para dirigir el flujo del juego y optimizar estrategias. Incluye fichas imantadas y numeradas y rotulador.",
   "Impresa con campo completo y medio campo."
  ],
  "puntos": [
   "Medidas: 35x20cm"
  ],
  "especificaciones": [
   [
    "Medidas",
    "35x20cm"
   ],
   [
    "Material",
    "PVC"
   ],
   [
    "Deporte",
    "Baloncesto"
   ],
   [
    "Nivel de habilidad",
    "Avanzado"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Carpeta"
   ],
   [
    "País de origen",
    "China"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Peso",
    "Ancho",
    "Alto",
    "Profundo"
   ],
   "filas": [
    [
     "0.44kg",
     "2.5cm",
     "37.5cm",
     "21.5cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js0004681.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "raqueta-de-senalizacion-para-transporte-publico",
  "id": "tg801",
  "nombre": "Raqueta de Señalización para Transporte Público",
  "seccion": "psicomotricidad",
  "grupo": "educacion-viaria",
  "subgrupo": "Señales de Tráfico",
  "resumen": "Raqueta de señalización de doble cara.",
  "mini": {
   "src": "/catalogo/mini/tg801.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Raqueta de señalización de doble cara. Roja por ambas caras. Uso obligatorio en transporte público para niños y jóvenes hasta 16 años.",
   "Equipo fabricado de conformidad con los requisitos legales exigidos: - Ley n.º 13/2006, de 17 de abril, sobre el transporte colectivo de niños- Dirección General de Tráfico (Orden n.º 26 348/2006, de 29 de diciembre)- Dirección General de Tráfico (Orden n.º 2716/2007).",
   "Dimensiones."
  ],
  "puntos": [
   "Largo: 47cm",
   "Ancho: 20cm",
   "Diámetro mango: 3cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "47cm"
   ],
   [
    "Ancho",
    "20cm"
   ],
   [
    "Diámetro mango",
    "3cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg801.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "juego-de-26-fundas-con-letras-de-la-a-a-la-zp-conos",
  "id": "tg1735",
  "nombre": "Juego de 26 Fundas con Letras de la a a la Zp/conos",
  "seccion": "psicomotricidad",
  "grupo": "educacion-psicomotora",
  "subgrupo": "Conos",
  "resumen": "Set de 10 portadas coloridas con letras de la A a la Z El aprendizaje de las letras puede ser más fácil con este sencillo y divertido juego Se pueden componer palabras sencillas, secuencias, separar vocales de consonantes, etc.",
  "mini": {
   "src": "/catalogo/mini/tg1735.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Set de 10 portadas coloridas con letras de la A a la Z El aprendizaje de las letras puede ser más fácil con este sencillo y divertido juego Se pueden componer palabras sencillas, secuencias, separar vocales de consonantes, etc."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg1735.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "coche-de-pedales",
  "id": "tg2372",
  "nombre": "Coche de Pedales",
  "seccion": "psicomotricidad",
  "grupo": "educacion-viaria",
  "subgrupo": "Vehículos",
  "resumen": "Fabricado en hierro con pintura epoxi.",
  "mini": {
   "src": "/catalogo/mini/tg2372.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Fabricado en hierro con pintura epoxi. Ruedas hinchables resistentes a la abrasión. Asiento ergonómico con profundidad ajustable.",
   "Apto para varios tipos de suelo, incluidos suelos de hormigón, carreteras de ladrillo y carreteras asfaltadas. El carro grande tiene un sistema de freno de mano y de pedaleo hacia delante y hacia atrás. Dimensiones.",
   "Pequeño/Grande."
  ],
  "puntos": [
   "Longitud: 82cm/110cm",
   "Anchura: 49cm/59cm",
   "Altura del asiento: 29cm",
   "Nota: No se recomienda su uso en pavimentos irregulares, ya que podría acelerar el desgaste de las ruedas"
  ],
  "especificaciones": [
   [
    "Longitud",
    "82cm/110cm"
   ],
   [
    "Anchura",
    "49cm/59cm"
   ],
   [
    "Altura del asiento",
    "29cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2372.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "figura-escalera-grande-1008060-cm",
  "id": "js05084",
  "nombre": "Figura Escalera Grande 100×80×60 cm",
  "seccion": "psicomotricidad",
  "grupo": "educacion-psicomotora",
  "subgrupo": "Figuras de Espuma",
  "resumen": "Figura con forma de escalera Grande fabricada en poliuretano de 20kg de densidad y recubierta de polipiel.",
  "mini": {
   "src": "/catalogo/mini/js05084.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Figura con forma de escalera Grande fabricada en poliuretano de 20kg de densidad y recubierta de polipiel. Carro cremallera antilesión."
  ],
  "puntos": [
   "Medidas: 100x80x60cm"
  ],
  "especificaciones": [
   [
    "Material",
    "Poliuretano"
   ],
   [
    "Deporte",
    "Psicomotricidad"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Colchoneta"
   ]
  ],
  "variantes": {
   "cabeceras": [
    "Color",
    "Talla"
   ],
   "filas": [
    [
     "Amarillo/gris",
     "100x80x60 cm"
    ],
    [
     "Azul/verde",
     "100x80x60 cm"
    ]
   ]
  },
  "foto": {
   "src": "/catalogo/foto/js05084.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "juego-de-senales-de-trafico",
  "id": "tg2229",
  "nombre": "Juego de Señales de Tráfico",
  "seccion": "psicomotricidad",
  "grupo": "educacion-viaria",
  "subgrupo": "Señales de Tráfico",
  "resumen": "Juego de señales de tráfico para aprender.",
  "mini": {
   "src": "/catalogo/mini/tg2229.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Juego de señales de tráfico para aprender. Puede utilizarse para construir rutas de carretera para niños. No recomendado para autoescuelas.",
   "Dimensiones."
  ],
  "puntos": [
   "El kit consta de: tres bases, tres postes, seis conectores y nueve señales de tráfico",
   "Altura del palo: 80cm",
   "Longitud de la base: 17cm",
   "Anchura de la base: 12cm"
  ],
  "especificaciones": [
   [
    "El kit consta de",
    "tres bases, tres postes, seis conectores y nueve señales de tráfico"
   ],
   [
    "Altura del palo",
    "80cm"
   ],
   [
    "Longitud de la base",
    "17cm"
   ],
   [
    "Anchura de la base",
    "12cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2229.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "curso-infantil-con-12-piezas",
  "id": "tg2254",
  "nombre": "Curso Infantil con 12 Piezas",
  "seccion": "psicomotricidad",
  "grupo": "educacion-psicomotora",
  "subgrupo": "Kits de Psicomotricidad",
  "resumen": "Los elementos pueden combinarse de innumerables maneras, así que use su imaginación para definir todos los recorridos de equilibrio que puede construir.",
  "mini": {
   "src": "/catalogo/mini/tg2254.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Los elementos pueden combinarse de innumerables maneras, así que use su imaginación para definir todos los recorridos de equilibrio que puede construir. El nivel de dificultad puede variar para adaptarse a los niveles de desarrollo de los niños y puede construirse a diferentes alturas.",
   "El juego ofrece amplias oportunidades para divertirse, tanto individualmente como en grupo. Dimensiones."
  ],
  "puntos": [
   "Longitud: 450cm",
   "Anchura: 250cm",
   "Altura: 20-90cm"
  ],
  "especificaciones": [
   [
    "Longitud",
    "450cm"
   ],
   [
    "Anchura",
    "250cm"
   ],
   [
    "Altura",
    "20-90cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2254.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "patinete-ajustable",
  "id": "tg2482",
  "nombre": "Patinete Ajustable",
  "seccion": "psicomotricidad",
  "grupo": "educacion-viaria",
  "subgrupo": "Vehículos",
  "resumen": "Fabricado en hierro resistente y duradero.",
  "mini": {
   "src": "/catalogo/mini/tg2482.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Fabricado en hierro resistente y duradero. Modelo adecuado para niños de 9 a 16 años. Adaptable para alturas entre 145cm y 195cm.",
   "Excelente vehículo para desarrollar la coordinación motora y el equilibrio. Dimensiones."
  ],
  "puntos": [
   "Longitud: 83cm",
   "Ancho del reposapiés: 12cm",
   "Longitud del reposapiés: 30cm",
   "Diámetro de la rueda: 20cm",
   "Altura mínima del manillar: 75cm",
   "Altura máxima del manillar: 98cm",
   "Nota: No se recomienda su uso en pavimentos irregulares, ya que podría acelerar el desgaste de las ruedas"
  ],
  "especificaciones": [
   [
    "Longitud",
    "83cm"
   ],
   [
    "Ancho del reposapiés",
    "12cm"
   ],
   [
    "Longitud del reposapiés",
    "30cm"
   ],
   [
    "Diámetro de la rueda",
    "20cm"
   ],
   [
    "Altura mínima del manillar",
    "75cm"
   ],
   [
    "Altura máxima del manillar",
    "98cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2482.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "juego-de-bases-de-beisbol-de-goma",
  "id": "tg1401",
  "nombre": "Juego de Bases de Béisbol de Goma",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-alternativos",
  "subgrupo": "Béisbol",
  "resumen": "Juego de bases de goma para béisbol.",
  "mini": {
   "src": "/catalogo/mini/tg1401.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Juego de bases de goma para béisbol. Incluye 3 bases de campo y una «base de home». Dimensiones."
  ],
  "puntos": [
   "Bases de campo: 30x30cm",
   "Base de home: 42x42cm",
   "Rectángulo: 42x10cm"
  ],
  "especificaciones": [
   [
    "Bases de campo",
    "30x30cm"
   ],
   [
    "Base de home",
    "42x42cm"
   ],
   [
    "Rectángulo",
    "42x10cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1401.webp",
   "ancho": 600,
   "alto": 600
  },
  "destacado": true
 },
 {
  "slug": "juego-de-carrera-de-sacos-de-arpillera",
  "id": "tg1454",
  "nombre": "Juego de Carrera de Sacos de Arpillera",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-tradicionales",
  "subgrupo": "Carrera de Sacos y Zancos",
  "resumen": "Bolsa de arpillera para juego de carrera de sacos.",
  "mini": {
   "src": "/catalogo/mini/tg1454.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Bolsa de arpillera para juego de carrera de sacos. Apto para cualquier edad y ambiente lúdico."
  ],
  "puntos": [
   "Dimensiones: 90x50cm"
  ],
  "especificaciones": [
   [
    "Dimensiones",
    "90x50cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1454.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "juego-de-ajedrez-king",
  "id": "jsA005582",
  "nombre": "Juego de Ajedrez King",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-de-mesa",
  "subgrupo": "Ajedrez",
  "resumen": "Juego de ajedrez con tablero de madera plegable con un acabado de calidad para que adultos y niños puedan practicar este deporte.",
  "mini": {
   "src": "/catalogo/mini/jsA005582.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Juego de ajedrez con tablero de madera plegable con un acabado de calidad para que adultos y niños puedan practicar este deporte. Incluye casillas perfectamente definidas y notación alfanumérica para facilitar el aprendizaje y el análisis de las partidas. Las fichas también están fabricadas en madera e imantadas y están diseñadas en tono natural y marrón oscuro al igual que las casillas del tablero.",
   "Cuenta con sistema plegable con cierre metálico para facilitar su transporte y almacenado. Además en el interior del tablero cuenta con almohadillas para colocar las fichas mientras que no se utilizan."
  ],
  "puntos": [
   "Medida del tablero plegado: 39x19,5x4,5cm",
   "Medida del tablero abierto: 39x39x2,25cm",
   "Altura del rey: 8cm aprox"
  ],
  "especificaciones": [
   [
    "Material",
    "Madera"
   ],
   [
    "Deporte",
    "Recreativo"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Juego"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/jsA005582.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "cesta-para-frisbee",
  "id": "tg2428",
  "nombre": "Cesta para Frisbee",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-alternativos",
  "subgrupo": "Discos Voladores",
  "resumen": "Estructura diseñada como objetivo para lanzar el frisbee.",
  "mini": {
   "src": "/catalogo/mini/tg2428.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Estructura diseñada como objetivo para lanzar el frisbee. Las cadenas están dispuestas de manera que recogen el disco cuando cae, guiándolo hacia la cesta. Diseñado para jugar al aire libre en las condiciones más adversas.",
   "Modelo robusto para una mayor estabilidad. Dimensiones."
  ],
  "puntos": [
   "Altura: 138cm",
   "Diámetro: 70cm"
  ],
  "especificaciones": [
   [
    "Altura",
    "138cm"
   ],
   [
    "Diámetro",
    "70cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2428.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "cuerda-pp-con-asas-de-plastico-2-80-m",
  "id": "tg1490",
  "nombre": "Cuerda Pp con Asas de Plástico 2,80 m",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-tradicionales",
  "subgrupo": "Juego de Cuerda y Bufanda",
  "resumen": "Cuerda fabricada en polipropileno de 10mm de espesor Asas de plástico.",
  "mini": {
   "src": "/catalogo/mini/tg1490.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Cuerda fabricada en polipropileno de 10mm de espesor Asas de plástico. Colores surtidos."
  ],
  "puntos": [
   "Dimensiones: Largo cuerda: 280cm",
   "Largo total con asas: 310cm"
  ],
  "especificaciones": [
   [
    "Largo cuerda",
    "280cm"
   ],
   [
    "Largo total con asas",
    "310cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1490.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "juego-baloncesto-2-canastas",
  "id": "jsA005945",
  "nombre": "Juego Baloncesto 2 Canastas",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-de-mesa",
  "subgrupo": "Otros Juegos de Mesa",
  "resumen": "Juego de baloncesto tipo arcade diseñado para uso doméstico o espacios recreativos controlados.",
  "mini": {
   "src": "/catalogo/mini/jsA005945.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Juego de baloncesto tipo arcade diseñado para uso doméstico o espacios recreativos controlados. De estructura ligera y rampa inclinada que devuelve el balón tras cada lanzamiento. Fácil de montar y desmontar para ahorrar espacio de almacenamiento."
  ],
  "puntos": [
   "Incluye:",
   "2 balones hinchables de 13cm de diámetro",
   "Marco de baloncesto arcade",
   "Tablero de tiro de baloncesto de MDF duradero",
   "2 aros de baloncesto de 21cm de diámetro",
   "Red de bloqueo funcional en los dos lados",
   "Marcador electrónico y zumbadores con sonido especial",
   "Este requiere 3 pilas AAA (no incluidas)",
   "Medida montado: 62x122x162cm"
  ],
  "especificaciones": [
   [
    "Material",
    "PP, PVC, Poliéster"
   ],
   [
    "Deporte",
    "Baloncesto, Juego"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Recreativo"
   ],
   [
    "Tipo de producto",
    "Juego"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/jsA005945.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "cesta-para-lanzamiento-de-discos-voladores",
  "id": "tg1418",
  "nombre": "Cesta para Lanzamiento de Discos Voladores",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-alternativos",
  "subgrupo": "Juegos de Lanzamiento",
  "resumen": "Cesta para lanzar platillos voladores También se puede utilizar para otros juegos, como lanzar “pufs” o pequeñas bolas de espuma.",
  "mini": {
   "src": "/catalogo/mini/tg1418.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Cesta para lanzar platillos voladores También se puede utilizar para otros juegos, como lanzar “pufs” o pequeñas bolas de espuma."
  ],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg1418.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "boccia-kit-8-bolas",
  "id": "tg1424",
  "nombre": "Boccia Kit 8 Bolas",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-tradicionales",
  "subgrupo": "Juego de Celosía y Petanca",
  "resumen": "Este modelo de iniciación a la petanca es uno de los juegos más jugados en la playa.",
  "mini": {
   "src": "/catalogo/mini/tg1424.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Este modelo de iniciación a la petanca es uno de los juegos más jugados en la playa. Compuesto por ocho bolas de cuatro colores diferentes y una bola blanca más pequeña. Dimensiones."
  ],
  "puntos": [
   "Largo: 32cm",
   "Ancho: 20cm",
   "Diámetro de la bola: 8cm"
  ],
  "especificaciones": [
   [
    "Largo",
    "32cm"
   ],
   [
    "Ancho",
    "20cm"
   ],
   [
    "Diámetro de la bola",
    "8cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg1424.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "juego-de-ajedrez-queen",
  "id": "jsA005583",
  "nombre": "Juego de Ajedrez Queen",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-de-mesa",
  "subgrupo": "Ajedrez",
  "resumen": "Juego de ajedrez con tablero de madera plegable con un acabado de calidad para que adultos y niños puedan practicar este deporte.",
  "mini": {
   "src": "/catalogo/mini/jsA005583.webp",
   "ancho": 360,
   "alto": 360
  },
  "parrafos": [
   "Juego de ajedrez con tablero de madera plegable con un acabado de calidad para que adultos y niños puedan practicar este deporte. Incluye casillas perfectamente definidas y notación alfanumérica para facilitar el aprendizaje y el análisis de las partidas. Las fichas también están fabricadas en madera e imantadas y están diseñadas en tono natural y marrón oscuro al igual que las casillas del tablero.",
   "Cuenta con sistema plegable con cierre metálico para facilitar su transporte y almacenado. Además en el interior del tablero cuenta con almohadillas para colocar las fichas mientras que no se utilizan."
  ],
  "puntos": [
   "Medida del tablero plegado: 29,5x14,25x4,5cm",
   "Medida del tablero abierto: 29,5x28,7x2,25cm",
   "Altura del rey: 5,7cm aprox"
  ],
  "especificaciones": [
   [
    "Material",
    "Madera"
   ],
   [
    "Deporte",
    "Recreativo"
   ],
   [
    "Nivel",
    "Intermedio"
   ],
   [
    "Uso",
    "Colectivo"
   ],
   [
    "Tipo de producto",
    "Juego"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/jsA005583.webp",
   "ancho": 800,
   "alto": 800
  }
 },
 {
  "slug": "futbolin-sintra",
  "id": "tg2375",
  "nombre": "Futbolín Sintra",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-alternativos",
  "subgrupo": "Futbolín",
  "resumen": "Mesa de futbolín con mueble de contrachapado y patas de madera de pino.",
  "mini": {
   "src": "/catalogo/mini/tg2375.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Mesa de futbolín con mueble de contrachapado y patas de madera de pino. Equipos a elegir por el cliente. Puntuación no incluida.",
   "Cualquier opción disponible incluye dos bolas. Opciones disponibles: - Monedero: inicio del juego con o sin monedas; - Barras empotradas: evitan que durante el juego los palos pasen al otro lado de la mesa, evitando lesiones (opción excelente para niños); - Acrílico: evita que la bola salga del terreno de juego (opción ideal para colegios).",
   "Dimensiones."
  ],
  "puntos": [
   "Longitud: 145cm",
   "Ancho: 70cm",
   "Altura: 92cm"
  ],
  "especificaciones": [
   [
    "Longitud",
    "145cm"
   ],
   [
    "Ancho",
    "70cm"
   ],
   [
    "Altura",
    "92cm"
   ]
  ],
  "foto": {
   "src": "/catalogo/foto/tg2375.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "balon-multiusos-pvc",
  "id": "tg151",
  "nombre": "Balón Multiusos PVC",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-tradicionales",
  "subgrupo": "Juego de Mata",
  "resumen": "Balón multiusos fabricado en PVC Puede utilizarse para iniciar diversos deportes, como baloncesto, balonmano u otros juegos recreativos.",
  "mini": {
   "src": "/catalogo/mini/tg151.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [
   "Balón multiusos fabricado en PVC Puede utilizarse para iniciar diversos deportes, como baloncesto, balonmano u otros juegos recreativos."
  ],
  "puntos": [
   "Disponible en los siguientes diámetros: 11cm, 14cm y 17cm"
  ],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg151.webp",
   "ancho": 600,
   "alto": 600
  }
 },
 {
  "slug": "colocar-2-barajas-de-cartas-canasta",
  "id": "tg1508",
  "nombre": "Colocar. 2 Barajas de Cartas Canasta",
  "seccion": "ocio-y-recreo",
  "grupo": "juegos-de-mesa",
  "subgrupo": "Otros Juegos de Mesa",
  "resumen": "Juego de 2 barajas de naipes de Canasta Embalaje de cartón Cartas en tarjeta de plástico.",
  "mini": {
   "src": "/catalogo/mini/tg1508.webp",
   "ancho": 300,
   "alto": 300
  },
  "parrafos": [],
  "puntos": [],
  "especificaciones": [],
  "foto": {
   "src": "/catalogo/foto/tg1508.webp",
   "ancho": 600,
   "alto": 600
  }
 }
] as Producto[];

export const seccionPorSlug = (slug: string) => SECCIONES.find((s) => s.slug === slug);
export const productoPorSlug = (slug: string) => PRODUCTOS.find((p) => p.slug === slug);
export const productosDe = (slug: SeccionSlug) => PRODUCTOS.filter((p) => p.seccion === slug);
