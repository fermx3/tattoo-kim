import Image from 'next/image';
import Link from 'next/link';
import type { Artist } from '@/types';

interface ArtistCardProps {
    artist: Artist;
    locale: string;
    locationLabel: string;
    viewWorkLabel: string;
}

export default function ArtistCard({ artist, locale, locationLabel, viewWorkLabel }: ArtistCardProps): React.JSX.Element {
    return (
        <article className="bg-[#121212] group flex flex-col hover:bg-[#0d1f1e] transition-colors duration-300">
            <Link href={`/${locale}/artistas/${artist.slug}`} className="flex flex-col h-full">
                <div className="relative aspect-square overflow-hidden">
                    <Image
                        src={artist.image}
                        alt={artist.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-8">
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#14b8a6] mb-2">
                            {locationLabel}
                        </p>
                        <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-1">
                            {artist.name}
                        </h3>
                        <p className="text-slate-400 text-sm mb-4">{artist.role}</p>

                        <div className="flex flex-wrap gap-2">
                            {artist.specialties.map((s) => (
                                <span
                                    key={s}
                                    className="text-[9px] font-black uppercase tracking-widest text-[#14b8a6] border border-[#14b8a6]/30 px-2 py-1"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-8 flex items-center justify-between mt-auto">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#14b8a6]">
                        {viewWorkLabel} →
                    </span>
                </div>
            </Link>
        </article>
    );
}
