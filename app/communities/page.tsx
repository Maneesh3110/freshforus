import Link from "next/link";
import { Heart, ArrowRight, ShoppingBag } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const programs = [
  {
    emoji: "👨‍🍳",
    title: "Youth Culinary Classes",
    description:
      "Teaching young people real cooking skills using fresh, wholesome ingredients — building confidence one recipe at a time.",
    href: "/communities/youth-programs",
    accent: "bg-brand-orange-light border-brand-orange/20",
  },
  {
    emoji: "🍽️",
    title: "Fresh Meals Program",
    description:
      "After-school meals made from scratch, Monday through Friday, so no child goes home hungry.",
    href: "/communities/meals",
    accent: "bg-brand-green-light border-brand-divider",
  },
  {
    emoji: "👵",
    title: "Senior Fresh Care Packs",
    description:
      "Bi-monthly care packages filled with fresh produce, proteins, and pantry staples for seniors in need.",
    href: "/communities/senior-packs",
    accent: "bg-brand-gold-light border-brand-gold/20",
  },
  {
    emoji: "🤝",
    title: "Community Partners",
    description:
      "Local nonprofits, churches, schools, and businesses joining forces to strengthen our food network.",
    href: "/communities/partners",
    accent: "bg-brand-green-light border-brand-divider",
  },
];

const stats = [
  { value: "500+", label: "Meals Served" },
  { value: "200+", label: "Youth Enrolled" },
  { value: "50+", label: "Senior Packs" },
  { value: "10+", label: "Partners" },
];

export default function CommunitiesHome() {
  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-brand-gold-light">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(176,125,42,0.08),transparent_60%)]" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28 text-center">
            <span className="text-5xl sm:text-6xl leading-relaxed tracking-widest">
              🤝👨‍🍳👵🏫💛
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-green tracking-tight">
              Freshness for Our Neighbors
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-lg sm:text-xl text-brand-gray-dark leading-relaxed">
              Fresh for Us Communities is a nonprofit dedicated to nourishing
              neighborhoods through youth cooking programs, fresh meal services,
              senior care packs, and community partnerships.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/communities/donate"
                className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-orange transition-colors"
              >
                <Heart className="h-5 w-5" />
                Get Involved
              </Link>
              <Link
                href="/communities/volunteer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-green bg-white px-8 py-3 text-base font-semibold text-brand-green hover:bg-brand-green-light transition-colors"
              >
                Volunteer
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Impact Counter */}
        <section className="bg-brand-green">
          <div className="mx-auto max-w-5xl px-4 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl sm:text-4xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Program Highlights */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green">
              Our Programs
            </h2>
            <p className="mt-3 text-brand-gray-mid max-w-xl mx-auto">
              Four pillars of service that bring fresh food, education, and
              support to the people who need it most.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className={`group flex flex-col rounded-2xl border p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${p.accent}`}
              >
                <span className="text-4xl">{p.emoji}</span>
                <h3 className="mt-4 font-serif text-xl font-bold text-brand-gray-dark group-hover:text-brand-green transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-gray-mid flex-1">
                  {p.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-gold group-hover:text-brand-orange transition-colors">
                  Learn More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Donation CTA */}
        <section className="bg-brand-gold-light border-y border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center">
            <span className="text-4xl">💛</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-brand-gold">
              Every Dollar Feeds the Mission
            </h2>
            <p className="mt-4 text-brand-gray-dark max-w-xl mx-auto leading-relaxed">
              Your generous contributions fund meals for children, care packages
              for seniors, culinary education for youth, and strengthen our
              partnerships across the community.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/communities/donate"
                className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-orange transition-colors"
              >
                <Heart className="h-5 w-5" />
                Donate Now
              </Link>
              <Link
                href="/market"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-green bg-white px-8 py-3 text-base font-semibold text-brand-green hover:bg-brand-green-light transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                Support Us by Shopping at Fresh for Us Market
              </Link>
            </div>
          </div>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
