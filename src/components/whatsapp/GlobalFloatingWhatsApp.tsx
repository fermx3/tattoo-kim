'use client';

import WhatsAppButton from '@/components/whatsapp/WhatsAppButton';
import { useCurrentStudio } from '@/lib/use-current-studio';

/**
 * WhatsApp flotante del sitio (pregunta la sucursal). En las landings de
 * sucursal no se muestra: ahí la página pone su propio botón directo y, en
 * celular, la barra fija de contacto.
 */
export default function GlobalFloatingWhatsApp({ locale }: { locale: string }): React.JSX.Element | null {
    const studio = useCurrentStudio();
    if (studio) return null;
    return <WhatsAppButton variant="floating" locale={locale} />;
}
