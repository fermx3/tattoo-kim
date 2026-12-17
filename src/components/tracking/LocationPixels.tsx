import Script from 'next/script';
import type { StudioLocation } from '@/types';

// Los IDs vienen de constants.ts, pero se validan antes de interpolarlos en JS.
const GOOGLE_ADS_ID = /^AW-\d+$/;
const META_PIXEL_ID = /^\d+$/;

interface LocationPixelsProps {
    tracking: StudioLocation['tracking'];
}

/**
 * Pixeles de anuncios propios de una sucursal, solo en su página.
 * - Google Ads: reusa el gtag.js que carga el layout (AW global) y solo
 *   añade el `config` de esta cuenta; la cola de dataLayer tolera el orden.
 * - Meta Pixel: `afterInteractive`. Con `lazyOnload` se perdían las visitas
 *   que vienen de un anuncio y salen rápido; el costo en velocidad es mínimo.
 */
export default function LocationPixels({ tracking }: LocationPixelsProps) {
    if (!tracking) return null;
    const { googleAdsId, metaPixelId } = tracking;

    return (
        <>
            {googleAdsId && GOOGLE_ADS_ID.test(googleAdsId) && (
                <Script id={`google-ads-${googleAdsId}`} strategy="afterInteractive">
                    {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('config', '${googleAdsId}');`}
                </Script>
            )}
            {metaPixelId && META_PIXEL_ID.test(metaPixelId) && (
                <Script id={`meta-pixel-${metaPixelId}`} strategy="afterInteractive">
                    {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;
n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`}
                </Script>
            )}
        </>
    );
}
