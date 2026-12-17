import { SITE_URL, SITE_NAME, INSTAGRAM_URL } from '@/lib/constants';
import type { StudioLocation } from '@/types';

/** "09:00 - 24:00" → { opens: '09:00', closes: '23:59' } (schema.org no admite 24:00). */
function parseHoursRange(range: string): { opens: string; closes: string } {
    const [opens, closes] = range.split('-').map((part) => part.trim());
    return { opens, closes: closes === '24:00' ? '23:59' : closes };
}

function buildOpeningHours(hours: StudioLocation['hours']) {
    const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const groups =
        hours.weekdays === hours.saturday && hours.saturday === hours.sunday
            ? [{ days: [...WEEKDAYS, 'Saturday', 'Sunday'], range: hours.weekdays }]
            : [
                { days: WEEKDAYS, range: hours.weekdays },
                { days: ['Saturday'], range: hours.saturday },
                { days: ['Sunday'], range: hours.sunday },
            ];

    return groups.map(({ days, range }) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days,
        ...parseHoursRange(range),
    }));
}

export function buildLocalBusinessJsonLd(location: StudioLocation, locale: string) {
    const locationPath = locale === 'es'
        ? `/es/ubicaciones/${location.slug}`
        : `/en/locations/${location.slug}`;

    return {
        '@context': 'https://schema.org',
        '@type': 'TattooParlor',
        name: `${SITE_NAME} — ${location.name}`,
        url: `${SITE_URL}${locationPath}`,
        telephone: `+${location.phone}`,
        address: {
            '@type': 'PostalAddress',
            streetAddress: location.address,
            addressLocality: location.city,
            addressRegion: 'Quintana Roo',
            addressCountry: 'MX',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: location.coords.lat,
            longitude: location.coords.lng,
        },
        openingHoursSpecification: buildOpeningHours(location.hours),
        hasMap: location.mapUrl,
        sameAs: [INSTAGRAM_URL],
        knowsLanguage: ['es', 'en'],
        ...(location.facade && { image: `${SITE_URL}${location.facade.portrait.src}` }),
    };
}

export function buildArticleJsonLd(post: {
    title: string;
    description: string;
    image: string;
    date: string;
    slug: string;
}, locale: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        image: `${SITE_URL}${post.image}`,
        datePublished: post.date,
        author: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL,
        },
        publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL,
        },
        mainEntityOfPage: `${SITE_URL}/${locale}/blog/${post.slug}`,
    };
}

export function buildPersonJsonLd(artist: {
    name: string;
    role: string;
    image: string;
    specialties: string[];
    slug: string;
}, locale: string) {
    const artistPath = locale === 'es'
        ? `/es/artistas/${artist.slug}`
        : `/en/artists/${artist.slug}`;

    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: artist.name,
        jobTitle: artist.role,
        image: `${SITE_URL}${artist.image}`,
        url: `${SITE_URL}${artistPath}`,
        worksFor: {
            '@type': 'Organization',
            name: SITE_NAME,
        },
        knowsAbout: artist.specialties,
    };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: item.url,
        })),
    };
}
