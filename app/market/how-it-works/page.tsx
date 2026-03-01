import Link from "next/link";
import { Search, Leaf, Truck, ArrowRight, ShieldCheck, ShoppingBag } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";

const STEPS = [
  {
    number: "1",
    title: "Browse & Order",
    description:
      "Browse our catalog of fresh, local produce and place your order online. Filter by category, compare prices, and fill your cart with the best of the season.",
    icon: Search,
    color: "bg-brand-green-light",
    iconColor: "text-brand-green",
  },
  {
    number: "2",
    title: "Picked Fresh",
    description:
      "Your items are harvested and prepared by local farmers the day of delivery. No warehouses, no long supply chains — just farm-to-table freshness.",
    icon: Leaf,
    color: "bg-brand-gold-light",
    iconColor: "text-brand-gold",
  },
  {
    number: "3",
    title: "Delivered to You",
    description:
      "Pick up at a convenient location or get it delivered to your door. We make it easy to eat fresh without the hassle.",
    icon: Truck,
    color: "bg-brand-orange-light",
    iconColor: "text-brand-orange",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <MarketHeader />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              How It Works
            </h1>
            <p className="mt-4 text-brand-green-light/90 max-w-xl mx-auto">
              From farm to your table in three simple steps.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="text-center">
                    {/* Number badge */}
                    <div className="relative inline-flex items-center justify-center mb-6">
                      <div className={`w-24 h-24 rounded-full ${step.color} flex items-center justify-center`}>
                        <Icon className={`w-10 h-10 ${step.iconColor}`} />
                      </div>
                      <span className="absolute -top-2 -right-2 w-10 h-10 bg-brand-green text-white font-serif font-bold text-lg rounded-full flex items-center justify-center shadow-md">
                        {step.number}
                      </span>
                    </div>

                    <h2 className="font-serif text-xl font-bold text-brand-gray-dark">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm text-brand-gray-mid leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Freshness Guarantee */}
        <section className="bg-brand-green-light py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-sm mb-6">
              <ShieldCheck className="w-8 h-8 text-brand-green" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green">
              Our Freshness Guarantee
            </h2>
            <p className="mt-4 text-brand-gray-mid max-w-2xl mx-auto leading-relaxed">
              We&apos;re committed to delivering the freshest produce possible. Every item is
              harvested within 24 hours of delivery. If you&apos;re ever unsatisfied with the
              freshness or quality of your order, we&apos;ll make it right — no questions asked.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-gray-dark">
              Ready to Taste the Difference?
            </h2>
            <p className="mt-3 text-brand-gray-mid max-w-lg mx-auto">
              Browse our full catalog of farm-fresh produce and place your first order today.
            </p>
            <div className="mt-8">
              <Link
                href="/market/shop"
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-mid text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Start Shopping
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
