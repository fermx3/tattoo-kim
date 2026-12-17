import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getOtherLocations } from '@/lib/constants';
import type { StudioLocation } from '@/types';

/**
 * Franja bajo el header de la landing: ruta visible (Inicio › Ubicaciones ›
 * sucursal) y el selector "Cambiar sucursal", que lleva a la landing de la otra
 * sucursal (no a su WhatsApp) para que cada contacto lo cuente su píxel.
 */
export default function LocationTopBar({ location }: { location: StudioLocation }): React.JSX.Element {
    const t = useTranslations('locations');
    const others = getOtherLocations(location.slug);

    return (
        <div className="border-b border-white/5 bg-[#0d0d0d]">
            <div className="mx-auto flex min-h-12 max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-1 text-[13px] lg:px-16">
                <nav aria-label="Breadcrumb" className="hidden text-slate-500 sm:block">
                    <ol className="flex items-center gap-2">
                        <li><Link href="/" className="text-slate-400 hover:text-[#14b8a6]">{t('breadcrumb_home')}</Link></li>
                        <li aria-hidden="true">›</li>
                        <li><Link href="/ubicaciones" className="text-slate-400 hover:text-[#14b8a6]">{t('breadcrumb_locations')}</Link></li>
                        <li aria-hidden="true">›</li>
                        <li aria-current="page" className="text-slate-200">{location.name}</li>
                    </ol>
                </nav>
                <details data-picker className="group relative w-full sm:w-auto">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-slate-300 [&::-webkit-details-marker]:hidden">
                        <span>
                            {t('you_are_at')} <strong className="text-white">{location.name}</strong>
                        </span>
                        <span className="font-bold text-[#14b8a6]">
                            {t('change_location')} <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-180">▾</span>
                        </span>
                    </summary>
                    <ul className="absolute right-0 top-full z-40 w-full border border-white/10 bg-[#1a1a1a] shadow-2xl sm:w-72">
                        {others.map((other) => (
                            <li key={other.slug} className="border-b border-white/5 last:border-b-0">
                                <Link
                                    href={{ pathname: '/ubicaciones/[slug]', params: { slug: other.slug } }}
                                    className="flex min-h-12 items-center justify-between gap-3 px-4 text-white hover:bg-[#14b8a6]/10"
                                >
                                    <span>
                                        {other.name}{' '}
                                        <span className="text-xs text-slate-500">
                                            · {other.city !== other.name ? other.city : other.shortAddress}
                                        </span>
                                    </span>
                                    <span aria-hidden="true" className="text-[#14b8a6]">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </details>
            </div>
        </div>
    );
}
