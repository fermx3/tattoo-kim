import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/ui/PageHero';
import JsonLd from '@/components/ui/JsonLd';
import { buildAlternates } from '@/lib/seo';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import WhatsAppLocationPicker from '@/components/whatsapp/WhatsAppLocationPicker';
import { ARTISTS_BY_APPOINTMENT_ONLY, SITE_URL, getArtistWhatsAppLocation, getLocation } from '@/lib/constants';
import { getAllArtists } from '@/lib/content';
import type { Locale, Artist } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'services' });
    return {
        title: locale === 'es'
            ? 'Tatuajes | Tattoo Kim — Playa del Carmen & Cancún'
            : 'Tattoos | Tattoo Kim — Playa del Carmen & Cancún',
        description: t('tattoos_desc'),
        alternates: buildAlternates(locale, '/servicios/tatuajes', '/services/tattoos'),
    };
}

const styles = [
    { key: 'blackwork', icon: '◼' },
    { key: 'lettering', icon: '✎' },
    { key: 'neo_traditional', icon: '◈' },
    { key: 'color', icon: '◐' },
    { key: 'fine_line', icon: '—' },
    { key: 'illustrative', icon: '✿' },
    { key: 'realism', icon: '◎' },
    { key: 'chicano', icon: '✠' },
    { key: 'tribal', icon: '◬' },
    { key: 'custom', icon: '✦' },
] as const;

const styleToSpecialties: Record<string, string[]> = {
    blackwork: ['blackwork'],
    lettering: ['lettering'],
    neo_traditional: ['neo-traditional'],
    color: ['color'],
    fine_line: ['fine-line', 'dotwork'],
    illustrative: ['illustrative', 'cartoon'],
    realism: ['realismo', 'realism', 'black-and-grey'],
    chicano: ['chicano'],
    tribal: ['tribal', 'ornamental'],
};

const steps = [1, 2, 3, 4] as const;

function getLocationBadge(location: Artist['location']): string {
    return getLocation(getArtistWhatsAppLocation(location)).code;
}

function interleaveGalleries(artists: Artist[]): { src: string; artist: Artist }[] {
    const queues = artists
        .filter((a) => a.gallery && a.gallery.length > 0)
        .map((a) => ({ artist: a, images: [...a.gallery!] }));

    const maxLen = Math.max(...queues.map((q) => q.images.length), 0);
    const result: { src: string; artist: Artist }[] = [];

    for (let round = 0; round < maxLen; round++) {
        for (const q of queues) {
            if (round < q.images.length) {
                result.push({ src: q.images[round], artist: q.artist });
            }
        }
    }

    return result;
}

export default async function TattoosPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'services' });

    const artists = getAllArtists(locale as Locale);
    const galleryImages = interleaveGalleries(artists);

    const breadcrumb = buildBreadcrumbJsonLd([
        { name: 'Tattoo Kim', url: `${SITE_URL}/${locale}` },
        { name: locale === 'es' ? 'Tatuajes' : 'Tattoos', url: `${SITE_URL}/${locale === 'es' ? 'es/servicios/tatuajes' : 'en/services/tattoos'}` },
    ]);

    return (
        <main className="min-h-screen bg-[#121212]">
            <JsonLd data={breadcrumb} />
            {/* Hero */}
            <PageHero
                label={t('tattoos_label')}
                title={t('tattoos_title')}
                description={t('tattoos_desc')}
            />

            {/* Styles Grid */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section header */}
                    <div className="text-center mb-16">
                        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#14b8a6] mb-4">
                            {t('tattoos_styles_label')}
                        </p>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white">
                            {t('tattoos_styles_title')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
                        {styles.map(({ key, icon }) => {
                            const matchedArtists = key === 'custom'
                                ? artists
                                : artists.filter((a) =>
                                    a.specialties?.some((s) =>
                                        styleToSpecialties[key]?.includes(s.toLowerCase())
                                    )
                                );
                            return (
                                <div
                                    key={key}
                                    className="bg-[#121212] p-8 group hover:bg-[#0d1f1e] transition-colors duration-300"
                                >
                                    <div className="text-3xl text-[#14b8a6] mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                                        {icon}
                                    </div>
                                    <h3 className="text-lg font-black text-white uppercase tracking-wider mb-3">
                                        {t(`style_${key}_title` as Parameters<typeof t>[0])}
                                    </h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        {t(`style_${key}_desc` as Parameters<typeof t>[0])}
                                    </p>
                                    {matchedArtists.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {matchedArtists.map((artist) => (
                                                <a
                                                    key={artist.slug}
                                                    href={`/${locale}/${locale === 'es' ? 'artistas' : 'artists'}/${artist.slug}`}
                                                    className="text-[10px] font-black uppercase tracking-wider text-[#14b8a6] border border-[#14b8a6]/30 px-2 py-1 hover:bg-[#14b8a6]/10 transition-colors"
                                                >
                                                    {artist.name}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Portfolio Collage */}
            {galleryImages.length > 0 && (
                <section className="py-24 px-6 bg-white/[0.02]">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#14b8a6] mb-4">
                                {t('portfolio_label')}
                            </p>
                            <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white">
                                {t('portfolio_title')}
                            </h2>
                        </div>

                        <div className="columns-2 md:columns-3 gap-px">
                            {galleryImages.map(({ src, artist }) => (
                                <a
                                    key={src}
                                    href={`/${locale}/${locale === 'es' ? 'artistas' : 'artists'}/${artist.slug}`}
                                    className="group relative block mb-px break-inside-avoid overflow-hidden"
                                >
                                    <Image
                                        src={src}
                                        alt={`${locale === 'es' ? 'Tatuaje por' : 'Tattoo by'} ${artist.name}`}
                                        width={600}
                                        height={600}
                                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 50vw, 33vw"
                                    />
                                    {/* Location badge: sin sentido si todos atienden en todas las sucursales */}
                                    {!ARTISTS_BY_APPOINTMENT_ONLY && (
                                        <span className="absolute top-2 right-2 bg-black/60 text-[#14b8a6] text-[10px] font-black uppercase tracking-wider px-2 py-1">
                                            {getLocationBadge(artist.location)}
                                        </span>
                                    )}
                                    {/* Hover overlay with artist name */}
                                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-3 text-white text-xs font-black uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        {artist.name}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Process */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#14b8a6] mb-4">
                            {t('process_label')}
                        </p>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white">
                            {t('process_title')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((n) => (
                            <div key={n} className="relative">
                                {/* Connector line (desktop) */}
                                {n < 4 && (
                                    <div className="hidden lg:block absolute top-6 left-[calc(100%+16px)] w-full h-px bg-white/10 -translate-x-8" />
                                )}
                                <div className="text-5xl font-black text-[#14b8a6]/20 mb-4 leading-none">
                                    {t(`process_step${n}_num` as Parameters<typeof t>[0])}
                                </div>
                                <h3 className="text-base font-black text-white uppercase tracking-wider mb-3">
                                    {t(`process_step${n}_title` as Parameters<typeof t>[0])}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {t(`process_step${n}_desc` as Parameters<typeof t>[0])}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6 bg-white/[0.02]">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white mb-4">
                        {t('cta_title')}
                    </h2>
                    <p className="text-slate-400 mb-10 text-lg">{t('cta_desc')}</p>
                    <WhatsAppLocationPicker
                        triggerClassName="inline-block bg-[#14b8a6] text-[#121212] px-10 py-4 text-[11px] font-black uppercase tracking-widest hover:bg-white transition-colors duration-300"
                        context="tattoo"
                        locale={locale}
                    >
                        {t('cta_button')}
                    </WhatsAppLocationPicker>
                </div>
            </section>
        </main>
    );
}
