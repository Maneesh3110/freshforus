import Link from "next/link";
import { ShoppingCart, ArrowRight } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";

export default function CartPage() {
  return (
    <>
      <MarketHeader />
      <main className="bg-brand-gray-light min-h-screen">
        {/* Header */}
        <section className="bg-brand-green py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Your Cart
            </h1>
          </div>
        </section>

        {/* Empty State */}
        <section className="mx-auto max-w-2xl px-4 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-sm mb-8">
            <ShoppingCart className="w-10 h-10 text-brand-gray-mid" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-brand-gray-dark">
            Your cart is empty
          </h2>
          <p className="mt-3 text-brand-gray-mid max-w-md mx-auto">
            Looks like you haven&apos;t added any items yet. Browse our selection of
            fresh, locally-sourced produce and start filling your cart.
          </p>
          <div className="mt-8">
            <Link
              href="/market/shop"
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-mid text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              Continue Shopping
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
