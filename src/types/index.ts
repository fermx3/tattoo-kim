export type Locale = 'es' | 'en';

/**
 * Slugs de las sucursales. Es la única unión que hay que extender al abrir una
 * sucursal nueva: TypeScript marcará cada mapa `Record<StudioSlug, …>` que
 * quede incompleto (WhatsApp, Place IDs de Google, etc.).
 */
export type StudioSlug = '5ta-avenida' | 'playa-del-carmen' | 'cancun';

/** Sucursal de un artista: una concreta o `both` (trabaja en todas). */
export type Location = StudioSlug | 'both';

export interface BlogPost {
  title: string;
  slug: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  image: string;
  locale: Locale;
  translationSlug: string;
  content?: string;
}

export interface Artist {
  name: string;
  slug: string;
  role: string;
  location: Location;
  specialties: string[];
  image: string;
  instagram?: string;
  gallery?: string[];
  locale: Locale;
  translationSlug: string;
  content?: string;
}

export interface GoogleReviewData {
  author: string;
  rating: number;
  text: string;
  date: string;
  profileUrl?: string;
  photoUrl?: string;
  location?: StudioSlug;
}

export interface GoogleLocationRating {
  location: StudioSlug;
  score: number;
  totalReviews: number;
  reviews: GoogleReviewData[];
  profileUrl: string;
}

export interface CombinedGoogleRating {
  score: number;
  totalReviews: number;
  reviews: GoogleReviewData[];
}

export interface StudioLocation {
  slug: StudioSlug;
  name: string;
  /** Ciudad, para la dirección postal del JSON-LD (el nombre no siempre es la ciudad). */
  city: string;
  /** Abreviatura para badges (ej. "PDC", "CUN"). */
  code: string;
  address: string;
  /** Dirección corta para tarjetas (ej. "Av. 30 esquina Calle 72"). */
  shortAddress: string;
  /** Número en formato wa.me / tel: (solo dígitos, con lada de país). */
  phone: string;
  /** Número formateado para mostrar (ej. "+52 984 280 9885"). */
  phoneDisplay: string;
  mapUrl: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  coords: {
    lat: number;
    lng: number;
  };
  /** Pixeles de anuncios propios de la sucursal; se cargan solo en su página. */
  tracking?: {
    /** Google Ads, formato "AW-123…". */
    googleAdsId?: string;
    /** Meta (Facebook) Pixel, solo dígitos. */
    metaPixelId?: string;
    /** Conversión de Google Ads de la sucursal, formato "AW-123…/etiqueta". */
    googleAdsConversion?: string;
  };
  /** Foto de la fachada. Sin ella, las tarjetas muestran el logo como respaldo. */
  facade?: StudioFacade;
  /** Textos de la landing de la sucursal (destino de los anuncios). */
  landing: StudioLanding;
}

/**
 * Contenido propio de cada landing. Los campos opcionales esperan datos del
 * estudio: mientras falten, su bloque no se muestra.
 */
export interface StudioLanding {
  /** H1: debe coincidir con el texto de los anuncios de la sucursal. */
  headline: Record<Locale, string>;
  /** <title>, ~60 caracteres, con servicio + zona. */
  seoTitle: Record<Locale, string>;
  /** Lugar para frases como "Estudio de tatuajes en …" (meta description). */
  place: Record<Locale, string>;
  /** Párrafos propios de la sucursal (300–500 palabras, distintos en cada una). */
  about?: Record<Locale, string[]>;
  /** Puntos de referencia y cómo reconocer el local. */
  directions?: Record<Locale, string>;
  /** Formas de pago, p. ej. "Efectivo, tarjeta y dólares". */
  payments?: Record<Locale, string>;
  /** Política de citas, p. ej. "Tatuajes con cita; piercings sin cita". */
  appointments?: Record<Locale, string>;
}

export interface FacadeImage {
  /** Ruta en /public. */
  src: string;
  width: number;
  height: number;
  /** Clase de Tailwind `object-[x_y]` que centra el recorte en el letrero. */
  position: string;
  /**
   * Acercamiento opcional (clases `scale-*` + `origin-*`) para cuando la foto
   * ya tiene la proporción de la tarjeta y `position` no basta para subir el letrero.
   */
  zoom?: string;
}

export interface StudioFacade {
  alt: Record<Locale, string>;
  /** Vertical: tarjetas póster del home. */
  portrait: FacadeImage;
  /** Horizontal: filas de /ubicaciones. Si falta, se recorta la vertical. */
  landscape?: FacadeImage;
  /** Foto de día: se oscurece para que combine con las nocturnas. */
  daylight?: boolean;
}
