import type { Location, StudioLocation, StudioSlug } from '@/types';

export type { StudioSlug };

// ─── WhatsApp ────────────────────────────────────────────────────────────────
export const WHATSAPP_NUMBERS = {
    'playa-del-carmen': '529842809885', // +52 984 280 9885
    cancun: '529841447501',            // +52 984 144 7501
} as const satisfies Record<StudioSlug, string>;

// ─── Social ──────────────────────────────────────────────────────────────────
export const INSTAGRAM_URL = 'https://www.instagram.com/tattoo_kim/';

// ─── Site ────────────────────────────────────────────────────────────────────
export const SITE_NAME = 'Tattoo Kim';
export const SITE_URL = 'https://www.tattookim.com.mx';
export const DEFAULT_LOCALE = 'es';

// ─── Locations ───────────────────────────────────────────────────────────────
export const LOCATIONS: StudioLocation[] = [
    {
        slug: 'playa-del-carmen',
        name: 'Playa del Carmen',
        code: 'PDC',
        address: 'Av 30 Esquina Calle 72, Colonia Gonzalo Guerrero, Playa del Carmen, Q.R.',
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
    },
    {
        slug: 'cancun',
        name: 'Cancún',
        code: 'CUN',
        address: 'Av. Tulúm 232, SMZ 4, 77500 Cancún, Q.R.',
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
    },
];

/**
 * Sucursal principal: destino por defecto de los CTAs genéricos de WhatsApp
 * (botón flotante, hero, header) y del link "Ubicaciones" del menú.
 */
export const PRIMARY_LOCATION_SLUG: StudioSlug = 'playa-del-carmen';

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
