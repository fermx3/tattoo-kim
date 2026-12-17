import Image from 'next/image';
import type { Locale, StudioLocation } from '@/types';

interface LocationFacadeProps {
    location: StudioLocation;
    locale: Locale;
    /** `portrait` para tarjetas póster, `landscape` para filas. */
    orientation: 'portrait' | 'landscape';
    sizes: string;
    /** Clases extra de la <img> (hover, etc.). El contenedor debe ser `relative`. */
    imageClassName?: string;
    /** Clases del logo de respaldo (tamaño y posición). */
    fallbackClassName?: string;
    priority?: boolean;
    /** Calidad de next/image; 50 para fondos bajo un velo oscuro. */
    quality?: 50 | 75;
    /**
     * Aplica el ajuste de tono de la foto (filtros CSS). Desactívalo en fondos
     * grandes bajo un velo oscuro: el velo ya oscurece y los filtros encarecen
     * el pintado de toda la imagen (pesaba en el Lighthouse de la landing).
     */
    toned?: boolean;
}

/**
 * Fachada de una sucursal a sangre dentro de su contenedor. Sin foto, pinta un
 * fondo oscuro con el logo, para que ninguna tarjeta se quede vacía.
 */
export default function LocationFacade({
    location,
    locale,
    orientation,
    sizes,
    imageClassName = '',
    fallbackClassName = 'w-1/2',
    priority = false,
    quality = 75,
    toned = true,
}: LocationFacadeProps): React.JSX.Element {
    const facade = location.facade;

    if (!facade) {
        return (
            <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,#1f2a28_0%,#141414_70%)]">
                <Image
                    src="/images/logo-full-white.svg"
                    alt=""
                    width={1130}
                    height={850}
                    className={`h-auto opacity-90 ${fallbackClassName}`}
                />
            </div>
        );
    }

    const image = orientation === 'landscape' ? (facade.landscape ?? facade.portrait) : facade.portrait;
    const tone = !toned ? '' : facade.daylight ? 'brightness-[.7] contrast-[1.1] saturate-[.9]' : 'brightness-90';

    const img = (
        <Image
            src={image.src}
            alt={facade.alt[locale]}
            fill
            sizes={sizes}
            priority={priority}
            quality={quality}
            className={`object-cover ${image.position} ${tone} ${imageClassName}`}
        />
    );

    // El acercamiento va en un contenedor para no chocar con el `scale` del hover.
    return image.zoom ? <div className={`absolute inset-0 ${image.zoom}`}>{img}</div> : img;
}
