import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import LocationFacade from '@/components/ui/LocationFacade';
import WhatsAppIcon from '@/components/whatsapp/WhatsAppIcon';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Locale, StudioLocation } from '@/types';

interface LocationPosterCardProps {
    location: StudioLocation;
    locale: Locale;
    /** Posición en la lista; se muestra como "01", "02"… */
    index: number;
    className?: string;
}

/**
 * Tarjeta póster: la fachada llena la tarjeta y toda ella enlaza a la página
 * de la sucursal (enlace estirado). WhatsApp va encima como acción aparte.
 */
export default function LocationPosterCard({
    location,
    locale,
    index,
    className = '',
}: LocationPosterCardProps): React.JSX.Element {
    const t = useTranslations('home');

    return (
        <article
            className={`group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden bg-[#171717] ${className}`}
        >
            {/* Fondo: foto y velo van detrás (-z-10) para que el enlace estirado cubra toda la tarjeta */}
            <div className="absolute inset-0 -z-10">
                <LocationFacade
                    location={location}
                    locale={locale}
                    orientation="portrait"
                    sizes="(max-width: 768px) 84vw, (max-width: 1280px) 33vw, 420px"
                    imageClassName="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    fallbackClassName="w-[48%] -translate-y-[75%]"
                />

                {/* Velo para leer el texto sobre cualquier foto */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,.96)_0%,rgba(10,10,10,.7)_28%,transparent_55%),linear-gradient(to_bottom,rgba(10,10,10,.55)_0%,transparent_22%)]"
                />
            </div>

            <div className="absolute top-5 left-6 right-5 flex items-center justify-between">
                <span aria-hidden="true" className="text-4xl font-black leading-none text-[#14b8a6]/60">
                    {String(index + 1).padStart(2, '0')}
                </span>
                <a
                    href={buildWhatsAppUrl(location.slug, 'general', locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('locations_whatsapp_aria', { location: location.name })}
                    className="relative z-10 flex size-11 items-center justify-center rounded-full bg-[#121212]/75 text-white transition-colors hover:bg-[#14b8a6] hover:text-[#0b0b0b]"
                >
                    <WhatsAppIcon className="size-[18px]" />
                </a>
            </div>

            <div className="flex flex-col gap-2.5 p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#2dd4bf]">
                    {location.city}
                </p>
                <h3 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white">
                    {location.name}
                </h3>
                <p className="text-[13px] leading-relaxed text-slate-300">
                    {location.shortAddress}
                    <br />
                    {t('locations_hours_weekdays')} · {location.hours.weekdays}
                </p>
                <div aria-hidden="true" className="relative mt-2.5 h-px bg-white/15">
                    <div className="absolute left-0 top-0 h-0.5 w-12 bg-[#14b8a6] transition-all duration-500 group-hover:w-full motion-reduce:transition-none" />
                </div>
                <Link
                    href={{ pathname: '/ubicaciones/[slug]', params: { slug: location.slug } }}
                    aria-label={t('locations_view_aria', { location: location.name })}
                    className="flex items-center justify-between pt-2 text-xs font-black uppercase tracking-[0.2em] text-white focus-visible:outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#14b8a6]"
                >
                    {t('locations_view')}
                    <span
                        aria-hidden="true"
                        className="flex size-13 items-center justify-center rounded-full border border-[#14b8a6] text-xl tracking-normal text-[#14b8a6] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#14b8a6] group-hover:text-[#0b0b0b] motion-reduce:transition-none"
                    >
                        →
                    </span>
                </Link>
            </div>
        </article>
    );
}
