import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import LocationFacade from '@/components/ui/LocationFacade';
import { ClockIcon, MapPinIcon, PhoneIcon } from '@/components/ui/LocationIcons';
import WhatsAppIcon from '@/components/whatsapp/WhatsAppIcon';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Locale, StudioLocation } from '@/types';

interface LocationRowProps {
    location: StudioLocation;
    locale: Locale;
    /** Posición en la lista: numera la fila y alterna el lado de la foto. */
    index: number;
}

const SECONDARY_ACTION =
    'relative z-10 inline-flex min-h-[52px] items-center gap-2.5 border border-white/20 px-5 text-xs font-bold uppercase tracking-[0.15em] text-slate-200 transition-colors hover:border-[#14b8a6] hover:text-[#14b8a6]';

/**
 * Fila de /ubicaciones: fachada grande de un lado y datos completos del otro.
 * Toda la fila enlaza a la página de la sucursal (enlace estirado); WhatsApp,
 * teléfono y "Cómo llegar" van encima como acciones aparte.
 */
export default function LocationRow({ location, locale, index }: LocationRowProps): React.JSX.Element {
    const t = useTranslations('locations');
    const tHome = useTranslations('home');
    const reversed = index % 2 === 1;

    return (
        <article
            id={location.slug}
            className={`group relative grid scroll-mt-32 items-center gap-7 md:gap-16 ${reversed ? 'md:grid-cols-[5fr_7fr]' : 'md:grid-cols-[7fr_5fr]'}`}
        >
            <div className={`relative aspect-[4/3] overflow-hidden bg-[#171717] ${reversed ? 'md:order-2' : ''}`}>
                <LocationFacade
                    location={location}
                    locale={locale}
                    orientation="landscape"
                    sizes="(max-width: 768px) 100vw, 60vw"
                    priority={index === 0}
                    imageClassName="transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    fallbackClassName="w-1/3"
                />
                <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 bg-[#14b8a6] px-4 py-2.5 text-xs font-black tracking-[0.2em] text-[#0b0b0b]"
                >
                    {String(index + 1).padStart(2, '0')}
                </span>
            </div>

            <div className="flex flex-col gap-5">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#14b8a6]">{location.city}</p>
                <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white md:text-6xl">
                    {location.name}
                </h2>

                <ul className="mt-2 flex flex-col gap-3 text-[15px] font-light leading-relaxed text-slate-300">
                    <li className="flex gap-3">
                        <MapPinIcon className="mt-0.5 size-[18px] shrink-0 text-[#14b8a6]" />
                        {location.address}
                    </li>
                    <li className="flex gap-3">
                        <ClockIcon className="mt-0.5 size-[18px] shrink-0 text-[#14b8a6]" />
                        {t('weekdays')} · {location.hours.weekdays}
                    </li>
                    <li className="flex gap-3">
                        <PhoneIcon className="mt-0.5 size-[18px] shrink-0 text-[#14b8a6]" />
                        <a href={`tel:+${location.phone}`} className="relative z-10 transition-colors hover:text-[#14b8a6]">
                            {location.phoneDisplay}
                        </a>
                    </li>
                </ul>

                <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                        href={{ pathname: '/ubicaciones/[slug]', params: { slug: location.slug } }}
                        aria-label={tHome('locations_view_aria', { location: location.name })}
                        className="inline-flex min-h-[52px] items-center gap-3 bg-[#14b8a6] px-7 text-xs font-black uppercase tracking-[0.2em] text-[#0b0b0b] transition-colors group-hover:bg-[#5eead4] focus-visible:outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#14b8a6]"
                    >
                        {tHome('locations_view')}
                        <span aria-hidden="true">→</span>
                    </Link>
                    <a
                        href={buildWhatsAppUrl(location.slug, 'general', locale)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={tHome('locations_whatsapp_aria', { location: location.name })}
                        className={SECONDARY_ACTION}
                    >
                        <WhatsAppIcon className="size-4" />
                        WhatsApp
                    </a>
                    <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY_ACTION}>
                        {t('directions')}
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </article>
    );
}
