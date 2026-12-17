import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import JsonLd from '@/components/ui/JsonLd';
import SectionHeading from '@/components/ui/SectionHeading';
import { MapPinIcon } from '@/components/ui/LocationIcons';
import LocationTopBar from '@/components/location/LocationTopBar';
import LocationHero from '@/components/location/LocationHero';
import LocationArtistCard from '@/components/location/LocationArtistCard';
import MobileContactBar from '@/components/location/MobileContactBar';
import TestimonialSection from '@/components/sections/TestimonialSection';
import WhatsAppButton from '@/components/whatsapp/WhatsAppButton';
import WhatsAppIcon from '@/components/whatsapp/WhatsAppIcon';
import LocationPixels from '@/components/tracking/LocationPixels';
import ConversionTracker from '@/components/tracking/ConversionTracker';
import { ARTISTS_BY_APPOINTMENT_ONLY, GLOBAL_ADS_CONVERSION, LOCATIONS, SITE_URL } from '@/lib/constants';
import { getAllArtists } from '@/lib/content';
import { fetchAllGoogleReviews } from '@/lib/google-reviews';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { buildAlternates } from '@/lib/seo';
import { buildLocalBusinessJsonLd, buildBreadcrumbJsonLd } from '@/lib/jsonld';
import type { Artist, Locale, StudioSlug } from '@/types';

// Fotos del estudio (la fachada ya va en el hero).
const STUDIO_IMAGES: Partial<Record<StudioSlug, { src: string; alt: Record<Locale, string> }[]>> = {
    '5ta-avenida': [
        { src: '/images/studio/5ta-avenida-entrada.webp', alt: { es: 'Entrada de Tattoo Kim 5ta Avenida', en: 'Entrance to Tattoo Kim 5ta Avenida' } },
        { src: '/images/studio/5ta-avenida-interior-1.webp', alt: { es: 'Interior del estudio Tattoo Kim 5ta Avenida', en: 'Inside the Tattoo Kim 5ta Avenida studio' } },
        { src: '/images/studio/5ta-avenida-interior-2.webp', alt: { es: 'Área de trabajo de Tattoo Kim 5ta Avenida', en: 'Work area at Tattoo Kim 5ta Avenida' } },
        { src: '/images/studio/5ta-avenida-interior-3.webp', alt: { es: 'Camillas de tatuaje en Tattoo Kim 5ta Avenida', en: 'Tattoo beds at Tattoo Kim 5ta Avenida' } },
        { src: '/images/studio/5ta-avenida-recepcion.webp', alt: { es: 'Recepción de Tattoo Kim 5ta Avenida', en: 'Reception at Tattoo Kim 5ta Avenida' } },
    ],
    cancun: [
        { src: '/images/studio/cancun-interior-lounge.webp', alt: { es: 'Sala de espera Tattoo Kim Cancún', en: 'Tattoo Kim Cancún waiting room' } },
        { src: '/images/studio/cancun-interior-piercing.webp', alt: { es: 'Zona de piercing Tattoo Kim Cancún', en: 'Tattoo Kim Cancún piercing area' } },
        { src: '/images/studio/cancun-exterior-3.webp', alt: { es: 'Entrada Tattoo Kim Cancún', en: 'Tattoo Kim Cancún entrance' } },
        { src: '/images/studio/cancun-interior-recepcion.webp', alt: { es: 'Recepción Tattoo Kim Cancún', en: 'Tattoo Kim Cancún reception' } },
        { src: '/images/studio/cancun-interior-piercing-2.webp', alt: { es: 'Área de piercing Tattoo Kim Cancún', en: 'Tattoo Kim Cancún piercing room' } },
    ],
};

type Props = {
    params: Promise<{ locale: string; slug: string }>;
};

/** Hasta `max` trabajos, alternando artistas para que el portafolio sea variado. */
function pickWorks(artists: Artist[], max: number): { src: string; artist: Artist }[] {
    const works: { src: string; artist: Artist }[] = [];
    for (let round = 0; works.length < max; round++) {
        const batch = artists.filter((a) => a.gallery && a.gallery[round]);
        if (batch.length === 0) break;
        batch.forEach((artist) => works.length < max && works.push({ src: artist.gallery![round], artist }));
    }
    return works;
}

export async function generateStaticParams() {
    return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug } = await params;
    const location = LOCATIONS.find((l) => l.slug === slug);
    if (!location) return {};
    const lang = locale as Locale;
    const t = await getTranslations({ locale, namespace: 'locations' });
    return {
        // absolute: el título ya trae "| Tattoo Kim"; sin esto, la plantilla del layout lo duplicaría.
        title: { absolute: location.landing.seoTitle[lang] },
        description: t('meta_description', { place: location.landing.place[lang], hours: location.hours.weekdays }),
        alternates: buildAlternates(locale, `/ubicaciones/${slug}`, `/locations/${slug}`),
        openGraph: location.facade ? { images: [{ url: location.facade.portrait.src, alt: location.facade.alt[lang] }] } : undefined,
    };
}

export default async function LocationPage({ params }: Props) {
    const { locale, slug } = await params;
    const location = LOCATIONS.find((l) => l.slug === slug);

    if (!location) notFound();

    setRequestLocale(locale);
    const lang = locale as Locale;
    const t = await getTranslations({ locale, namespace: 'locations' });
    const studioImages = STUDIO_IMAGES[location.slug] ?? [];
    const { landing } = location;

    // Artistas fijos de la sucursal; en modo "solo con cita" nadie lo es y la sección no sale.
    const allArtists = getAllArtists(lang);
    const residents = ARTISTS_BY_APPOINTMENT_ONLY
        ? []
        : allArtists.filter((a) => a.location === location.slug || a.location === 'both');
    const works = pickWorks(residents.length > 0 ? residents : allArtists, 6);

    // Mismos datos (y misma caché) que la home: no añade llamadas a Google.
    const googleReviews = (await fetchAllGoogleReviews(locale)).find((r) => r.location === location.slug);

    const googleSendTo = [location.tracking?.googleAdsConversion, GLOBAL_ADS_CONVERSION].filter(
        (id): id is string => Boolean(id),
    );

    const facts = [
        { label: t('fact_hours'), value: t('open_daily', { hours: location.hours.weekdays }) },
        { label: t('fact_languages'), value: t('fact_languages_value') },
        landing.appointments && { label: t('fact_appointments'), value: landing.appointments[lang] },
        landing.payments && { label: t('fact_payments'), value: landing.payments[lang] },
        { label: t('fact_address'), value: location.shortAddress },
    ].filter((f): f is { label: string; value: string } => Boolean(f));

    const locationsPath = locale === 'es' ? 'ubicaciones' : 'locations';
    const jsonLdData = [
        buildLocalBusinessJsonLd(location, locale),
        buildBreadcrumbJsonLd([
            { name: 'Tattoo Kim', url: `${SITE_URL}/${locale}` },
            { name: t('breadcrumb_locations'), url: `${SITE_URL}/${locale}/${locationsPath}` },
            { name: location.name, url: `${SITE_URL}/${locale}/${locationsPath}/${slug}` },
        ]),
    ];

    return (
        <main className="min-h-screen bg-[#121212] pt-20 pb-20 md:pt-28 md:pb-0">
            <JsonLd data={jsonLdData} />
            <LocationPixels tracking={location.tracking} />
            <ConversionTracker googleSendTo={googleSendTo} />
            {/* Escritorio: WhatsApp flotante directo a esta sucursal. Celular: barra fija. */}
            <div className="hidden md:block">
                <WhatsAppButton variant="floating" location={location.slug} locale={locale} />
            </div>
            <MobileContactBar location={location} locale={lang} />

            <LocationTopBar location={location} />
            <LocationHero
                location={location}
                locale={lang}
                rating={googleReviews ? { score: googleReviews.score, totalReviews: googleReviews.totalReviews } : undefined}
            />

            {/* Datos rápidos */}
            <section className="mx-auto max-w-7xl px-6 lg:px-16">
                <dl className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-flow-col lg:auto-cols-fr">
                    {facts.map((fact) => (
                        <div key={fact.label} className="bg-[#161616] p-5 md:p-7">
                            <dt className="mb-2 text-[11px] font-black uppercase tracking-[0.25em] text-[#14b8a6]">{fact.label}</dt>
                            <dd className="text-sm text-slate-200 md:text-[15px]">{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* Portafolio */}
            {works.length > 0 && (
                <section className="mx-auto max-w-7xl px-6 pt-24 md:pt-28 lg:px-16">
                    <SectionHeading
                        label={t('portfolio_label')}
                        title={t('portfolio_title')}
                        aside={
                            <Link
                                href="/artistas"
                                className="border-b-2 border-[#14b8a6] pb-1 text-xs font-black uppercase tracking-[0.2em] text-slate-300 hover:text-white"
                            >
                                {t('portfolio_cta')} →
                            </Link>
                        }
                    />
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                        {works.map(({ src, artist }) => (
                            <Link
                                key={src}
                                href={{ pathname: '/artistas/[slug]', params: { slug: artist.slug } }}
                                className="group relative block aspect-[3/4] overflow-hidden bg-[#1c1c1c]"
                            >
                                <Image
                                    src={src}
                                    alt={t('work_by', { name: artist.name })}
                                    fill
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                                />
                            </Link>
                        ))}
                    </div>
                    {residents.length === 0 && <p className="mt-4 text-sm text-slate-400">{t('portfolio_note')}</p>}
                </section>
            )}

            {/* Artistas fijos de la sucursal (solo si hay) */}
            {residents.length > 0 && (
                <section className="mx-auto max-w-7xl px-6 pt-24 md:pt-28 lg:px-16">
                    <SectionHeading
                        label={t('team_label')}
                        title={t('team_title', { location: location.name })}
                        aside={<p className="max-w-sm text-sm leading-relaxed text-slate-400">{t('team_desc')}</p>}
                    />
                    <div className="grid gap-4 lg:grid-cols-2">
                        {residents.map((artist) => (
                            <LocationArtistCard key={artist.slug} artist={artist} location={location} locale={lang} />
                        ))}
                    </div>
                </section>
            )}

            {/* Reseñas de Google de esta sucursal (sin reseñas reales, no sale) */}
            {googleReviews && googleReviews.reviews.length > 0 && (
                <TestimonialSection
                    combined={googleReviews}
                    profileUrl={googleReviews.profileUrl}
                    title={t('reviews_title', { location: location.name })}
                />
            )}

            {/* El estudio: texto propio (cuando exista) y fotos */}
            {(landing.about || studioImages.length > 0) && (
                <section className="mx-auto max-w-7xl px-6 pt-24 md:pt-28 lg:px-16">
                    <div className={landing.about ? 'grid items-start gap-12 lg:grid-cols-[5fr_7fr]' : ''}>
                        <div className={landing.about ? 'flex flex-col gap-5' : ''}>
                            <SectionHeading
                                label={t('studio_label')}
                                title={t('studio_title', { location: location.name })}
                                className={landing.about ? '' : 'mb-9'}
                            />
                            {landing.about?.[lang].map((paragraph) => (
                                <p key={paragraph.slice(0, 32)} className="text-base font-light leading-relaxed text-slate-300">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                        {studioImages.length > 0 && (
                            <div className={`grid grid-cols-2 gap-2 ${landing.about ? '' : 'lg:grid-cols-3'}`}>
                                {studioImages.map((img) => (
                                    <div key={img.src} className="relative aspect-[4/3] overflow-hidden">
                                        <Image
                                            src={img.src}
                                            alt={img.alt[lang]}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 1024px) 50vw, 33vw"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Cómo llegar */}
            <section className="mx-auto max-w-7xl px-6 pt-24 md:pt-28 lg:px-16">
                <div className="flex flex-col gap-5 border border-white/10 bg-[#171717] p-8 md:p-12">
                    <SectionHeading
                        label={t('directions_label')}
                        title={t('directions_title', { location: location.name })}
                        className=""
                    />
                    <p className="flex gap-3 text-base font-light leading-relaxed text-slate-300">
                        <MapPinIcon className="mt-1 size-[18px] shrink-0 text-[#14b8a6]" />
                        {location.address}
                    </p>
                    {landing.directions && (
                        <p className="text-[15px] leading-relaxed text-slate-400">{landing.directions[lang]}</p>
                    )}
                    <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-conversion="directions"
                        className="inline-flex min-h-[52px] w-fit items-center bg-[#14b8a6] px-7 text-xs font-black uppercase tracking-[0.18em] text-[#0b0b0b] transition-colors hover:bg-[#5eead4]"
                    >
                        {t('open_maps')} <span aria-hidden="true">&nbsp;↗</span>
                    </a>
                </div>
            </section>

            {/* CTA final */}
            <section className="mx-auto max-w-7xl px-6 py-24 md:py-28 lg:px-16">
                <div className="flex flex-wrap items-center justify-between gap-7 bg-[#14b8a6] p-8 text-[#0b0b0b] md:p-14">
                    <div>
                        <h2 className="mb-2 text-3xl font-black uppercase leading-none tracking-tighter md:text-[40px]">
                            {t('final_title')}
                        </h2>
                        <p className="text-base font-medium">{t('final_desc', { location: location.name })}</p>
                    </div>
                    <a
                        href={buildWhatsAppUrl(location.slug, 'general', locale)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-conversion="whatsapp"
                        className="inline-flex min-h-[52px] items-center gap-2.5 bg-[#0b0b0b] px-7 text-xs font-black uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1f1f1f]"
                    >
                        <WhatsAppIcon className="size-4" />
                        {t('write_whatsapp')}
                    </a>
                </div>
            </section>
        </main>
    );
}
