interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  bg?: "white" | "slate" | "dark";
  className?: string;
}

const bgStyles = {
  white: "bg-white",
  slate: "bg-muted",
  dark: "bg-dark text-white",
} as const;

export default function SectionWrapper({
  children,
  id,
  bg = "white",
  className = "",
}: Readonly<SectionWrapperProps>) {
  return (
    <section id={id} className={`py-20 md:py-28 ${bgStyles[bg]} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
