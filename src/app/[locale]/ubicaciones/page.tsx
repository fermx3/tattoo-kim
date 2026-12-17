import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import JsonLd from '@/components/ui/JsonLd';
import CTAButton from '@/components/ui/CTAButton';
import LocationRow from '@/components/ui/LocationRow';
import { LOCATIONS, SITE_URL } from '@/lib/constants';
import { buildAlternates } from '@/lib/seo';
import { buildBreadcrumbJsonLd, buildLocalBusinessJsonLd } from '@/lib/jsonld';
import type { Locale } from '@/types';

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

            {/* Atajos a cada sucursal */}
            <nav aria-label={t('jump_label')} className="relative z-10 px-6 -mt-6 mb-20 flex flex-wrap justify-center gap-3">
                {LOCATIONS.map((location, index) => (
                    <a
                        key={location.slug}
                        href={`#${location.slug}`}
                        className="inline-flex min-h-11 items-center gap-2.5 border border-white/20 px-5 text-xs font-bold uppercase tracking-[0.15em] text-slate-300 transition-colors hover:border-[#14b8a6] hover:text-white"
                    >
                        <span className="text-[#14b8a6]">{String(index + 1).padStart(2, '0')}</span>
                        {location.name}
                    </a>
                ))}
            </nav>

            <div className="mx-auto flex max-w-7xl flex-col gap-24 px-6 md:gap-32 lg:px-16">
                {LOCATIONS.map((location, index) => (
                    <LocationRow key={location.slug} location={location} locale={locale as Locale} index={index} />
                ))}
            </div>

            {/* Para quien todavía no sabe a qué sucursal ir */}
            <section className="mx-auto max-w-7xl px-6 pt-32 pb-24 md:pt-40 md:pb-32 lg:px-16">
                <div className="flex flex-wrap items-center justify-between gap-8 border border-white/10 bg-[#171717] p-8 md:p-12">
                    <div>
                        <h2 className="mb-2 text-2xl font-black uppercase tracking-tighter text-white md:text-3xl">
                            {t('unsure_title')}
                        </h2>
                        <p className="text-[15px] font-light text-slate-400">{t('unsure_desc')}</p>
                    </div>
                    <CTAButton label={t('unsure_cta')} locale={locale} size="sm" menuPlacement="top-start" />
                </div>
            </section>
        </main>
    );
}
