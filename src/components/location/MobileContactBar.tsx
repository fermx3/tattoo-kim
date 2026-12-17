import { useTranslations } from 'next-intl';
import { MapPinIcon } from '@/components/ui/LocationIcons';
import WhatsAppIcon from '@/components/whatsapp/WhatsAppIcon';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Locale, StudioLocation } from '@/types';

/**
 * Barra fija inferior en celular con los contactos de esta sucursal. En las
 * landings reemplaza al WhatsApp flotante: casi todo el tráfico de anuncios
 * llega desde el teléfono. La página reserva su alto con `pb-20 md:pb-0`.
 */
export default function MobileContactBar({ location, locale }: { location: StudioLocation; locale: Locale }): React.JSX.Element {
    const t = useTranslations('locations');

    return (
        <nav
            aria-label={t('contact_bar', { location: location.name })}
            className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[2fr_1fr] gap-px border-t border-white/10 bg-white/10 pb-[env(safe-area-inset-bottom)] md:hidden"
        >
            <a
                href={buildWhatsAppUrl(location.slug, 'general', locale)}
                target="_blank"
                rel="noopener noreferrer"
                data-conversion="whatsapp"
                className="flex min-h-[60px] items-center justify-center gap-2 bg-[#25D366] text-[13px] font-black uppercase tracking-[0.08em] text-[#06210f]"
            >
                <WhatsAppIcon className="size-[18px]" />
                WhatsApp
            </a>
            <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-conversion="directions"
                className="flex flex-col items-center justify-center gap-1 bg-[#161616] text-[11px] font-bold text-white"
            >
                <MapPinIcon className="size-[18px] text-[#14b8a6]" />
                {t('directions')}
            </a>
        </nav>
    );
}
