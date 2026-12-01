export const PHONES = {
  taller: "5491133419375", // Taller Cantón (Chapa, Pintura, Seguros, Estética, General)
  motobox: "5491121787278", // Moto Box (Mecánica, Service, Scanner JDiag, Pintura Motos)
} as const;

export const PHONE_LABELS = {
  taller: "11 3341-9375",
  motobox: "11 2178-7278",
} as const;

export type WhatsAppTopic =
  | "general"
  | "turno"
  | "chapa"
  | "seguros"
  | "estetica"
  | "mecanica"
  | "motos";

const whatsappConfig: Record<WhatsAppTopic, { phone: string; text: string }> = {
  general: {
    phone: PHONES.taller,
    text: "Hola Taller Cantón! Quiero hacer una consulta general.",
  },
  turno: {
    phone: PHONES.taller,
    text: "Hola Taller Cantón! Quisiera coordinar un turno para mi vehículo.",
  },
  chapa: {
    phone: PHONES.taller,
    text: "Hola Taller Cantón! Quiero consultar por chapa y pintura para mi auto (adjunto fotos y modelo):",
  },
  seguros: {
    phone: PHONES.taller,
    text: "Hola Taller Cantón! Tuve un siniestro y quiero consultar por presupuesto / reparación con seguro.",
  },
  estetica: {
    phone: PHONES.taller,
    text: "Hola Taller Cantón! Quiero consultar por pulido, abrillantado y terminación estética.",
  },
  mecanica: {
    phone: PHONES.motobox,
    text: "Hola Moto Box! Quiero consultar y pedir turno para mi moto (marca, modelo y km):",
  },
  motos: {
    phone: PHONES.motobox,
    text: "Hola Moto Box! Quiero consultar y pedir turno para mi moto (marca, modelo y km):",
  },
};

export function getWhatsAppUrl(
  tipo: WhatsAppTopic | string = "general",
  mensajeCustom?: string,
): string {
  const entry =
    whatsappConfig[tipo as WhatsAppTopic] ?? whatsappConfig.general;
  const texto = mensajeCustom || entry.text;
  return `https://wa.me/${entry.phone}?text=${encodeURIComponent(texto)}`;
}
