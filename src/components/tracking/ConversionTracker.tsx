'use client';

import { useEffect } from 'react';

// gtag lo carga el layout (Google Ads global); fbq, LocationPixels. Pueden no existir.
declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
        fbq?: (...args: unknown[]) => void;
    }
}

const CONVERSION_ID = /^AW-\d+\/[\w-]+$/;

interface ConversionTrackerProps {
    /** Conversiones de Google Ads ("AW-…/etiqueta") que dispara cada contacto. */
    googleSendTo: string[];
}

/**
 * Registra como conversión cada clic en un enlace con `data-conversion`
 * (WhatsApp, Cómo llegar): `conversion` en Google Ads y `Contact` en Meta.
 * Un solo listener delegado en el documento; los enlaces siguen siendo HTML.
 */
export default function ConversionTracker({ googleSendTo }: ConversionTrackerProps): null {
    useEffect(() => {
        const sendTo = googleSendTo.filter((id) => CONVERSION_ID.test(id));

        const onClick = (event: MouseEvent): void => {
            const link = (event.target as Element | null)?.closest<HTMLElement>('[data-conversion]');
            if (!link) return;
            const channel = link.dataset.conversion;
            sendTo.forEach((id) => window.gtag?.('event', 'conversion', { send_to: id, event_label: channel }));
            window.fbq?.('track', 'Contact', { content_name: channel });
        };

        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, [googleSendTo]);

    return null;
}
