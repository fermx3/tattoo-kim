'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import type { ComponentProps } from 'react';
import { Link } from '@/i18n/navigation';

export type NavHref = ComponentProps<typeof Link>['href'];

/** Entrada de un submenú (p. ej. cada sucursal bajo Ubicaciones). */
export interface NavSubLink {
    href: NavHref;
    label: string;
    /** Línea secundaria: ciudad o calle. */
    detail: string;
    hours: string;
}

// Detecta la hidratación sin setState dentro de un efecto: en servidor el
// snapshot es false, en cliente true. Necesario porque los portales requieren
// document. Ver react-hooks/set-state-in-effect.
const subscribeToNothing = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

interface MobileNavProps {
    links: { href: NavHref; label: string; children?: NavSubLink[] }[];
    locale: 'es' | 'en';
    /** Texto del enlace "Ver todas" al final de un submenú. */
    allLabel: string;
}

export default function MobileNav({ links, locale, allLabel }: MobileNavProps) {
    const [open, setOpen] = useState(false);
    const [expanded, setExpanded] = useState<string | null>(null);
    const mounted = useSyncExternalStore(subscribeToNothing, getSnapshot, getServerSnapshot);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    // The single toggle button — always floats above everything via inline z-index
    const toggleButton = (
        <button
            id="mobile-menu-button"
            aria-label={open
                ? (locale === 'es' ? 'Cerrar menú' : 'Close menu')
                : (locale === 'es' ? 'Abrir menú' : 'Open menu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden fixed flex items-center justify-center w-11 h-11 rounded-full"
            style={{
                // Matches header px-8 (32px) and h-20 center (80px / 2 - 22px = 18px)
                top: 18,
                right: 20,
                zIndex: 99999,
                background: open ? 'rgba(20,184,166,0.12)' : 'transparent',
                border: open ? '1px solid rgba(20,184,166,0.3)' : '1px solid transparent',
                transition: 'background 250ms ease, border-color 250ms ease',
            }}
        >
            <span className="relative w-5 h-[14px] flex flex-col justify-between">
                {/* Top bar: straight or top-arm of X */}
                <span
                    className="block w-full h-[2px] bg-white origin-center"
                    style={{
                        transition: 'transform 300ms cubic-bezier(0.4,0,0.2,1)',
                        transform: open ? 'translateY(6px) rotate(45deg)' : 'none',
                    }}
                />
                {/* Middle bar: fades out */}
                <span
                    className="block w-full h-[2px] bg-white"
                    style={{
                        transition: 'opacity 200ms ease, transform 300ms ease',
                        opacity: open ? 0 : 1,
                        transform: open ? 'scaleX(0)' : 'none',
                    }}
                />
                {/* Bottom bar: straight or bottom-arm of X */}
                <span
                    className="block w-full h-[2px] bg-white origin-center"
                    style={{
                        transition: 'transform 300ms cubic-bezier(0.4,0,0.2,1)',
                        transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none',
                    }}
                />
            </span>
        </button>
    );

    const overlay = open && (
        <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={locale === 'es' ? 'Menú de navegación' : 'Navigation menu'}
            className="fixed inset-0 flex flex-col px-8 overflow-y-auto"
            style={{ backgroundColor: '#080d0c', zIndex: 9999 }}
        >
            {/* Ambient glow top-right */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-0 right-0"
                style={{
                    width: 280,
                    height: 280,
                    zIndex: 10000,
                    background: 'radial-gradient(circle at 100% 0%, rgba(20,184,166,0.2) 0%, transparent 65%)',
                }}
            />

            {/* Space below header */}
            <div style={{ height: 100 }} aria-hidden="true" />

            {/* Teal rule */}
            <div
                aria-hidden="true"
                style={{ width: 32, height: 1, backgroundColor: '#14b8a6', marginBottom: 32 }}
            />

            {/* Links */}
            <nav>
                <ul role="list" className="flex flex-col">
                    {links.map(({ href, label, children }, i) => (
                        <li
                            key={label}
                            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                        >
                            {children ? (
                                <>
                                    {/* Acordeón: el botón abre la lista de sucursales */}
                                    <button
                                        type="button"
                                        aria-expanded={expanded === label}
                                        aria-controls={`submenu-${i}`}
                                        onClick={() => setExpanded((v) => (v === label ? null : label))}
                                        className="flex items-center gap-5 py-5 w-full text-left"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="text-[10px] font-black tabular-nums shrink-0"
                                            style={{ color: '#14b8a6', minWidth: 20 }}
                                        >
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                        <span
                                            className="text-[1.85rem] font-black uppercase tracking-tight leading-none"
                                            style={{ color: expanded === label ? '#14b8a6' : '#ffffff' }}
                                        >
                                            {label}
                                        </span>
                                        <svg
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                            className={`ml-auto size-6 transition-transform ${expanded === label ? 'rotate-180' : ''}`}
                                            fill="none"
                                            stroke="#14b8a6"
                                            strokeWidth={2}
                                        >
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </button>
                                    {expanded === label && (
                                        <ul id={`submenu-${i}`} role="list" className="flex flex-col pb-4 pl-10">
                                            {children.map((child) => (
                                                <li key={child.label}>
                                                    <Link
                                                        href={child.href}
                                                        onClick={() => setOpen(false)}
                                                        className="flex min-h-14 flex-col justify-center border-l-2 border-white/10 pl-4 hover:border-[#14b8a6]"
                                                    >
                                                        <span className="text-base font-bold text-white">{child.label}</span>
                                                        <span className="text-xs text-slate-400">{child.detail} · {child.hours}</span>
                                                    </Link>
                                                </li>
                                            ))}
                                            <li>
                                                <Link
                                                    href={href}
                                                    onClick={() => setOpen(false)}
                                                    className="flex min-h-12 items-center pl-[18px] text-xs font-black uppercase tracking-[0.2em] text-[#14b8a6]"
                                                >
                                                    {allLabel} →
                                                </Link>
                                            </li>
                                        </ul>
                                    )}
                                </>
                            ) : (
                            <Link
                                href={href}
                                onClick={() => {
                                    setOpen(false);
                                    // First link is always "Inicio/Home" — scroll to top
                                    if (i === 0) {
                                        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
                                    }
                                }}
                                className="group flex items-center gap-5 py-5 w-full"
                            >
                                <span
                                    aria-hidden="true"
                                    className="text-[10px] font-black tabular-nums shrink-0"
                                    style={{ color: '#14b8a6', minWidth: 20 }}
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <span
                                    className="text-[1.85rem] font-black uppercase tracking-tight leading-none"
                                    style={{ color: '#ffffff' }}
                                >
                                    {label}
                                </span>
                            </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Bottom brand */}
            <p
                aria-hidden="true"
                className="mt-auto pb-10 text-[9px] font-black uppercase tracking-[0.22em]"
                style={{ color: 'rgba(255,255,255,0.18)' }}
            >
                Kim Tattoo — Est. 2014
            </p>
        </div>
    );

    return (
        <>
            {/* Spacer in header flow — keeps LanguageSwitcher from shifting right */}
            <div className="lg:hidden w-11 h-11 shrink-0" aria-hidden="true" />

            {/* Toggle button rendered in portal so it's always above overlay */}
            {mounted && createPortal(toggleButton, document.body)}

            {/* Overlay in portal */}
            {mounted && createPortal(overlay, document.body)}
        </>
    );
}
