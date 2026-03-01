import Link from "next/link";
import { Heart, Utensils, Package, GraduationCap, ArrowRight, Target } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";

const STATS = [
  {
    icon: Heart,
    value: "$12,450",
    label: "Total Donated",
    color: "bg-brand-green-light",
    iconColor: "text-brand-green",
  },
  {
    icon: Utensils,
    value: "2,800+",
    label: "Meals Funded",
    color: "bg-brand-gold-light",
    iconColor: "text-brand-gold",
  },
  {
    icon: Package,
    value: "340",
    label: "Senior Care Packs",
    color: "bg-brand-orange-light",
    iconColor: "text-brand-orange",
  },
  {
    icon: GraduationCap,
    value: "6",
    label: "Youth Programs Supported",
    color: "bg-brand-green-light",
    iconColor: "text-brand-green-mid",
  },
] as const;

export default function ImpactPage() {
  return (
    <>
      <MarketHeader />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Our Community Impact
            </h1>
            <p className="mt-4 text-brand-green-light/90 max-w-xl mx-auto">
              Every purchase at Fresh for Us Market directly funds programs that
              strengthen our community.
            </p>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="text-center bg-white border border-brand-divider rounded-2xl p-6 hover:shadow-md transition-shadow"
                  >
                    <div
                      className={`w-16 h-16 mx-auto rounded-full ${stat.color} flex items-center justify-center mb-4`}
                    >
                      <Icon className={`w-7 h-7 ${stat.iconColor}`} />
                    </div>
                    <p className="font-serif text-3xl sm:text-4xl font-bold text-brand-green">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-brand-gray-mid font-medium">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-brand-green-light py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green">
              How Every Purchase Contributes
            </h2>
            <div className="mt-8 space-y-5 text-brand-gray-mid leading-relaxed text-left">
              <p>
                Fresh for Us Market operates as a social enterprise. A percentage of the
                profit from every order is donated directly to{" "}
                <Link
                  href="/communities"
                  className="text-brand-gold font-semibold underline underline-offset-2 hover:text-brand-orange transition-colors"
                >
                  Fresh for Us Communities
                </Link>
                , our nonprofit partner dedicated to fighting food insecurity and
                empowering underserved neighborhoods.
              </p>
              <p>
                These funds are distributed across four core programs: free meal delivery
                for low-income families, care packages for homebound seniors, healthy-eating
                education workshops, and youth mentorship and development initiatives.
              </p>
              <p>
                We publish transparent reports every quarter so you can see exactly where
                your money goes. When you shop with us, you&apos;re not just feeding your
                family — you&apos;re feeding a movement.
              </p>
            </div>
          </div>
        </section>

        {/* Progress / Goals */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-gold-light rounded-full mb-4">
                <Target className="w-7 h-7 text-brand-gold" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green">
                Our 2026 Goals
              </h2>
              <p className="mt-3 text-brand-gray-mid max-w-lg mx-auto">
                We&apos;re on a mission to deepen our impact. Here&apos;s where we&apos;re headed.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { label: "Annual Donations", current: 12450, goal: 25000, prefix: "$" },
                { label: "Meals Funded", current: 2800, goal: 5000, prefix: "" },
                { label: "Senior Care Packs", current: 340, goal: 750, prefix: "" },
              ].map((item) => {
                const pct = Math.min(
                  Math.round((item.current / item.goal) * 100),
                  100
                );
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-brand-gray-dark text-sm">
                        {item.label}
                      </span>
                      <span className="text-sm text-brand-gray-mid">
                        {item.prefix}
                        {item.current.toLocaleString()} / {item.prefix}
                        {item.goal.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-4 bg-brand-gray-light rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-brand-green to-brand-green-mid rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-right text-xs text-brand-gray-mid mt-1">{pct}%</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Learn More About Our Programs
            </h2>
            <p className="mt-3 text-brand-green-light/90 max-w-lg mx-auto">
              Visit Fresh for Us Communities to see all the ways we&apos;re making a
              difference — and how you can help.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/communities"
                className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-orange text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Visit Communities
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/market/shop"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full transition-colors"
              >
                Shop &amp; Support
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
