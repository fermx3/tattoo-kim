import WhatsAppLocationPicker, { type PickerPlacement } from '@/components/whatsapp/WhatsAppLocationPicker';
import { buildWhatsAppUrl, type WhatsAppContext } from '@/lib/whatsapp';
import type { StudioSlug } from '@/types';

interface CTAButtonProps {
    /** Sucursal destino. Sin ella, el botón pregunta la sucursal. */
    location?: StudioSlug;
    context?: WhatsAppContext;
    variant?: 'primary' | 'secondary';
    size?: 'sm' | 'md' | 'lg';
    label: string;
    className?: string;
    locale?: string;
    /** Hacia dónde abre el selector de sucursal (solo sin `location`). */
    menuPlacement?: PickerPlacement;
}

export default function CTAButton({
    location,
    context = 'general',
    variant = 'primary',
    size = 'md',
    label,
    className = '',
    locale = 'es',
    menuPlacement = 'bottom-start',
}: CTAButtonProps) {
    const sizeClasses = {
        sm: 'px-6 py-3 text-xs',
        md: 'px-10 py-4 text-xs',
        lg: 'px-12 py-5 text-sm',
    };

    const variantClasses = {
        primary:
            'bg-white text-[#121212] hover:bg-[#14b8a6] hover:text-white',
        secondary:
            'bg-transparent text-white border-b-2 border-[#14b8a6] hover:text-[#14b8a6] rounded-none px-0 py-1',
    };

    const buttonClasses = `inline-block font-black uppercase tracking-widest transition-all ${sizeClasses[size]} ${variantClasses[variant]}`;

    if (!location) {
        return (
            <WhatsAppLocationPicker
                className={`relative inline-block ${className}`}
                triggerClassName={buttonClasses}
                context={context}
                locale={locale}
                placement={menuPlacement}
            >
                {label}
            </WhatsAppLocationPicker>
        );
    }

    return (
        <a
            href={buildWhatsAppUrl(location, context, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClasses} ${className}`}
        >
            {label}
        </a>
    );
}
