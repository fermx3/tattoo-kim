'use client';

import { usePathname } from 'next/navigation';
import { LOCATIONS } from '@/lib/constants';
import type { StudioLocation } from '@/types';

// /es/ubicaciones/<slug> o /en/locations/<slug>
const LANDING_PATH = /^\/(?:es|en)\/(?:ubicaciones|locations)\/([^/?#]+)\/?$/;

/**
 * Sucursal de la landing en la que está el usuario, o null fuera de ellas.
 * Sirve para que el header, el footer y el WhatsApp flotante muestren solo los
 * contactos de esa sucursal. En el prerender también se conoce la ruta, así que
 * el HTML estático ya sale con la sucursal correcta.
 */
export function useCurrentStudio(): StudioLocation | null {
    const pathname = usePathname();
    const slug = pathname.match(LANDING_PATH)?.[1];
    return LOCATIONS.find((location) => location.slug === slug) ?? null;
}
