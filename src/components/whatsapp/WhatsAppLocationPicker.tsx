import type { ReactNode } from 'react';
import { LOCATIONS } from '@/lib/constants';
import { buildWhatsAppUrl, type WhatsAppContext } from '@/lib/whatsapp';

const PROMPT = {
    es: '¿A qué sucursal?',
    en: 'Which studio?',
} as const;

const PLACEMENT_CLASSES = {
    'bottom-start': 'top-full left-0 mt-2',
    'bottom-center': 'top-full left-1/2 -translate-x-1/2 mt-2',
    'bottom-end': 'top-full right-0 mt-2',
    'top-start': 'bottom-full left-0 mb-3',
    'top-center': 'bottom-full left-1/2 -translate-x-1/2 mb-3',
    'top-end': 'bottom-full right-0 mb-3',
} as const;

export type PickerPlacement = keyof typeof PLACEMENT_CLASSES;

interface WhatsAppLocationPickerProps {
    /** Contenido del botón que abre el selector. */
    children: ReactNode;
    /** Clases del botón (el <summary>). */
    triggerClassName: string;
    /**
     * Clases del contenedor (el <details>). Debe fijar la posición (`relative`
     * o `fixed`): el menú se ancla a él. Por defecto, `relative inline-block`.
     */
    className?: string;
    context?: WhatsAppContext;
    locale?: string;
    placement?: PickerPlacement;
    ariaLabel?: string;
    id?: string;
}

/**
 * Botón de WhatsApp que pregunta la sucursal antes de abrir el chat. Usa
 * <details>/<summary> nativos: cero JavaScript, accesible con teclado.
 * Cada opción conserva el mensaje prellenado del contexto. El cierre al hacer
 * clic fuera o con Escape lo añade `PickerDismiss`, montado en el layout.
 */
export default function WhatsAppLocationPicker({
    children,
    triggerClassName,
    className = 'relative inline-block',
    context = 'general',
    locale = 'es',
    placement = 'bottom-center',
    ariaLabel,
    id,
}: WhatsAppLocationPickerProps) {
    const prompt = locale === 'en' ? PROMPT.en : PROMPT.es;

    return (
        <details id={id} data-picker className={`group ${className}`}>
            <summary
                aria-label={ariaLabel}
                className={`list-none cursor-pointer [&::-webkit-details-marker]:hidden ${triggerClassName}`}
            >
                {children}
            </summary>
            <div
                className={`absolute z-50 w-64 bg-[#121212] border border-white/10 shadow-2xl text-left ${PLACEMENT_CLASSES[placement]}`}
            >
                <p className="px-5 pt-4 pb-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#14b8a6]">
                    {prompt}
                </p>
                <ul>
                    {LOCATIONS.map((location) => (
                        <li key={location.slug} className="border-t border-white/5">
                            <a
                                href={buildWhatsAppUrl(location.slug, context, locale)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col px-5 py-3 hover:bg-white/5 transition-colors"
                            >
                                {/* Ciudad como contexto solo cuando el nombre no la dice ya (p. ej. "5ta Avenida"). */}
                                {location.city !== location.name && (
                                    <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-slate-500">
                                        {location.city}
                                    </span>
                                )}
                                <span className="text-sm font-black tracking-tight normal-case text-white">
                                    {location.name}
                                </span>
                                <span className="text-xs font-light tracking-normal normal-case text-slate-500">
                                    {location.phoneDisplay}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </details>
    );
}
