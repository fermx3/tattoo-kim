import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAllArtists } from '@/lib/content';
import type { Locale } from '@/types';
import PageHero from '@/components/ui/PageHero';
import JsonLd from '@/components/ui/JsonLd';
import { buildAlternates } from '@/lib/seo';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { ARTISTS_BY_APPOINTMENT_ONLY, LOCATIONS, SITE_URL, getLocationName } from '@/lib/constants';
import ArtistCard from '@/components/artists/ArtistCard';
import InfoNotice from '@/components/ui/InfoNotice';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'artists' });
    return {
        title:
            locale === 'es'
                ? 'Artistas — Conoce al Equipo | Tattoo Kim'
                : 'Artists — Meet the Team | Tattoo Kim',
        description: t('desc'),
        alternates: buildAlternates(locale, '/artistas', '/artists'),
    };
}

export default async function ArtistsPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'artists' });

    const artists = getAllArtists(locale as Locale);

    // Agrupa por sucursal para que quede claro dónde reside cada artista. En
    // modo "solo con cita" no hay sucursal fija: una sola lista sin título.
    const groups: { key: string; title: string | null; artists: typeof artists }[] = ARTISTS_BY_APPOINTMENT_ONLY
        ? [{ key: 'all', title: null, artists }]
        : [
            ...LOCATIONS.map((loc) => ({
                key: loc.slug,
                title: t('group_title', { location: loc.name }),
                artists: artists.filter((a) => a.location === loc.slug),
            })),
            {
                key: 'both',
                title: getLocationName('both'),
                artists: artists.filter((a) => a.location === 'both'),
            },
        ].filter((g) => g.artists.length > 0);

    function getLocationLabel(location: (typeof artists)[number]['location']): string {
        if (ARTISTS_BY_APPOINTMENT_ONLY) return t('by_appointment');
        if (location === 'both') return getLocationName('both');
        return t('resident_at', { location: getLocationName(location) });
    }

    const breadcrumb = buildBreadcrumbJsonLd([
        { name: 'Tattoo Kim', url: `${SITE_URL}/${locale}` },
        { name: locale === 'es' ? 'Artistas' : 'Artists', url: `${SITE_URL}/${locale}/${locale === 'es' ? 'artistas' : 'artists'}` },
    ]);

    return (
        <main className="min-h-screen bg-[#121212]">
            <JsonLd data={breadcrumb} />
            <PageHero
                label={t('label')}
                title={t('title')}
                description={t('desc')}
            />

            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    {artists.length === 0 ? (
                        <p className="text-center text-slate-500 text-lg">{t('no_artists')}</p>
                    ) : (
                        <>
                            <InfoNotice
                                className="mb-16 max-w-3xl mx-auto"
                                title={t(ARTISTS_BY_APPOINTMENT_ONLY ? 'appointment_title' : 'residency_title')}
                                description={t(ARTISTS_BY_APPOINTMENT_ONLY ? 'appointment_desc' : 'residency_desc')}
                            />

                            <div className="space-y-20">
                                {groups.map((group) => (
                                    <div key={group.key}>
                                        {group.title && (
                                            <h2 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#14b8a6] mb-8">
                                                {group.title}
                                            </h2>
                                        )}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
                                            {group.artists.map((artist) => (
                                                <ArtistCard
                                                    key={artist.slug}
                                                    artist={artist}
                                                    locale={locale}
                                                    locationLabel={getLocationLabel(artist.location)}
                                                    viewWorkLabel={t('view_work')}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>
        </main>
    );
}
