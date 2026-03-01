"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Filter } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";
import { SAMPLE_PRODUCTS } from "@/lib/constants";

const CATEGORIES = ["All", "Vegetables", "Fruits", "Herbs", "Artisan"] as const;

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? SAMPLE_PRODUCTS
      : SAMPLE_PRODUCTS.filter(
          (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <>
      <MarketHeader />
      <main className="bg-brand-gray-light min-h-screen">
        {/* Header */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Shop Fresh Produce
            </h1>
            <p className="mt-3 text-brand-green-light/90 max-w-xl mx-auto">
              Browse our catalog of locally-sourced fruits, vegetables, herbs, and artisan goods — all at prices below typical retail.
            </p>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="bg-white border-b border-brand-divider sticky top-[var(--header-h,73px)] z-30">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3 overflow-x-auto">
            <Filter className="w-4 h-4 text-brand-gray-mid shrink-0" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? "bg-brand-green text-white"
                    : "bg-brand-gray-light text-brand-gray-dark hover:bg-brand-green-light hover:text-brand-green"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
          {filtered.length === 0 ? (
            <p className="text-center text-brand-gray-mid py-20">
              No products found in this category.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => {
                const savings = Math.round(
                  ((product.marketPrice - product.price) / product.marketPrice) * 100
                );
                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-2xl border border-brand-divider overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                  >
                    {/* Image */}
                    <div className="bg-brand-green-light flex items-center justify-center h-44 text-7xl group-hover:scale-110 transition-transform duration-300 relative">
                      {product.image}
                      <span className="absolute top-3 right-3 text-xs font-semibold bg-brand-orange text-white px-2.5 py-1 rounded-full">
                        Save {savings}%
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-serif font-bold text-brand-gray-dark text-lg leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-brand-gray-mid mt-1">{product.farm}</p>
                      <p className="text-sm text-brand-gray-mid mt-2 leading-relaxed flex-1">
                        {product.description}
                      </p>

                      <div className="mt-4 flex items-end justify-between">
                        <div>
                          <span className="text-2xl font-bold text-brand-green">
                            ${product.price.toFixed(2)}
                          </span>
                          <span className="ml-2 text-sm text-brand-gray-mid line-through">
                            ${product.marketPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <button className="mt-4 w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-mid text-white font-semibold py-3 rounded-xl transition-colors">
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
