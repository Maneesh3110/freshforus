import Link from "next/link";
import { ArrowRight, Heart, TrendingUp, ShoppingBag, Users } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";
import { SAMPLE_PRODUCTS, SAMPLE_FARMERS } from "@/lib/constants";

const HERO_PRODUCE = ["🍓", "🥬", "🍅", "🥕", "🍎", "🌽", "🫐", "🍞"];

export default function MarketHome() {
  const featuredProducts = SAMPLE_PRODUCTS.slice(0, 4);
  const featuredFarmers = SAMPLE_FARMERS.slice(0, 3);

  return (
    <>
      <MarketHeader />
      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-green via-brand-green-mid to-brand-green">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 text-8xl">🌿</div>
            <div className="absolute bottom-10 right-10 text-8xl">🍃</div>
            <div className="absolute top-1/2 left-1/3 text-6xl">🌱</div>
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28 lg:py-36 text-center">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Fresh for Your Table
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-brand-green-light/90 max-w-2xl mx-auto leading-relaxed">
              Affordable, locally-grown produce picked fresh from farms you can trust.
              Every purchase supports our community.
            </p>

            <div className="mt-10 flex justify-center gap-3 sm:gap-5 text-4xl sm:text-5xl lg:text-6xl" aria-hidden="true">
              {HERO_PRODUCE.map((emoji, i) => (
                <span
                  key={i}
                  className="inline-block animate-bounce"
                  style={{ animationDelay: `${i * 0.12}s`, animationDuration: "2s" }}
                >
                  {emoji}
                </span>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/market/shop"
                className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-orange text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Featured Products ── */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green">
                Featured This Week
              </h2>
              <p className="mt-3 text-brand-gray-mid max-w-xl mx-auto">
                Hand-selected picks from our local farms — fresh, affordable, and ready for your table.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => {
                const savings = Math.round(
                  ((product.marketPrice - product.price) / product.marketPrice) * 100
                );
                return (
                  <div
                    key={product.id}
                    className="group bg-white border border-brand-divider rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="bg-brand-green-light flex items-center justify-center h-40 text-7xl group-hover:scale-110 transition-transform duration-300">
                      {product.image}
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif font-bold text-brand-gray-dark text-lg">
                        {product.name}
                      </h3>
                      <p className="text-xs text-brand-gray-mid mt-1">{product.farm}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-xl font-bold text-brand-green">
                          ${product.price.toFixed(2)}
                        </span>
                        <span className="text-sm text-brand-gray-mid line-through">
                          ${product.marketPrice.toFixed(2)}
                        </span>
                        <span className="ml-auto text-xs font-semibold bg-brand-orange-light text-brand-orange px-2 py-0.5 rounded-full">
                          Save {savings}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/market/shop"
                className="inline-flex items-center gap-2 text-brand-green font-semibold hover:text-brand-green-mid transition-colors"
              >
                View all products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Featured Farmers ── */}
        <section className="bg-brand-gold-light py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green">
                Meet the People Behind Your Food
              </h2>
              <p className="mt-3 text-brand-gray-mid max-w-xl mx-auto">
                Real farmers, real stories. Every purchase directly supports local agriculture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredFarmers.map((farmer) => (
                <div
                  key={farmer.id}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-5xl mb-4">{farmer.image}</div>
                  <h3 className="font-serif font-bold text-lg text-brand-gray-dark">
                    {farmer.name}
                  </h3>
                  <p className="text-sm text-brand-green-mid font-medium">{farmer.farm}</p>
                  <p className="text-xs text-brand-gray-mid mt-1">{farmer.location}</p>
                  <p className="mt-4 text-sm text-brand-gray-mid leading-relaxed line-clamp-4">
                    {farmer.story}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/market/farmers"
                className="inline-flex items-center gap-2 text-brand-green font-semibold hover:text-brand-green-mid transition-colors"
              >
                Meet all our farmers <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── How Our Market Funds the Community ── */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green">
                How Our Market Funds the Community
              </h2>
              <p className="mt-3 text-brand-gray-mid max-w-2xl mx-auto leading-relaxed">
                Fresh for Us Market isn&apos;t just a grocery store — it&apos;s a mission. A portion of every
                purchase goes directly to{" "}
                <Link href="/communities" className="text-brand-gold font-semibold underline underline-offset-2 hover:text-brand-orange transition-colors">
                  Fresh for Us Communities
                </Link>
                , our nonprofit arm that funds meals, senior care packs, and youth programs
                for families in need.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-brand-green-light rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-brand-green" />
                </div>
                <h3 className="font-serif font-bold text-brand-gray-dark">You Shop</h3>
                <p className="mt-2 text-sm text-brand-gray-mid">
                  Browse and order fresh, affordable produce from local farms.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-brand-gold-light rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-7 h-7 text-brand-gold" />
                </div>
                <h3 className="font-serif font-bold text-brand-gray-dark">We Share</h3>
                <p className="mt-2 text-sm text-brand-gray-mid">
                  A percentage of profits goes directly to community programs.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-brand-orange-light rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="font-serif font-bold text-brand-gray-dark">Communities Thrive</h3>
                <p className="mt-2 text-sm text-brand-gray-mid">
                  Meals, senior packs, and youth programs funded by your groceries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Community Impact Ticker ── */}
        <section className="bg-brand-green py-10">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur rounded-full px-8 py-4">
              <Heart className="w-6 h-6 text-brand-gold-light" />
              <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                $12,450
              </span>
              <span className="text-brand-green-light text-sm sm:text-base">
                donated to Fresh for Us Communities to date
              </span>
            </div>
            <div className="mt-6">
              <Link
                href="/market/impact"
                className="inline-flex items-center gap-2 text-brand-gold-light font-semibold hover:text-white transition-colors text-sm"
              >
                See our full impact <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
