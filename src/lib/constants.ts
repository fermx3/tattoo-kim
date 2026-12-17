import type { Location, StudioLocation, StudioSlug } from '@/types';

export type { StudioSlug };

// ─── WhatsApp ────────────────────────────────────────────────────────────────
export const WHATSAPP_NUMBERS = {
    '5ta-avenida': '529843128833',     // +52 984 312 8833
    'playa-del-carmen': '529842809885', // +52 984 280 9885
    cancun: '529841447501',            // +52 984 144 7501
} as const satisfies Record<StudioSlug, string>;

// ─── Social ──────────────────────────────────────────────────────────────────
export const INSTAGRAM_URL = 'https://www.instagram.com/tattoo_kim/';

// ─── Site ────────────────────────────────────────────────────────────────────
export const SITE_NAME = 'Tattoo Kim';
export const SITE_URL = 'https://www.tattookim.com.mx';
/**
 * Conversión de la cuenta global de Google Ads (AW-18008991723), formato
 * "AW-…/etiqueta". Pendiente: el estudio la manda. Sin ella solo se registran
 * las conversiones de la sucursal.
 */
export const GLOBAL_ADS_CONVERSION: string | undefined = undefined;
export const DEFAULT_LOCALE = 'es';

// ─── Locations ───────────────────────────────────────────────────────────────
// El orden importa: es el orden de las tarjetas, del footer y del selector de
// WhatsApp. La sucursal principal va primero.
export const LOCATIONS: StudioLocation[] = [
    {
        slug: '5ta-avenida',
        name: '5ta Avenida',
        city: 'Playa del Carmen',
        code: '5TA',
        address: '5ta Avenida entre Calle 10 y Calle 12, Gonzalo Guerrero, 77710 Playa del Carmen, Q.R.',
        shortAddress: '5ta Av. entre Calle 10 y 12',
        phone: WHATSAPP_NUMBERS['5ta-avenida'],
        phoneDisplay: '+52 984 312 8833',
        mapUrl: 'https://maps.app.goo.gl/LSvTqZ1tw3W734Hq9',
        hours: {
            weekdays: '09:00 - 24:00',
            saturday: '09:00 - 24:00',
            sunday: '09:00 - 24:00',
        },
        coords: {
            lat: 20.6274788,
            lng: -87.0716589,
        },
        landing: {
            headline: {
                es: 'Estudio de tatuajes y piercings en la 5ta Avenida',
                en: 'Tattoo & piercing studio on 5th Avenue',
            },
            seoTitle: {
                es: 'Tatuajes y Piercings en 5ta Avenida, Playa del Carmen | Tattoo Kim',
                en: 'Tattoo & Piercing Shop on 5th Avenue, Playa del Carmen | Tattoo Kim',
            },
            place: { es: 'la 5ta Avenida de Playa del Carmen', en: '5th Avenue, Playa del Carmen' },
        },
        // Doc del cliente "PIXELES KIM 5TA" (confirmado 2026-12-15).
        tracking: {
            googleAdsId: 'AW-11239670548',
            metaPixelId: '300266659048557',
        },
        facade: {
            alt: {
                es: 'Fachada de Tattoo Kim sobre la 5ta Avenida',
                en: 'Tattoo Kim storefront on 5ta Avenida',
            },
            // Acercada: el letrero queda en el tercio superior, fuera del texto de la tarjeta.
            portrait: { src: '/images/studio/5ta-avenida-fachada.webp', width: 1200, height: 1600, position: 'object-center', zoom: 'scale-[1.35] origin-[50%_76%]' },
            landscape: { src: '/images/studio/5ta-avenida-fachada.webp', width: 1200, height: 1600, position: 'object-[50%_42%]' },
            daylight: true,
        },
    },
    {
        slug: 'playa-del-carmen',
        name: 'Playa del Carmen',
        city: 'Playa del Carmen',
        code: 'PDC',
        address: 'Av 30 Esquina Calle 72, Colonia Gonzalo Guerrero, Playa del Carmen, Q.R.',
        shortAddress: 'Av. 30 esquina Calle 72',
        // Sin foto de fachada todavía: las tarjetas usan el logo de respaldo.
        phone: WHATSAPP_NUMBERS['playa-del-carmen'],
        phoneDisplay: '+52 984 280 9885',
        mapUrl: 'https://maps.app.goo.gl/Mc34X7TrCtGYE5Cv7',
        hours: {
            weekdays: '11:00 - 22:00',
            saturday: '11:00 - 22:00',
            sunday: '11:00 - 22:00',
        },
        coords: {
            lat: 20.6460009,
            lng: -87.0649157,
        },
        landing: {
            headline: {
                es: 'Estudio de tatuajes y piercings en Playa del Carmen',
                en: 'Tattoo & piercing studio in Playa del Carmen',
            },
            seoTitle: {
                es: 'Tatuajes y Piercings en Av. 30, Playa del Carmen | Tattoo Kim',
                en: 'Tattoo & Piercing Shop on Av. 30, Playa del Carmen | Tattoo Kim',
            },
            place: { es: 'la Av. 30 de Playa del Carmen', en: 'Av. 30, Playa del Carmen' },
        },
    },
    {
        slug: 'cancun',
        name: 'Cancún',
        city: 'Cancún',
        code: 'CUN',
        address: 'Av. Tulúm 232, SMZ 4, 77500 Cancún, Q.R.',
        shortAddress: 'Av. Tulum 232, SM 4',
        phone: WHATSAPP_NUMBERS.cancun,
        phoneDisplay: '+52 984 144 7501',
        mapUrl: 'https://maps.app.goo.gl/doM4jcHPGE7zWTK77',
        hours: {
            weekdays: '11:00 - 22:00',
            saturday: '11:00 - 22:00',
            sunday: '11:00 - 22:00',
        },
        coords: {
            lat: 21.1511342,
            lng: -86.8244528,
        },
        landing: {
            headline: {
                es: 'Estudio de tatuajes y piercings en Cancún',
                en: 'Tattoo & piercing studio in Cancún',
            },
            seoTitle: {
                es: 'Tatuajes y Piercings en Cancún, Av. Tulum | Tattoo Kim',
                en: 'Tattoo & Piercing Shop in Cancún, Av. Tulum | Tattoo Kim',
            },
            place: { es: 'la Av. Tulum de Cancún', en: 'Av. Tulum, Cancún' },
        },
        facade: {
            alt: {
                es: 'Fachada de Tattoo Kim Cancún de noche',
                en: 'Tattoo Kim Cancún storefront at night',
            },
            portrait: { src: '/images/studio/cancun-exterior-1.webp', width: 1200, height: 1600, position: 'object-[50%_35%]' },
            landscape: { src: '/images/studio/cancun-exterior-2.webp', width: 1200, height: 900, position: 'object-center' },
        },
    },
];

/**
 * Sucursal principal. Los CTAs genéricos de WhatsApp no la usan (preguntan la
 * sucursal); queda como respaldo para artistas `both` sin modo "solo con cita".
 */
export const PRIMARY_LOCATION_SLUG: StudioSlug = '5ta-avenida';

/**
 * Modo temporal pedido por el estudio (dic 2026): todos los artistas atienden
 * en cualquier sucursal, solo con cita previa. Oculta la sucursal fija de cada
 * artista sin borrarla del frontmatter; en `false` vuelve el esquema anterior.
 */
export const ARTISTS_BY_APPOINTMENT_ONLY: boolean = true;

export function getLocation(slug: StudioSlug): StudioLocation {
    const location = LOCATIONS.find((l) => l.slug === slug);
    if (!location) throw new Error(`Unknown studio location: ${slug}`);
    return location;
}

export function getLocationName(slug: Location): string {
    if (slug === 'both') return LOCATIONS.map((l) => l.name).join(' & ');
    return getLocation(slug).name;
}

/** Todas las sucursales excepto la indicada, en el orden de LOCATIONS. */
export function getOtherLocations(slug: StudioSlug): StudioLocation[] {
    return LOCATIONS.filter((l) => l.slug !== slug);
}

/**
 * Une nombres como alternativa según el idioma:
 * ["Cancún"] → "Cancún"; ["Cancún", "Tulum"] → "Cancún o Tulum" / "Cancún or Tulum".
 */
export function formatLocationAlternatives(names: string[], locale: string): string {
    return new Intl.ListFormat(locale, { style: 'long', type: 'disjunction' }).format(names);
}

/** Sucursal a la que se dirige el WhatsApp de un artista (`both` → principal). */
export function getArtistWhatsAppLocation(location: Location): StudioSlug {
    return location === 'both' ? PRIMARY_LOCATION_SLUG : location;
}
