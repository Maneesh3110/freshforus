import Link from "next/link";
import { ArrowRight, DollarSign, Leaf, Users, Eye } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";

const VALUES = [
  {
    icon: DollarSign,
    title: "Affordability",
    description:
      "We cut out the middlemen so you get fresh, high-quality produce at prices below typical retail. Good food shouldn't be a luxury.",
    color: "bg-brand-gold-light",
    iconColor: "text-brand-gold",
  },
  {
    icon: Leaf,
    title: "Freshness",
    description:
      "Harvested the day of delivery, our produce is as fresh as it gets. No warehouses, no wax coatings, no long refrigeration chains.",
    color: "bg-brand-green-light",
    iconColor: "text-brand-green",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Every purchase feeds back into the community through Fresh for Us Communities. Your groceries fund meals, senior care packs, and youth programs.",
    color: "bg-brand-orange-light",
    iconColor: "text-brand-orange",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "Know exactly where your food comes from, who grew it, and how your money makes an impact. We believe in full visibility from farm to table.",
    color: "bg-brand-green-light",
    iconColor: "text-brand-green-mid",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <MarketHeader />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              About Fresh for Us Market
            </h1>
            <p className="mt-4 text-brand-green-light/90 max-w-xl mx-auto">
              More than a market — a movement to make fresh food accessible and to
              strengthen the communities we serve.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green text-center">
              Our Story
            </h2>
            <div className="mt-8 space-y-5 text-brand-gray-mid leading-relaxed">
              <p>
                Fresh for Us Market was born from a simple observation: too many families
                in our community were choosing between paying bills and eating well. We
                knew the incredible farms just miles away were growing some of the best
                produce in the region — but the cost of getting that food to people&apos;s
                tables was inflated by layers of distributors, warehouses, and retail
                markups.
              </p>
              <p>
                So we built a direct connection. By partnering directly with local farms
                and artisans, we eliminate the middlemen and pass the savings on to you.
                Our online market makes it easy to browse, order, and receive farm-fresh
                food at prices you can actually afford.
              </p>
              <p>
                But we didn&apos;t stop there. We wanted every bag of greens, every basket of
                berries, and every loaf of bread to do more than just nourish a family. We
                wanted it to nourish a community.
              </p>
            </div>
          </div>
        </section>

        {/* Community Connection */}
        <section className="bg-brand-gold-light py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green">
              The Fresh for Us Connection
            </h2>
            <p className="mt-6 text-brand-gray-mid leading-relaxed max-w-2xl mx-auto">
              Fresh for Us Market and{" "}
              <Link
                href="/communities"
                className="text-brand-gold font-semibold underline underline-offset-2 hover:text-brand-orange transition-colors"
              >
                Fresh for Us Communities
              </Link>{" "}
              are two halves of one mission. The market is a social enterprise: a
              percentage of every sale is donated directly to our nonprofit arm, which
              funds free meals for families in need, care packages for homebound seniors,
              healthy-eating education for kids, and youth development programs.
            </p>
            <p className="mt-4 text-brand-gray-mid leading-relaxed max-w-2xl mx-auto">
              When you shop with us, you&apos;re not just buying groceries — you&apos;re funding
              a better future for the people around you. That&apos;s the Fresh for Us
              difference.
            </p>
            <div className="mt-8">
              <Link
                href="/market/impact"
                className="inline-flex items-center gap-2 text-brand-green font-semibold hover:text-brand-green-mid transition-colors"
              >
                See our community impact <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green text-center mb-12">
              Our Values
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((value) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="bg-white border border-brand-divider rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <div
                      className={`w-14 h-14 mx-auto rounded-full ${value.color} flex items-center justify-center mb-4`}
                    >
                      <Icon className={`w-6 h-6 ${value.iconColor}`} />
                    </div>
                    <h3 className="font-serif font-bold text-brand-gray-dark text-lg">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm text-brand-gray-mid leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Placeholder */}
        <section className="bg-brand-gray-light py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green mb-4">
              Our Leadership
            </h2>
            <p className="text-brand-gray-mid max-w-lg mx-auto mb-10">
              The passionate people behind Fresh for Us, working every day to bring
              affordable food and community support together.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[
                { emoji: "👩‍💼", name: "Coming Soon", role: "Executive Director" },
                { emoji: "👨‍🌾", name: "Coming Soon", role: "Farm Partnerships Lead" },
                { emoji: "🤝", name: "Coming Soon", role: "Community Programs Manager" },
              ].map((member, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm"
                >
                  <div className="text-5xl mb-3">{member.emoji}</div>
                  <h3 className="font-serif font-bold text-brand-gray-dark">
                    {member.name}
                  </h3>
                  <p className="text-sm text-brand-gray-mid mt-1">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
