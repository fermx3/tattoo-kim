import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
    locales: ['es', 'en'],
    defaultLocale: 'es',

    // Localized path segments (ES <-> EN)
    pathnames: {
        '/': '/',
        '/servicios/tatuajes': {
            es: '/servicios/tatuajes',
            en: '/services/tattoos',
        },
        '/servicios/piercings': {
            es: '/servicios/piercings',
            en: '/services/piercings',
        },
        '/artistas': {
            es: '/artistas',
            en: '/artists',
        },
        '/artistas/[slug]': {
            es: '/artistas/[slug]',
            en: '/artists/[slug]',
        },
        '/ubicaciones': {
            es: '/ubicaciones',
            en: '/locations',
        },
        // Una sola ruta para todas las sucursales: los slugs válidos salen de
        // LOCATIONS vía generateStaticParams en ubicaciones/[slug]/page.tsx.
        '/ubicaciones/[slug]': {
            es: '/ubicaciones/[slug]',
            en: '/locations/[slug]',
        },
        '/blog': '/blog',
        '/blog/[slug]': '/blog/[slug]',
        '/contacto': {
            es: '/contacto',
            en: '/contact',
        },
    },
});
