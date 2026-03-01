import { MapPin, Sprout } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";
import { SAMPLE_FARMERS } from "@/lib/constants";

export default function FarmersPage() {
  return (
    <>
      <MarketHeader />
      <main className="bg-brand-gray-light min-h-screen">
        {/* Hero */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Meet Our Farmers &amp; Artisans
            </h1>
            <p className="mt-4 text-brand-green-light/90 max-w-2xl mx-auto leading-relaxed">
              Behind every item in our market is a real person with a passion for growing
              great food. We partner with local farms and artisans who share our values of
              quality, sustainability, and community.
            </p>
          </div>
        </section>

        {/* Farmer Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SAMPLE_FARMERS.map((farmer) => (
              <article
                key={farmer.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Emoji Header */}
                <div className="bg-brand-gold-light flex items-center justify-center h-36 text-7xl">
                  {farmer.image}
                </div>

                <div className="p-6">
                  <h2 className="font-serif text-xl font-bold text-brand-gray-dark">
                    {farmer.name}
                  </h2>
                  <p className="text-sm font-semibold text-brand-green-mid mt-1">
                    {farmer.farm}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-brand-gray-mid">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                      {farmer.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Sprout className="w-3.5 h-3.5 text-brand-green-mid" />
                      {farmer.specialty}
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-brand-divider">
                    <p className="text-sm text-brand-gray-mid leading-relaxed">
                      {farmer.story}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
