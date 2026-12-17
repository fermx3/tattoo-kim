import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import CTAButton from '@/components/ui/CTAButton';
import { Link } from '@/i18n/navigation';
import GoogleRatingBadge from '@/components/ui/GoogleRatingBadge';
import type { CombinedGoogleRating } from '@/types';
import { LOCATIONS } from '@/lib/constants';

interface HeroSectionProps {
    googleRating: CombinedGoogleRating;
    profileUrl: string;
}

export default function HeroSection({ googleRating, profileUrl }: HeroSectionProps) {
    const t = useTranslations('home');
    const locale = useLocale();

    return (
        // Fondo oscuro con el logo vectorial como marca de agua: nítido en cualquier
        // pantalla (la imagen anterior, de 1024 px, se pixelaba al estirarse) y
        // deja el título como primer elemento grande en pintarse.
        // Sin overflow-hidden en la sección: recortaría el selector de sucursal del
        // CTA. Solo la marca de agua se recorta, en su propio contenedor; z-10 deja
        // el menú por encima de la sección siguiente cuando se sale del hero.
        <section className="relative isolate z-10 h-screen min-h-[600px] flex items-center bg-[radial-gradient(circle_at_70%_25%,#16302d_0%,#121212_60%)] md:bg-[radial-gradient(circle_at_78%_45%,#16302d_0%,#121212_55%)]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <Image
                    src="/images/logo-full-white.svg"
                    alt=""
                    width={1130}
                    height={850}
                    priority
                    className="absolute top-28 -right-24 w-[420px] opacity-[0.08] md:top-1/2 md:-right-10 md:w-[min(820px,60vw)] md:-translate-y-1/2"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16">
                <div className="max-w-2xl flex flex-col items-start">
                    {/* Studio label */}
                    <p className="text-[#14b8a6] font-black uppercase tracking-[0.35em] text-xs mb-6">
                        Kim Tattoo Studio
                    </p>

                    {/* Title */}
                    <h1 className="text-6xl md:text-[6rem] lg:text-[7.5rem] font-black text-white mb-6 leading-[0.88] uppercase tracking-tighter">
                        {t('hero_title')}
                    </h1>

                    {/* Accent line */}
                    <div className="w-16 h-[2px] bg-[#14b8a6] mb-8" />

                    {/* Subtitle */}
                    <p className="text-lg text-slate-300 mb-6 font-light leading-relaxed max-w-lg">
                        {t('hero_subtitle')}
                    </p>

                    {/* Google Rating Badge */}
                    <div className="mb-12">
                        <GoogleRatingBadge rating={googleRating} profileUrl={profileUrl} />
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
                        <CTAButton
                            context="general"
                            variant="primary"
                            size="lg"
                            label={t('hero_cta')}
                            locale={locale}
                        />
                        <Link
                            href="/servicios/tatuajes"
                            className="inline-block py-1 text-sm font-black uppercase tracking-widest text-white border-b-2 border-[#14b8a6] transition-colors hover:text-[#14b8a6]"
                        >
                            {t('hero_secondary_cta')}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Las sucursales, como pie del hero (solo escritorio): cada una lleva a su landing */}
            <nav
                aria-label={t('hero_locations_aria')}
                className="absolute bottom-8 left-0 right-0 mx-auto hidden w-full max-w-7xl px-6 md:block lg:px-16"
            >
                <ul className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.25em] text-slate-400">
                    {LOCATIONS.map((location, i) => (
                        <li key={location.slug} className="flex items-center gap-4">
                            {i > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                            <Link
                                href={{ pathname: '/ubicaciones/[slug]', params: { slug: location.slug } }}
                                className="inline-flex min-h-11 items-center gap-2 border-b border-transparent transition-colors hover:border-[#14b8a6] hover:text-[#14b8a6] focus-visible:text-[#14b8a6]"
                            >
                                {location.name}
                                <span aria-hidden="true" className="text-[#14b8a6]">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
                <div className="w-[1px] h-12 bg-white animate-pulse" />
            </div>
        </section>
    );
}
