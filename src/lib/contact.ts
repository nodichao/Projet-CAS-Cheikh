export const WHATSAPP_NUMBER = "8613066385082";
export const WHATSAPP_DISPLAY = "+86 130 6638 5082";
export const ADDRESS = "Guédiawaye, Golf Nord, Cité SHS, Villa N°287, Dakar (Sénégal)";
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7715.696741109139!2d-17.40873325207556!3d14.777569379231634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec10c8a03ee93d3%3A0x9023f7ca0dc7598e!2zQ2l0w6kgU2hzLCBHdcOpZGlhd2F5ZSwgU8OpbsOpZ2Fs!5e0!3m2!1sfr!2sus!4v1796390970429!5m2!1sfr!2sus";
export const NINEA = "013469631";
export const RCCM = "SN DKR 2026 B 40856";
export const DEFAULT_WA_MESSAGE =
  "Bonjour Corporate African Solutions, je souhaite obtenir davantage d'informations sur vos activités et vos opportunités de partenariat.";

export function waLink(message: string = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PHONES = ["+221 77 749 47 11", "+221 76 930 29 62"];
export const EMAIL = "dg@cassuarl.com";
export const LOCATION = "Dakar, Sénégal";
export const SLOGAN = "Connecting Africa to Global Opportunities";

export const NAV = [
  { href: "#accueil", label: "Accueil" },
  { href: "#a-propos", label: "À propos" },
  { href: "#activites", label: "Nos activités" },
  { href: "#partenariats", label: "Partenariats" },
  { href: "#contact", label: "Contact" },
];

export const ACTIVITIES = [
  { title: "Commerce & Distribution", text: "Mise à disposition de produits adaptés aux marchés locaux, de l'approvisionnement jusqu'aux points de vente." },
  { title: "Import & Export", text: "Organisation des flux de marchandises entre l'Afrique et les marchés internationaux." },
  { title: "E-commerce", text: "Vente et promotion de produits via les canaux numériques, au plus près des consommateurs." },
  { title: "Logistique & Transport", text: "Coordination de l'acheminement des marchandises, du fournisseur jusqu'à destination." },
  { title: "Services aux entreprises", text: "Accompagnement opérationnel et commercial des entreprises dans leurs projets." },
  { title: "Développement & Partenariats", text: "Mise en relation et construction de partenariats commerciaux durables." },
  { title: "Événementiel", text: "Conception et organisation d'événements à vocation professionnelle et commerciale." },
  { title: "Food & Agroalimentaire", text: "Approvisionnement et distribution de produits alimentaires répondant à la demande locale." },
];
