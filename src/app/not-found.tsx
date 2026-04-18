import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center px-6 py-24">
      {/* Decorative gradient orbs */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(circle at 30% 40%, rgba(99,102,241,0.10), transparent 55%),
            radial-gradient(circle at 70% 60%, rgba(14,165,233,0.10), transparent 55%)
          `,
        }}
      />

      <div className="relative z-10 max-w-md text-center">
        <p className="text-8xl font-extrabold tracking-tight text-primary">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 active:translate-y-0"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
