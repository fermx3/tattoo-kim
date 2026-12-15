import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import JsonLd from '@/components/ui/JsonLd';
import LocationsSection from '@/components/sections/LocationsSection';
import { LOCATIONS, SITE_URL } from '@/lib/constants';
import { buildAlternates } from '@/lib/seo';
import { buildBreadcrumbJsonLd, buildLocalBusinessJsonLd } from '@/lib/jsonld';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'locations' });
    return {
        title: locale === 'es'
            ? 'Ubicaciones | Tattoo Kim — Playa del Carmen & Cancún'
            : 'Locations | Tattoo Kim — Playa del Carmen & Cancún',
        description: t('index_desc'),
        alternates: buildAlternates(locale, '/ubicaciones', '/locations'),
    };
}

export default async function LocationsIndexPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'locations' });

    const jsonLdData = [
        ...LOCATIONS.map((location) => buildLocalBusinessJsonLd(location, locale)),
        buildBreadcrumbJsonLd([
            { name: 'Tattoo Kim', url: `${SITE_URL}/${locale}` },
            {
                name: locale === 'es' ? 'Ubicaciones' : 'Locations',
                url: `${SITE_URL}/${locale}/${locale === 'es' ? 'ubicaciones' : 'locations'}`,
            },
        ]),
    ];

    return (
        <main className="min-h-screen bg-[#121212]">
            <JsonLd data={jsonLdData} />
            <PageHero label={t('label')} title={t('index_title')} description={t('index_desc')} />
            <LocationsSection showHeader={false} />
        </main>
    );
}
