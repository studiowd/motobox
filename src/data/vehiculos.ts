export type TipoVehiculo = "auto" | "moto";
export type EstadoVehiculo = "disponible" | "reservado" | "vendido";

export interface Vehiculo {
  slug: string; // URL única sin espacios ni tildes (ej: "aprilia-rs-457-2025")
  tipo: TipoVehiculo;
  estado: EstadoVehiculo;
  marca: string;
  modelo: string;
  version: string;
  anio: number;
  km: number;
  precio: string; // Ej: "USD 8.500" o "$ 14.500.000"
  transmision: string;
  combustible: string;
  cilindradaOMotor: string;
  color: string;
  fotos: string[]; // La primera [0] es la portada de la tarjeta
  destacados: string[];
  descripcion: string;
  fechaPublicacion: string; // YYYY-MM-DD
}

export const vehiculos: Vehiculo[] = [
  {
    slug: "honda-twister-250-2010",
    tipo: "moto",
    estado: "disponible",
    marca: "Honda",
    modelo: "Twister",
    version: "CBX 250 Carburador",
    anio: 2010,
    km: 109000,
    precio: "USD 3.900",
    transmision: "Manual 6 velocidades",
    combustible: "Nafta",
    cilindradaOMotor: "249 cc",
    color: "Roja",
    fotos: [
      "https://pub-804fbc180fcb4c0d895ad136b3f91ede.r2.dev/images/motos/service-fz.jpeg",
      "https://pub-804fbc180fcb4c0d895ad136b3f91ede.r2.dev/images/motos/mantenimiento-de-motos-speedy-2.jpg",
    ],
    destacados: [
      "Service preventivo y puesta a punto recién hechos en Moto Box",
      "Carburación, válvulas y sistema de carga verificados",
      "Transmisión y cubiertas en excelente estado",
      "Documentación al día, lista para transferir",
    ],
    descripcion:
      "Unidad seleccionada y revisada íntegramente en Moto Box. Mantenimiento al día, sin caídas ni detalles estéticos. Se entrega lista para transferir en Hurlingham.",
    fechaPublicacion: "2026-11-28",
  },
  {
    slug: "volkswagen-golf-tsi-2019",
    tipo: "auto",
    estado: "disponible",
    marca: "Volkswagen",
    modelo: "Golf",
    version: "1.4 TSI Comfortline DSG",
    anio: 2019,
    km: 68000,
    precio: "USD 19.800",
    transmision: "Automática DSG 7 vel.",
    combustible: "Nafta",
    cilindradaOMotor: "1.4 Turbo 150 CV",
    color: "Gris Platino",
    fotos: [
      "https://pub-804fbc180fcb4c0d895ad136b3f91ede.r2.dev/images/motos/Gemini_Generated_Image_qbvxkuqbvxkuqbvx.jfif",
      "https://pub-804fbc180fcb4c0d895ad136b3f91ede.r2.dev/images/motos/asdasdad.webp",
    ],
    destacados: [
      "Carrocería y pintura verificadas por Taller Cantón",
      "Tratamiento acrílico y terminación estética recién realizados",
      "Cubiertas al 80% y servicios oficiales",
      "Titular al día, listo para transferir",
    ],
    descripcion:
      "Vehículo revisado por nuestro equipo técnico. Línea original intacta, interior cuidado y estética exterior recién terminada en Taller Cantón.",
    fechaPublicacion: "2026-11-28",
  },
  {
    slug: "benelli-tnt-300-2021",
    tipo: "moto",
    estado: "disponible",
    marca: "Benelli",
    modelo: "TNT 300",
    version: "300cc Bicilíndrica Inyección",
    anio: 2021,
    km: 18200,
    precio: "USD 5.400",
    transmision: "Manual 6 velocidades",
    combustible: "Nafta",
    cilindradaOMotor: "300 cc Bicilíndrico",
    color: "Negro / Rojo",
    fotos: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    ],
    destacados: [
      "Pintura y terminación estética realizada en Taller Cantón",
      "Escaneo completo sin fallas con JDiag M400 Pro",
      "Cambio de aceite sintético y filtros recién efectuado",
      "Lista para transferir en Hurlingham",
    ],
    descripcion:
      "Benelli TNT 300 impecable por donde se la mire. Pasó por nuestro sector de estética y pintura y cuenta con control mecánico y electrónico completo.",
    fechaPublicacion: "2026-11-28",
  },
  {
    slug: "ford-focus-titanium-2018",
    tipo: "auto",
    estado: "disponible",
    marca: "Ford",
    modelo: "Focus III",
    version: "2.0 Titanium Manual",
    anio: 2018,
    km: 79500,
    precio: "USD 15.200",
    transmision: "Manual 5 velocidades",
    combustible: "Nafta",
    cilindradaOMotor: "2.0 Duratec 170 CV",
    color: "Azul Aurora",
    fotos: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
    ],
    destacados: [
      "Paneles y líneas originales verificados en taller",
      "Abrillantado y protección de laca recién terminados",
      "Equipamiento full: techo, cuero, pantalla y cámara",
      "Papeles al día, sin deudas",
    ],
    descripcion:
      "Versión tope de gama en excelente estado general. Carrocería sin detalles, interior muy cuidado y terminación exterior realizada por nuestro equipo.",
    fechaPublicacion: "2026-11-28",
  },
  {
    slug: "bajaj-dominar-400-2023",
    tipo: "moto",
    estado: "reservado",
    marca: "Bajaj",
    modelo: "Dominar 400",
    version: "UG Tourer ABS",
    anio: 2023,
    km: 9400,
    precio: "USD 4.800",
    transmision: "Manual 6 velocidades",
    combustible: "Nafta",
    cilindradaOMotor: "373 cc Monocilíndrico",
    color: "Verde Savanna",
    fotos: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1200&q=80",
    ],
    destacados: [
      "Diagnóstico de motor y ABS verificado con JDiag M400 Pro",
      "Accesorios touring incluidos (parabrisas, defensas y baúl)",
      "Cubiertas originales con muy poco desgaste",
      "Segundo dueño, carpeta completa",
    ],
    descripcion:
      "Dominar 400 UG lista para rutear. Mantenimiento preventivo al día en Moto Box, escaneo electrónico limpio y estética original conservada.",
    fechaPublicacion: "2026-11-28",
  },
  {
    slug: "peugeot-208-feline-2022",
    tipo: "auto",
    estado: "vendido",
    marca: "Peugeot",
    modelo: "208",
    version: "1.6 Feline Tiptronic",
    anio: 2022,
    km: 41000,
    precio: "USD 17.500",
    transmision: "Automática 6 vel.",
    combustible: "Nafta",
    cilindradaOMotor: "1.6 VTi 115 CV",
    color: "Blanco Nacarado",
    fotos: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    ],
    destacados: [
      "Pintura original verificada por Taller Cantón",
      "Techo panorámico, tablero i-Cockpit 3D y ADAS",
      "Unidad entregada en Hurlingham",
    ],
    descripcion:
      "Unidad seleccionada y entregada a través de Taller Cantón en Hurlingham.",
    fechaPublicacion: "2026-11-20",
  },
];