'use client';

import WhatsAppLocationPicker from '@/components/whatsapp/WhatsAppLocationPicker';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { useCurrentStudio } from '@/lib/use-current-studio';

const TRIGGER =
    'bg-[#134e4a] text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-[#14b8a6] transition-all';

const LABEL = { es: 'Agenda tu Cita', en: 'Book Appointment' } as const;

/**
 * Botón de WhatsApp del header. En la landing de una sucursal va directo a
 * ella (sin preguntar); en el resto del sitio abre el selector de sucursal.
 */
export default function HeaderCTA({ locale }: { locale: 'es' | 'en' }): React.JSX.Element {
    const studio = useCurrentStudio();

    if (studio) {
        return (
            <a
                href={buildWhatsAppUrl(studio.slug, 'general', locale)}
                target="_blank"
                rel="noopener noreferrer"
                data-conversion="whatsapp"
                className={`hidden md:block ${TRIGGER}`}
            >
                WhatsApp {studio.name}
            </a>
        );
    }

    return (
        <WhatsAppLocationPicker
            className="relative hidden md:block"
            triggerClassName={`inline-block ${TRIGGER}`}
            locale={locale}
            placement="bottom-end"
        >
            {LABEL[locale]}
        </WhatsAppLocationPicker>
    );
}
