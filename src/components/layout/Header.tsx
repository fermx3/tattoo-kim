import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import HomeLink from '@/components/ui/HomeLink';
import LanguageSwitcher from './LanguageSwitcher';
import MobileNav from './MobileNav';
import HeaderCTA from './HeaderCTA';
import { LOCATIONS } from '@/lib/constants';
import type { NavHref, NavSubLink } from './MobileNav';

interface HeaderProps {
    locale: 'es' | 'en';
}

const navLinks: { href: NavHref; label: { es: string; en: string } }[] = [
    { href: '/', label: { es: 'Inicio', en: 'Home' } },
    { href: '/artistas', label: { es: 'Artistas', en: 'Artists' } },
    { href: '/servicios/tatuajes', label: { es: 'Tatuajes', en: 'Tattoos' } },
    { href: '/servicios/piercings', label: { es: 'Piercings', en: 'Piercings' } },
    { href: '/ubicaciones', label: { es: 'Ubicaciones', en: 'Locations' } },
    { href: '/blog', label: { es: 'Blog', en: 'Blog' } },
];

const allLocationsLabel = { es: 'Ver todas las ubicaciones', en: 'See all locations' };

/** Submenú de Ubicaciones: una entrada por sucursal, en el orden de LOCATIONS. */
function locationSubLinks(): NavSubLink[] {
    return LOCATIONS.map((location) => ({
        href: { pathname: '/ubicaciones/[slug]', params: { slug: location.slug } },
        label: location.name,
        // Distingue las dos de Playa: la ciudad si el nombre no la dice, si no la calle.
        detail: location.city !== location.name ? location.city : location.shortAddress,
        hours: location.hours.weekdays,
    }));
}

export default function Header({ locale }: HeaderProps) {
    const subLinks = locationSubLinks();
    const resolvedLinks = navLinks.map((link) => ({
        href: link.href,
        label: link.label[locale],
        children: link.href === '/ubicaciones' ? subLinks : undefined,
    }));

    return (
        <header className="fixed top-0 w-full z-50 bg-[#121212]/90 backdrop-blur-xl border-b border-white/5">
            <nav
                className="max-w-[1920px] mx-auto px-8 h-20 md:h-28 flex items-center justify-between"
                aria-label="Main navigation"
            >
                {/* Logo */}
                <HomeLink
                    href="/"
                    className="shrink-0"
                    aria-label="Kim Tattoo — Inicio"
                >
                    <Image
                        src="/images/logo-white.svg"
                        alt="Kim Tattoo"
                        width={160}
                        height={56}
                        className="h-10 md:h-14 w-auto"
                        priority
                    />
                </HomeLink>

                {/* Desktop nav */}
                <div className="hidden lg:flex items-center gap-10">
                    {resolvedLinks.map(({ href, label, children }, i) => {
                        if (i === 0 && typeof href === 'string') {
                            return (
                                <HomeLink
                                    key={label}
                                    href={href}
                                    className="text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#14b8a6] transition-colors font-black"
                                >
                                    {label}
                                </HomeLink>
                            );
                        }
                        if (children) {
                            // Submenú solo con CSS: se abre con hover o con el foco del teclado.
                            // Los enlaces van en el HTML para que Google los rastree.
                            return (
                                <div key={label} className="group relative flex h-28 items-center">
                                    <Link
                                        href={href}
                                        className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#14b8a6] group-hover:text-[#14b8a6] transition-colors font-black"
                                    >
                                        {label}
                                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" fill="none" stroke="currentColor" strokeWidth={2.5}>
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </Link>
                                    <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 border border-white/10 bg-[#1a1a1a] opacity-0 shadow-2xl transition-opacity duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                                        <ul>
                                            {children.map((child) => (
                                                <li key={child.label} className="border-b border-white/5">
                                                    <Link
                                                        href={child.href}
                                                        className="group/item flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#14b8a6]/10 transition-colors"
                                                    >
                                                        <span className="flex flex-col gap-0.5">
                                                            <span className="text-sm font-bold text-white">{child.label}</span>
                                                            <span className="text-xs text-slate-400">{child.detail} · {child.hours}</span>
                                                        </span>
                                                        <span aria-hidden="true" className="text-slate-600 transition-transform group-hover/item:translate-x-1 group-hover/item:text-[#14b8a6]">→</span>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link
                                            href={href}
                                            className="block px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#14b8a6] hover:bg-[#14b8a6]/10 transition-colors"
                                        >
                                            {allLocationsLabel[locale]}
                                        </Link>
                                    </div>
                                </div>
                            );
                        }
                        return (
                            <Link
                                key={label}
                                href={href}
                                className="text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#14b8a6] transition-colors font-black"
                            >
                                {label}
                            </Link>
                        );
                    })}
                </div>

                {/* Right side: Language switcher + CTA + Mobile trigger */}
                <div className="flex items-center gap-6">
                    <LanguageSwitcher locale={locale} />
                    <HeaderCTA locale={locale} />
                    <MobileNav links={resolvedLinks} locale={locale} allLabel={allLocationsLabel[locale]} />
                </div>
            </nav>
        </header>
    );
}
