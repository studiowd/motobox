

import { getWhatsAppUrl, type WhatsAppTopic } from "../utils/whatsapp";

export const MOSTRAR_PRECIOS = true;

export interface PrecioServicio {
  id: string;
  servicio: string;
  precio: string;
  unidad?: string;
  detalle: string;
  whatsappTopic: WhatsAppTopic;
  mensajeWhatsapp: string;
}

export const PRECIOS_AUTOS_CHAPA: PrecioServicio[] = [
  {
    id: "pano-pintura",
    servicio: "Pintura automotriz por paño",
    precio: "A cotizar",
    unidad: "por pieza / paño",
    detalle:
      "Incluye preparación de superficie, igualación de color original (Match Color) y barniz alto brillo. Varía según tamaño del panel y tipo de pintura (bicapa/tricapa).",
    whatsappTopic: "chapa",
    mensajeWhatsapp:
      "Hola Taller Cantón! Quiero consultar por pintura de paño para mi auto (modelo y fotos):",
  },
  {
    id: "paragolpes-reparacion",
    servicio: "Reparación y pintura de paragolpes",
    precio: "A cotizar",
    unidad: "según daño",
    detalle:
      "Recuperación de raspones o fisuras leves, promotor de adherencia plástico, color y laca. Sujeto a revisión presencial de soportes y encastres.",
    whatsappTopic: "chapa",
    mensajeWhatsapp:
      "Hola Taller Cantón! Quiero consultar un estimado para reparar y pintar el paragolpes de mi auto:",
  },
  {
    id: "desabollado-chapa",
    servicio: "Chapa y desabollado artesanal",
    precio: "A cotizar",
    unidad: "según golpe",
    detalle:
      "Bollos de estacionamiento, puertas o guardabarros. Enviando fotos damos una idea aproximada; el valor real se define viendo el acceso al panel en el taller.",
    whatsappTopic: "chapa",
    mensajeWhatsapp:
      "Hola Taller Cantón! Quiero pedir una orientación aproximada por chapa y desabollado (adjunto fotos):",
  },
];

export const PRECIOS_ESTETICA: PrecioServicio[] = [
  {
    id: "pulido-opticas",
    servicio: "Restauración y pulido de ópticas",
    precio: "A cotizar",
    unidad: "el par",
    detalle:
      "Lijado progresivo, pulido técnico y sellado protector UV para devolver transparencia y mejorar la iluminación nocturna.",
    whatsappTopic: "estetica",
    mensajeWhatsapp:
      "Hola Taller Cantón! Quiero consultar turno y valor para restauración de ópticas de mi vehículo:",
  },
  {
    id: "abrillantado-auto",
    servicio: "Abrillantado y realce de pintura (Auto)",
    precio: "A cotizar",
    unidad: "según tamaño",
    detalle:
      "Descontaminado, pulido de realce para atenuar marcas de lavado superficiales y sellado protector. Precio final según segmento (hatch, sedán, SUV/pick-up).",
    whatsappTopic: "estetica",
    mensajeWhatsapp:
      "Hola Taller Cantón! Quiero consultar por abrillantado / pulido de pintura para mi auto (marca y modelo):",
  },
  {
    id: "correccion-laca",
    servicio: "Corrección de barniz y rayones superficiales",
    precio: "A cotizar",
    unidad: "evaluación previa",
    detalle:
      "Trabajo en etapas sobre micro-rayas y roces que no llegaron a la base. Requiere inspección presencial bajo luz técnica.",
    whatsappTopic: "estetica",
    mensajeWhatsapp:
      "Hola Taller Cantón! Quiero coordinar para que vean la pintura de mi vehículo y cotizar corrección/pulido:",
  },
];

export const PRECIOS_MOTO_SERVICE: PrecioServicio[] = [
  {
    id: "service-baja-cc",
    servicio: "Service preventivo (110cc a 250cc)",
    precio: "A cotizar",
    unidad: "según modelo y km",
    detalle:
      "Cambio de aceite y filtros, limpieza/lubricación/tensado de cadena, control de frenos, fluidos, luces y repaso con torquímetro. Insumos según modelo.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero cotizar un service para mi moto (marca, modelo y km):",
  },
  {
    id: "service-media-alta-cc",
    servicio: "Service preventivo (300cc a alta cilindrada)",
    precio: "A cotizar",
    unidad: "según modelo y km",
    detalle:
      "Mantenimiento según manual para bicilíndricas y tetracilíndricas (naked, sport, trail), incluyendo control electrónico y ajuste de par calibrado.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero cotizar un service preventivo para mi moto de media/alta cilindrada (modelo y km):",
  },
  {
    id: "kit-transmision",
    servicio: "Reemplazo de kit de transmisión",
    precio: "A cotizar",
    unidad: "según moto",
    detalle:
      "Colocación de piñón, corona y cadena, alineación de rueda trasera y torque exacto de eje. Consultá valor con o sin repuesto para tu moto.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero consultar por cambio de kit de transmisión para mi moto:",
  },
  {
    id: "regulacion-valvulas",
    servicio: "Regulación de válvulas / Cuerpo de mariposa",
    precio: "A cotizar",
    unidad: "según motor",
    detalle:
      "Medición y puesta a punto en frío. El valor varía según sea monocilíndrica o multicilíndrica y sistema por tornillo o pastillas.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero consultar por regulación de válvulas / afinación para mi moto:",
  },
];

export const PRECIOS_MOTO_SCANNER: PrecioServicio[] = [
  {
    id: "escaneo-jdiag",
    servicio: "Escaneo electrónico JDiag M400 Pro",
    precio: "A cotizar",
    unidad: "diagnóstico en taller",
    detalle:
      "Lectura de códigos de falla en inyección electrónica y ABS, parámetros de sensores en tiempo real y prueba de batería/sistema de carga.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero pedir turno para escaneo electrónico con JDiag M400 Pro (moto, año y síntoma):",
  },
  {
    id: "reset-service-ecu",
    servicio: "Reset de luz de service / borrado post-reparación",
    precio: "A cotizar",
    unidad: "según modelo",
    detalle:
      "Puesta a cero de testigo de mantenimiento en tablero y limpieza de códigos históricos una vez verificados los parámetros.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Necesito resetear el aviso de service / testigos de mi moto:",
  },
  {
    id: "chequeo-precompra",
    servicio: "Chequeo integral pre-compra de moto usada",
    precio: "A cotizar",
    unidad: "revisión en sede",
    detalle:
      "Escaneo de ECU/ABS + test de batería y carga + inspección mecánica de motor, chasis, frenos, suspensión y posibles caídas previas.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero coordinar un turno de chequeo pre-compra en el taller para una moto que voy a ver:",
  },
];

export const PRECIOS_MOTO_PINTURA: PrecioServicio[] = [
  {
    id: "pintura-tanque-moto",
    servicio: "Pintura de tanque de moto (Particular)",
    precio: "A cotizar",
    unidad: "según color y estado",
    detalle:
      "Preparación de superficie, igualación de tono y barniz protector. Varía si requiere desabollado previo o colores perlados/tricapa. Solo atención particular (sin seguros).",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero consultar un estimado particular para pintar el tanque de mi moto (adjunto fotos):",
  },
  {
    id: "reparacion-cacha-moto",
    servicio: "Reparación y pintura de cacha / guardabarros",
    precio: "A cotizar",
    unidad: "por pieza",
    detalle:
      "Recuperación estética de plásticos rayados o marcados por caída y terminación de pintura. Presupuesto exacto viendo la pieza en el taller.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero consultar de forma particular por reparación y pintura de cachas de mi moto:",
  },
  {
    id: "pulido-estetica-moto",
    servicio: "Pulido y recuperación estética de moto",
    precio: "A cotizar",
    unidad: "según cilindrada/carenado",
    detalle:
      "Corrección de marcas superficiales en tanque, cachas y parabrisas/burbuja con sellado protector. Atención directa al cliente.",
    whatsappTopic: "mecanica",
    mensajeWhatsapp:
      "Hola Moto Box! Quiero consultar por pulido y terminación estética para mi moto:",
  },
];

export function buildPrecioWhatsappHref(item: PrecioServicio): string {
  return getWhatsAppUrl(item.whatsappTopic, item.mensajeWhatsapp);
}
