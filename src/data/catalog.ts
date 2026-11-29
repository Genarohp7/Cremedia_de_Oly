import { assetPath } from "@/lib/asset-path";

export type CatalogCategory = {
  id: string;
  name: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  illustration?: string;
  order: number;
  imageWidth?: number;
  imageHeight?: number;
  subcategories?: CatalogSubcategory[];
};

export type CatalogSubcategory = {
  id: string;
  name: string;
  order: number;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export type CatalogProduct = {
  id: string;
  name: string;
  categoryId: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  imageWidth?: number;
  imageHeight?: number;
  description?: string;
  price?: number;
  subcategoryId?: string;
};

export const catalogCategories: CatalogCategory[] = [
  { id: "semillas", name: "Semillas", description: "Semillas, frutos secos y complementos del catálogo.", image: assetPath("/images/catalog/branded/category-semillas-branded.webp"), illustration: assetPath("/images/illustrations/gourmet-pattern.svg"), imageWidth: 1280, imageHeight: 853, order: 1 },
  { id: "productos-oaxaquenos", name: "Productos oaxaqueños", description: "Productos tradicionales de la selección oaxaqueña.", image: assetPath("/images/catalog/branded/category-productos-oaxaquenos-branded.webp"), illustration: assetPath("/images/illustrations/register-mark.svg"), imageWidth: 1280, imageHeight: 853, order: 2 },
  { id: "lacteos-derivados", name: "Lácteos y derivados", description: "Lácteos y preparaciones derivadas disponibles en el catálogo.", image: assetPath("/images/catalog/branded/category-lacteos-branded.webp"), illustration: assetPath("/images/illustrations/cheese-wheel.svg"), imageWidth: 1280, imageHeight: 853, order: 3 },
  { id: "jaleas-miel", name: "Jaleas y miel", description: "Jaleas y miel reunidas en una selección breve.", image: assetPath("/images/catalog/branded/category-jaleas-miel-branded.webp"), illustration: assetPath("/images/illustrations/gourmet-pattern.svg"), imageWidth: 1280, imageHeight: 853, order: 4 },
  { id: "panaderia-artesanal", name: "Panadería artesanal", description: "Panes y piezas tradicionales del catálogo.", image: assetPath("/images/catalog/branded/category-panaderia-branded.webp"), illustration: assetPath("/images/illustrations/register-mark.svg"), imageWidth: 1280, imageHeight: 853, order: 5 },
  {
    id: "quesos",
    name: "Quesos",
    description: "Una selección de quesos nacionales y de importación para cada gusto y paladar.",
    image: assetPath("/images/products/client/web/nov-2026/seleccion-quesos-botella.webp"),
    imageAlt: "Selección de quesos disponibles en Cremería D’Oly",
    imageFit: "contain",
    imageWidth: 1254,
    imageHeight: 1254,
    order: 6,
    subcategories: [
      { id: "suaves", name: "Suaves", order: 1 },
      { id: "semi-duros", name: "Semi-duros", order: 2 },
      { id: "duros", name: "Duros", order: 3 }
    ]
  },
  { id: "carnes-embutidos", name: "Charcutería", description: "Charcutería nacional y de importación.", image: assetPath("/images/products/client/web/longaniza.webp"), imageAlt: "Longaniza disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1200, imageHeight: 960, order: 7 },
  { id: "productos-frescos", name: "Productos frescos", description: "Productos frescos que complementan el catálogo.", image: assetPath("/images/products/client/web/homologated/huevos-homologado.webp"), imageAlt: "Huevos disponibles en Cremería D’Oly", imageFit: "contain", imageWidth: 730, imageHeight: 1200, order: 8 },
  { id: "despensa-gourmet", name: "Despensa gourmet", description: "Una selección de productos y especialidades para complementar cada mesa.", image: assetPath("/images/products/client/web/nov-2026/pesto-ravioli.webp"), imageAlt: "Pesto y ravioli disponibles en Cremería D’Oly", imageFit: "contain", imageWidth: 1536, imageHeight: 1024, order: 9 }
];

export const catalogProducts: CatalogProduct[] = [
  { id: "nuez", name: "Nuez", categoryId: "semillas" },
  { id: "almendra", name: "Almendra", categoryId: "semillas" },
  { id: "arandano", name: "Arándano", categoryId: "semillas" },
  { id: "cacahuate-sin-sal", name: "Cacahuate sin sal", categoryId: "semillas" },
  { id: "datiles", name: "Dátiles", categoryId: "semillas" },
  { id: "ciruela-sin-hueso", name: "Ciruela sin hueso", categoryId: "semillas" },
  { id: "pimienta-negra-bola", name: "Pimienta negra bola", categoryId: "semillas" },
  { id: "ajonjoli-tostado", name: "Ajonjolí tostado", categoryId: "semillas" },
  { id: "granola", name: "Granola", categoryId: "semillas" },
  { id: "tlayudas", name: "Tlayudas", categoryId: "productos-oaxaquenos" },
  { id: "asiento", name: "Asiento", categoryId: "productos-oaxaquenos" },
  { id: "chapulines", name: "Chapulines", categoryId: "productos-oaxaquenos" },
  { id: "totopos", name: "Totopos", categoryId: "productos-oaxaquenos" },
  { id: "cacahuate-con-ajo", name: "Cacahuate con ajo", categoryId: "productos-oaxaquenos" },
  { id: "mole-negro", name: "Mole negro", categoryId: "productos-oaxaquenos" },
  { id: "mole-rojo", name: "Mole rojo", categoryId: "productos-oaxaquenos" },
  { id: "mole-colorado", name: "Mole colorado", categoryId: "productos-oaxaquenos" },
  { id: "natas", name: "Natas", categoryId: "lacteos-derivados" },
  { id: "cremas", name: "Cremas", categoryId: "lacteos-derivados" },
  { id: "mantequilla-hierbas-ajo", name: "Mantequilla de hierbas finas y ajo", categoryId: "lacteos-derivados" },
  { id: "jaleas", name: "Jaleas", categoryId: "jaleas-miel" },
  { id: "miel", name: "Miel", categoryId: "jaleas-miel" },
  { id: "pan-de-oaxaca", name: "Pan de Oaxaca", categoryId: "panaderia-artesanal" },
  { id: "marranitos-piloncillo", name: "Marranitos de piloncillo", categoryId: "panaderia-artesanal" },
  { id: "queso-oaxaca", name: "Queso Oaxaca", categoryId: "quesos", subcategoryId: "suaves", image: assetPath("/images/products/client/web/queso-oaxaca.webp"), imageAlt: "Queso Oaxaca de Cremería D’Oly", imageFit: "contain", imageWidth: 1200, imageHeight: 960 },
  { id: "queso-panela", name: "Queso Panela", categoryId: "quesos", subcategoryId: "suaves", image: assetPath("/images/products/client/web/queso-panela.webp"), imageAlt: "Queso Panela de Cremería D’Oly", imageFit: "contain", imageWidth: 1200, imageHeight: 960 },
  { id: "doble-crema", name: "Doble Crema", categoryId: "quesos", subcategoryId: "suaves" },
  { id: "queso-feta", name: "Queso Feta", categoryId: "quesos", subcategoryId: "suaves" },
  { id: "queso-cabra", name: "Queso de Cabra", categoryId: "quesos", subcategoryId: "suaves" },
  { id: "canasto", name: "Canasto", categoryId: "quesos", subcategoryId: "suaves" },
  { id: "mozzarella", name: "Mozzarella", categoryId: "quesos", subcategoryId: "suaves" },
  { id: "requeson-ricotta", name: "Requesón o Ricotta", categoryId: "quesos", subcategoryId: "suaves" },
  { id: "adobera", name: "Adobera (Queso tipo Ranchero)", categoryId: "quesos", subcategoryId: "suaves" },
  { id: "manchego", name: "Manchego", categoryId: "quesos", subcategoryId: "semi-duros" },
  { id: "chihuahua", name: "Chihuahua", categoryId: "quesos", subcategoryId: "semi-duros" },
  { id: "gouda-holandes", name: "Gouda Holandés", categoryId: "quesos", subcategoryId: "semi-duros", image: assetPath("/images/products/client/web/homologated/gouda-holandes-homologado.webp"), imageAlt: "Queso Gouda Holandés disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1200, imageHeight: 960 },
  { id: "gouda", name: "Gouda", categoryId: "quesos", subcategoryId: "semi-duros" },
  { id: "edam", name: "Edam", categoryId: "quesos", subcategoryId: "semi-duros" },
  { id: "port-salut", name: "Port Salut", categoryId: "quesos", subcategoryId: "semi-duros" },
  { id: "queso-cheddar", name: "Queso Cheddar", categoryId: "quesos", subcategoryId: "semi-duros", image: assetPath("/images/products/client/web/homologated/queso-cheddar-homologado.webp"), imageAlt: "Queso Cheddar disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 712, imageHeight: 1200 },
  { id: "monterrey-jack", name: "Monterrey Jack", categoryId: "quesos", subcategoryId: "semi-duros", image: assetPath("/images/products/client/web/nov-2026/monterrey-jack.webp"), imageAlt: "Queso Monterrey Jack disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1536, imageHeight: 1024 },
  { id: "pepper-jack", name: "Pepper Jack", categoryId: "quesos", subcategoryId: "semi-duros", image: assetPath("/images/products/client/web/nov-2026/pepper-jack.webp"), imageAlt: "Queso Pepper Jack disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1536, imageHeight: 1024 },
  { id: "marble-jack", name: "Marble Jack", categoryId: "quesos", subcategoryId: "semi-duros", image: assetPath("/images/products/client/web/nov-2026/marble-jack.webp"), imageAlt: "Queso Marble Jack disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1290, imageHeight: 1219 },
  { id: "cotija", name: "Cotija", categoryId: "quesos", subcategoryId: "duros" },
  { id: "parmesano", name: "Parmesano", categoryId: "quesos", subcategoryId: "duros" },
  { id: "anejo", name: "Añejo", categoryId: "quesos", subcategoryId: "duros" },
  { id: "pecorino", name: "Pecorino", categoryId: "quesos", subcategoryId: "duros" },
  { id: "manchego-oveja", name: "Manchego de Oveja", categoryId: "quesos", subcategoryId: "duros" },
  { id: "jamon-pierna", name: "Jamón de pierna", categoryId: "carnes-embutidos" },
  { id: "jamon-pavo", name: "Jamón de pavo", categoryId: "carnes-embutidos" },
  { id: "jamon-serrano", name: "Jamón Serrano", categoryId: "carnes-embutidos", image: assetPath("/images/products/client/web/homologated/jamon-serrano-homologado.webp"), imageAlt: "Jamón serrano disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1100, imageHeight: 1200 },
  { id: "salami", name: "Salami", categoryId: "carnes-embutidos" },
  { id: "pepperoni", name: "Pepperoni", categoryId: "carnes-embutidos" },
  { id: "lomo-canadiense", name: "Lomo canadiense", categoryId: "carnes-embutidos" },
  { id: "lomo-embuchado", name: "Lomo embuchado", categoryId: "carnes-embutidos" },
  { id: "chorizo-espanol", name: "Chorizo español", categoryId: "carnes-embutidos" },
  { id: "longaniza", name: "Longaniza", categoryId: "carnes-embutidos", image: assetPath("/images/products/client/web/longaniza.webp"), imageAlt: "Longaniza disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1200, imageHeight: 960 },
  { id: "chorizo-pamplona", name: "Chorizo Pamplona", categoryId: "carnes-embutidos" },
  { id: "salchicha-carne-pavo", name: "Salchicha de carne y pavo", categoryId: "carnes-embutidos" },
  { id: "queso-puerco", name: "Queso de puerco", categoryId: "carnes-embutidos" },
  { id: "salamanca", name: "Salamanca", categoryId: "carnes-embutidos" },
  { id: "cecina", name: "Cecina", categoryId: "carnes-embutidos", image: assetPath("/images/products/client/web/homologated/cecina-homologado.webp"), imageAlt: "Cecina disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1122, imageHeight: 1200 },
  { id: "huevos", name: "Huevos", categoryId: "productos-frescos", image: assetPath("/images/products/client/web/homologated/huevos-homologado.webp"), imageAlt: "Huevos disponibles en Cremería D’Oly", imageFit: "contain", imageWidth: 730, imageHeight: 1200 },
  { id: "flor-jamaica", name: "Flor de Jamaica", categoryId: "despensa-gourmet", image: assetPath("/images/products/client/web/nov-2026/flor-jamaica.webp"), imageAlt: "Flor de Jamaica disponible en Cremería D’Oly", imageFit: "contain", imageWidth: 1199, imageHeight: 1312 },
  { id: "nuez-enchilada", name: "Nuez enchilada", categoryId: "despensa-gourmet" },
  { id: "mango-enchilado", name: "Mango enchilado", categoryId: "despensa-gourmet" },
  { id: "pina-enchilada", name: "Piña enchilada", categoryId: "despensa-gourmet" },
  { id: "pesto-rojo", name: "Pesto rojo", categoryId: "despensa-gourmet" },
  { id: "pesto-genoves", name: "Pesto genovés", categoryId: "despensa-gourmet" },
  { id: "ravioli", name: "Ravioli", categoryId: "despensa-gourmet" }
];
