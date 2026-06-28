import Link from "next/link";

export default function Hero() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-stone-700 md:text-6xl">
          Radio Tidaholm
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 md:text-xl">
          Community radio for Tidaholm — music, voices, and everything in between.
        </p>
        <div className="mt-10">
          <Link
            href="/listen"
            className="inline-block rounded-full bg-amber-600 px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-amber-700"
          >
            Listen Live
          </Link>
        </div>
      </div>
    </section>
  );
}
