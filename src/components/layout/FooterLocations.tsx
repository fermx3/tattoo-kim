'use client';

import { Link } from '@/i18n/navigation';
import { LOCATIONS } from '@/lib/constants';
import { useCurrentStudio } from '@/lib/use-current-studio';

const TEXT = {
    es: { schedule: 'Horario', location: 'Ubicaciones', allWeek: 'Lun – Dom:', other: '¿Buscas otra sucursal?' },
    en: { schedule: 'Hours', location: 'Locations', allWeek: 'Mon – Sun:', other: 'Looking for another studio?' },
} as const;

const HEADING = 'text-white font-black mb-6 uppercase tracking-[0.2em] text-[10px]';

/**
 * Columnas de horario y sucursales del footer. En la landing de una sucursal
 * muestran solo sus datos (el teléfono como texto, sin botón de llamar) y
 * enlazan a las otras landings; en el resto del sitio, las tres sucursales.
 */
export default function FooterLocations({ locale }: { locale: 'es' | 'en' }): React.JSX.Element {
    const t = TEXT[locale];
    const studio = useCurrentStudio();
    const shown = studio ? [studio] : LOCATIONS;

    return (
        <>
            <div>
                <h3 className={HEADING}>{t.schedule}</h3>
                <ul className="text-slate-500 font-light text-sm space-y-4">
                    {/* Hoy todas abren igual de lunes a domingo; si alguna cambia por día, desglosar aquí. */}
                    {shown.map((location) => (
                        <li key={location.slug}>
                            <p className="text-white font-medium mb-1">{location.name}</p>
                            {t.allWeek} {location.hours.weekdays}
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h3 className={HEADING}>{studio ? studio.name : t.location}</h3>
                {studio ? (
                    <div className="text-slate-500 font-light text-sm space-y-4">
                        <p>
                            {studio.shortAddress}
                            <br />
                            {studio.phoneDisplay}
                        </p>
                        <div>
                            <p className="text-white font-medium mb-2">{t.other}</p>
                            <ul className="space-y-2">
                                {LOCATIONS.filter((l) => l.slug !== studio.slug).map((other) => (
                                    <li key={other.slug}>
                                        <Link
                                            href={{ pathname: '/ubicaciones/[slug]', params: { slug: other.slug } }}
                                            className="hover:text-[#14b8a6] transition-colors"
                                        >
                                            {other.name} →
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ) : (
                    <ul className="text-slate-500 font-light text-sm space-y-4">
                        {LOCATIONS.map((location) => (
                            <li key={location.slug}>
                                <p className="text-white font-medium mb-1">{location.name}</p>
                                <a href={`tel:${location.phone}`} className="hover:text-[#14b8a6] transition-colors">
                                    {location.phoneDisplay}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}
