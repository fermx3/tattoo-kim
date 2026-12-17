import { useTranslations, useLocale } from 'next-intl';
import LocationPosterCard from '@/components/ui/LocationPosterCard';
import { LOCATIONS } from '@/lib/constants';
import type { Locale } from '@/types';

/**
 * Sucursales en el home: tarjetas póster con la fachada. En celular son un
 * carrusel horizontal (solo CSS, scroll-snap) que deja asomar la siguiente.
 */
export default function LocationsSection(): React.JSX.Element {
    const t = useTranslations('home');
    const locale = useLocale() as Locale;

    return (
        <section className="py-20 md:py-32 px-6 lg:px-16 max-w-7xl mx-auto">
            <div className="mb-12 md:mb-16 flex flex-wrap items-end justify-between gap-6">
                <div>
                    <p className="text-[#14b8a6] font-black uppercase tracking-[0.35em] text-xs mb-4">
                        {t('locations_label')}
                    </p>
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-tight">
                        {t('locations_title')}
                    </h2>
                </div>
                <p className="max-w-sm text-[15px] font-light leading-relaxed text-slate-400">
                    {t('locations_desc')}
                </p>
            </div>

            <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
                {LOCATIONS.map((location, index) => (
                    <LocationPosterCard
                        key={location.slug}
                        location={location}
                        locale={locale}
                        index={index}
                        className="w-[84%] shrink-0 snap-start md:w-auto"
                    />
                ))}
            </div>
        </section>
    );
}
