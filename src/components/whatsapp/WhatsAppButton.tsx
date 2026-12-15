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

function WhatsAppIcon({ className }: { className: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            className={className}
            aria-hidden="true"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.523 5.847L.057 23.882a.5.5 0 0 0 .613.613l6.054-1.468A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5-1.363l-.36-.214-3.724.903.921-3.618-.235-.373A9.79 9.79 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
        </svg>
    );
}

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
                    <WhatsAppIcon className="size-7" />
                </WhatsAppLocationPicker>
            );
        }

        return (
            <a
                id="whatsapp-floating-button"
                href={buildWhatsAppUrl(location, context, locale)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel}
                className={`${FLOATING_POSITION} ${FLOATING_SHAPE}`}
            >
                <WhatsAppIcon className="size-7" />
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
                <WhatsAppIcon className="size-4" />
                {label}
            </WhatsAppLocationPicker>
        );
    }

    return (
        <a
            href={buildWhatsAppUrl(location, context, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className={INLINE_CLASSES}
        >
            <WhatsAppIcon className="size-4" />
            {label}
        </a>
    );
}
