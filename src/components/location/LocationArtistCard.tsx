import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Artist, Locale, StudioLocation } from '@/types';

interface LocationArtistCardProps {
    artist: Artist;
    location: StudioLocation;
    locale: Locale;
}

/**
 * Vista previa de un artista asignado a la sucursal: foto, estilos, tres
 * trabajos, su perfil y "Agendar con…" por el WhatsApp de esta sucursal.
 */
export default function LocationArtistCard({ artist, location, locale }: LocationArtistCardProps): React.JSX.Element {
    const t = useTranslations('locations');
    const works = (artist.gallery ?? []).slice(0, 3);

    return (
        <article className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] border border-white/10 bg-[#171717] sm:grid-cols-[200px_minmax(0,1fr)]">
            <div className="relative min-h-[260px]">
                <Image src={artist.image} alt={`${artist.name}, ${artist.role}`} fill sizes="200px" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-col gap-3 p-5 sm:p-6">
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#14b8a6]">{artist.role}</p>
                <h3 className="text-2xl font-black uppercase leading-none tracking-tighter text-white sm:text-3xl">{artist.name}</h3>
                <p className="text-[13px] capitalize text-slate-400">{artist.specialties.slice(0, 4).join(' · ')}</p>
                {works.length > 0 && (
                    <div className="grid grid-cols-3 gap-1.5">
                        {works.map((src) => (
                            <div key={src} className="relative aspect-square overflow-hidden bg-[#1c1c1c]">
                                <Image src={src} alt={t('work_by', { name: artist.name })} fill sizes="110px" className="object-cover" />
                            </div>
                        ))}
                    </div>
                )}
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-1">
                    <Link
                        href={{ pathname: '/artistas/[slug]', params: { slug: artist.slug } }}
                        className="border-b-2 border-[#14b8a6] pb-0.5 text-xs font-black uppercase tracking-[0.15em] text-white hover:text-[#14b8a6]"
                    >
                        {t('view_profile')} →
                    </Link>
                    <a
                        href={buildWhatsAppUrl(location.slug, { artist: artist.name, locationName: location.name }, locale)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-conversion="whatsapp"
                        className="text-xs font-black uppercase tracking-[0.15em] text-[#25D366] hover:text-white"
                    >
                        {t('book_with', { name: artist.name })}
                    </a>
                </div>
            </div>
        </article>
    );
}
