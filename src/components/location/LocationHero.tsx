import { useTranslations } from 'next-intl';
import LocationFacade from '@/components/ui/LocationFacade';
import GoogleStars from '@/components/ui/GoogleStars';
import WhatsAppIcon from '@/components/whatsapp/WhatsAppIcon';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Locale, StudioLocation } from '@/types';

interface LocationHeroProps {
    location: StudioLocation;
    locale: Locale;
    /** Calificación de Google de esta sucursal; sin ella no se muestra la línea. */
    rating?: { score: number; totalReviews: number };
}

/**
 * Primera pantalla de la landing, lo que decide el clic del anuncio: fachada,
 * H1 con el mismo texto que el anuncio, calificación, dirección y horario, y
 * los contactos de esta sucursal (WhatsApp y Cómo llegar).
 */
export default function LocationHero({ location, locale, rating }: LocationHeroProps): React.JSX.Element {
    const t = useTranslations('locations');
    const eyebrow = location.city !== location.name ? `${location.name} · ${location.city}` : location.city;

    return (
        <section className="relative isolate flex min-h-[560px] items-end overflow-hidden md:min-h-[640px] md:items-center">
            <div className="absolute inset-0 -z-10">
                <LocationFacade
                    location={location}
                    locale={locale}
                    orientation="landscape"
                    sizes="100vw"
                    priority
                    quality={50}
                    toned={false}
                    fallbackClassName="w-1/3 max-w-xs -translate-y-1/3 md:translate-x-1/2 md:translate-y-0"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,.98)_0%,rgba(10,10,10,.85)_45%,rgba(10,10,10,.15)_85%)] md:bg-[linear-gradient(90deg,rgba(10,10,10,.95)_0%,rgba(10,10,10,.82)_42%,rgba(10,10,10,.2)_100%)]"
                />
            </div>

            <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-40 md:py-24 lg:px-16">
                <div className="flex max-w-2xl flex-col gap-5">
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-[#2dd4bf]">{eyebrow}</p>
                    <h1 className="text-4xl font-black leading-none tracking-tighter text-white md:text-6xl">
                        {location.landing.headline[locale]}
                    </h1>
                    {rating && rating.totalReviews > 0 && (
                        // div, no p: GoogleStars es un <div> y no puede ir dentro de un <p>.
                        <div className="flex items-center gap-2.5 text-[15px] text-slate-200">
                            <GoogleStars rating={rating.score} size="sm" />
                            {t('rating', { score: rating.score, count: rating.totalReviews })}
                        </div>
                    )}
                    <p className="text-base font-light leading-relaxed text-slate-300">
                        {location.shortAddress}, {location.city}
                        <br />
                        {t('open_daily', { hours: location.hours.weekdays })}
                    </p>
                    <div className="mt-1 hidden flex-wrap gap-3 md:flex">
                        <a
                            href={buildWhatsAppUrl(location.slug, 'general', locale)}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-conversion="whatsapp"
                            className="inline-flex min-h-[52px] items-center gap-2.5 bg-[#25D366] px-8 text-[13px] font-black uppercase tracking-[0.15em] text-[#06210f] transition-colors hover:bg-[#1ebe5d]"
                        >
                            <WhatsAppIcon className="size-[18px]" />
                            {t('write_whatsapp')}
                        </a>
                        <a
                            href={location.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-conversion="directions"
                            className="inline-flex min-h-[52px] items-center px-2 text-xs font-black uppercase tracking-[0.18em] text-[#2dd4bf] hover:text-white"
                        >
                            {t('directions')} <span aria-hidden="true">&nbsp;↗</span>
                        </a>
                    </div>
                    <p className="w-fit bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">{t('languages_chip')}</p>
                </div>
            </div>
        </section>
    );
}
