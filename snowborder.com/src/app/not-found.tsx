import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0A0A0A] px-4 py-32 text-center text-white">
      <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#F2551D]">
        [ ERROR 404 · OFF ROUTE ]
      </p>
      <h1 className="font-heading mt-4 text-6xl font-black tracking-tight text-white sm:text-8xl">
        404
      </h1>
      <p className="mt-4 max-w-md text-base text-white/75">
        This trail doesn&apos;t exist. Head back to base camp to explore
        Gulmarg ski courses, packages, and rentals.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="btn-lift inline-flex items-center gap-2 rounded-full bg-[#F2551D] px-7 py-3.5 text-sm font-bold text-[#0A0A0A] hover:bg-[#D9461A]"
        >
          <span>Back to Home</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/packages"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white hover:border-[#F2551D] hover:text-[#F2551D]"
        >
          <span>View Packages</span>
        </Link>
      </div>
    </section>
  );
}
