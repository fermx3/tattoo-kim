import type { ReactNode } from 'react';

interface SectionHeadingProps {
    label: string;
    title: string;
    /** Contenido a la derecha del título (un enlace o una nota corta). */
    aside?: ReactNode;
    className?: string;
}

/** Etiqueta turquesa + título grande, con un elemento opcional a la derecha. */
export default function SectionHeading({ label, title, aside, className = 'mb-9' }: SectionHeadingProps): React.JSX.Element {
    return (
        <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
            <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[0.3em] text-[#14b8a6]">{label}</p>
                <h2 className="text-3xl font-black uppercase leading-none tracking-tighter text-white md:text-[44px]">
                    {title}
                </h2>
            </div>
            {aside}
        </div>
    );
}
