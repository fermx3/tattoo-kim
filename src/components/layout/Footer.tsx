import Image from 'next/image';
import Link from 'next/link';
import { INSTAGRAM_URL } from '@/lib/constants';
import FooterLocations from './FooterLocations';

interface FooterProps {
    locale: 'es' | 'en';
}

const content = {
    es: {
        tagline:
            'Más que un estudio, una experiencia artística dedicada a la expresión personal y la excelencia técnica.',
        rights: '© 2025 Kim Tattoo Studio. Todos los derechos reservados.',
    },
    en: {
        tagline:
            'More than a studio, an artistic experience dedicated to personal expression and technical excellence.',
        rights: '© 2025 Kim Tattoo Studio. All rights reserved.',
    },
};

export default function Footer({ locale }: FooterProps) {
    const t = content[locale];

    return (
        <footer className="bg-black py-24 px-8 border-t border-white/5">
            <div className="max-w-[1920px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link
                            href={`/${locale}`}
                            className="mb-8 block w-fit"
                            aria-label="Kim Tattoo"
                        >
                            <Image
                                src="/images/icon-white.svg"
                                alt="Kim Tattoo"
                                width={64}
                                height={64}
                                className="size-16"
                            />
                        </Link>
                        <p className="text-slate-500 font-light max-w-sm text-base leading-relaxed">
                            {t.tagline}
                        </p>
                    </div>

                    {/* Horario y sucursales: en una landing, solo los de esa sucursal */}
                    <FooterLocations locale={locale} />
                </div>

                {/* Bottom bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-600 font-light text-xs tracking-wider">
                        {t.rights}
                    </p>
                    <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram de Kim Tattoo"
                        className="text-slate-500 hover:text-[#14b8a6] transition-colors text-sm font-black uppercase tracking-widest"
                    >
                        Instagram
                    </a>
                </div>
            </div>
        </footer>
    );
}
