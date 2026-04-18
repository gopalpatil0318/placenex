interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  variant?: "pill" | "minimal";
}

export default function SectionLabel({
  children,
  className = "",
  variant = "minimal",
}: Readonly<SectionLabelProps>) {
  if (variant === "pill") {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 ${className}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
        {children}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
      {children}
    </span>
  );
}
