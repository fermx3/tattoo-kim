interface InfoNoticeProps {
    title: string;
    description: string;
    className?: string;
}

export default function InfoNotice({ title, description, className = '' }: InfoNoticeProps): React.JSX.Element {
    return (
        <aside
            role="note"
            className={`border-l-2 border-[#14b8a6] bg-[#14b8a6]/5 px-6 py-5 ${className}`}
        >
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#14b8a6] mb-2">
                {title}
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">{description}</p>
        </aside>
    );
}
