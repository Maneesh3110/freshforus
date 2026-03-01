import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="font-serif text-6xl font-bold tracking-tight text-brand-green sm:text-7xl md:text-8xl">
          FRESH FOR US
        </h1>

        <div className="mt-6 h-px w-32 bg-brand-gold sm:w-48" />

        <p className="mt-6 max-w-xl font-serif text-xl text-brand-gray-dark sm:text-2xl">
          Fresh Food for Your Table. Freshness for Your Neighborhood.
        </p>

        <p className="mt-4 max-w-lg text-base text-brand-gray-mid sm:text-lg">
          Two platforms. One mission. Every purchase supports our community.
        </p>
      </section>

      {/* Pathway Cards */}
      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Market Card */}
          <Link
            href="/market"
            className="group relative flex flex-col items-center rounded-2xl border border-brand-divider bg-brand-green-light p-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-4xl leading-relaxed tracking-widest">
              🥬🍓🍅🥕🍎
            </span>

            <h2 className="mt-6 font-serif text-2xl font-bold text-brand-green sm:text-3xl">
              Fresh for Us Market
            </h2>

            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-brand-green-mid">
              For-Profit · E-Commerce Platform
            </p>

            <p className="mt-4 max-w-sm text-base leading-relaxed text-brand-gray-dark">
              Fresh produce from local farmers and artisans, at prices that beat
              the market. Quality food accessible to everyone.
            </p>

            <p className="mt-4 font-serif text-sm italic text-brand-green-mid">
              Fresh for Your Table
            </p>

            <span className="mt-8 inline-flex items-center rounded-full bg-brand-green px-8 py-3 text-base font-semibold text-white transition-colors duration-200 group-hover:bg-brand-green-mid">
              Shop Now →
            </span>
          </Link>

          {/* Communities Card */}
          <Link
            href="/communities"
            className="group relative flex flex-col items-center rounded-2xl border border-brand-gold/20 bg-brand-gold-light p-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-4xl leading-relaxed tracking-widest">
              🤝👨‍🍳👵🏫💛
            </span>

            <h2 className="mt-6 font-serif text-2xl font-bold text-brand-gold sm:text-3xl">
              Fresh for Us Communities
            </h2>

            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-brand-gold">
              Nonprofit · Community Platform
            </p>

            <p className="mt-4 max-w-sm text-base leading-relaxed text-brand-gray-dark">
              Freshness for our neighbors. Youth programs, senior care packs,
              healthy eating hubs, and community outreach.
            </p>

            <p className="mt-4 font-serif text-sm italic text-brand-gold">
              Freshness for Our Neighbors
            </p>

            <span className="mt-8 inline-flex items-center rounded-full bg-brand-gold px-8 py-3 text-base font-semibold text-white transition-colors duration-200 group-hover:bg-brand-orange">
              Get Involved →
            </span>
          </Link>
        </div>
      </section>

      {/* Impact Stats & Footer */}
      <section className="border-t border-brand-divider bg-brand-gray-light px-6 py-10 text-center">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-brand-green sm:text-base">
          <span>500+ Meals Served</span>
          <span className="hidden text-brand-divider sm:inline" aria-hidden="true">·</span>
          <span>12 Local Farmers</span>
          <span className="hidden text-brand-divider sm:inline" aria-hidden="true">·</span>
          <span>50+ Senior Care Packs</span>
          <span className="hidden text-brand-divider sm:inline" aria-hidden="true">·</span>
          <span>100+ Youth Enrolled</span>
        </div>

        <p className="mt-6 text-xs text-brand-gray-mid">
          Prepared: March 2026 · Version 1.0 · Fresh for Us
        </p>
      </section>
    </div>
  );
}
