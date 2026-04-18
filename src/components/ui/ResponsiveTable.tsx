interface ResponsiveTableProps {
  children: React.ReactNode;
  className?: string;
}

export default function ResponsiveTable({
  children,
  className = "",
}: Readonly<ResponsiveTableProps>) {
  return (
    <div
      className={`overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 table-scroll ${className}`}
    >
      <div className="min-w-[600px]">{children}</div>
    </div>
  );
}
