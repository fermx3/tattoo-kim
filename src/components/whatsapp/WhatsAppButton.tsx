import WhatsAppIcon from '@/components/whatsapp/WhatsAppIcon';
import WhatsAppLocationPicker from '@/components/whatsapp/WhatsAppLocationPicker';
import { buildWhatsAppUrl, type WhatsAppContext } from '@/lib/whatsapp';
import type { StudioSlug } from '@/types';

interface WhatsAppButtonProps {
    /** Sucursal destino. Sin ella, el botón pregunta la sucursal. */
    location?: StudioSlug;
    context?: WhatsAppContext;
    variant: 'floating' | 'inline';
    label?: string;
    locale?: string;
}

const FLOATING_POSITION = 'fixed bottom-6 right-6 z-50';
const FLOATING_SHAPE =
    'flex items-center justify-center size-14 rounded-full bg-[#25D366] shadow-lg hover:bg-[#1ebe5d] hover:scale-110 transition-all duration-200';
const INLINE_CLASSES =
    'inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 font-black uppercase tracking-widest text-xs hover:bg-[#1ebe5d] transition-colors';

export default function WhatsAppButton({
    location,
    context = 'general',
    variant,
    label = 'WhatsApp',
    locale = 'es',
}: WhatsAppButtonProps) {
    const ariaLabel = locale === 'en' ? 'Contact us on WhatsApp' : 'Contactar por WhatsApp';

    if (variant === 'floating') {
        if (!location) {
            // Se oculta en las páginas que montan su propio botón flotante
            // directo (p. ej. la página de una sucursal).
            return (
                <WhatsAppLocationPicker
                    id="whatsapp-floating-picker"
                    className={`${FLOATING_POSITION} [body:has(#whatsapp-floating-button)_&]:hidden`}
                    triggerClassName={FLOATING_SHAPE}
                    context={context}
                    locale={locale}
                    placement="top-end"
                    ariaLabel={ariaLabel}
                >
                    <WhatsAppIcon className="size-7 fill-white" />
                </WhatsAppLocationPicker>
            );
        }

        return (
            <a
                id="whatsapp-floating-button"
                href={buildWhatsAppUrl(location, context, locale)}
                target="_blank"
                rel="noopener noreferrer"
                data-conversion="whatsapp"
                aria-label={ariaLabel}
                className={`${FLOATING_POSITION} ${FLOATING_SHAPE}`}
            >
                <WhatsAppIcon className="size-7 fill-white" />
            </a>
        );
    }

    // Inline variant
    if (!location) {
        return (
            <WhatsAppLocationPicker
                triggerClassName={INLINE_CLASSES}
                context={context}
                locale={locale}
                placement="bottom-start"
            >
                <WhatsAppIcon className="size-4 fill-white" />
                {label}
            </WhatsAppLocationPicker>
        );
    }

    return (
        <a
            href={buildWhatsAppUrl(location, context, locale)}
            target="_blank"
            rel="noopener noreferrer"
            data-conversion="whatsapp"
            className={INLINE_CLASSES}
        >
            <WhatsAppIcon className="size-4 fill-white" />
            {label}
        </a>
    );
}
