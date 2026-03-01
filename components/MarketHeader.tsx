"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X, ArrowRight, Leaf } from "lucide-react";
import { MARKET_NAV } from "@/lib/constants";

export default function MarketHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-brand-divider shadow-sm">
      {/* Top accent bar */}
      <div className="bg-brand-green-light">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-1.5 text-xs">
          <span className="text-brand-green-mid font-medium hidden sm:inline-flex items-center gap-1">
            <Leaf className="w-3 h-3" />
            Farm-fresh, delivered with care
          </span>
          <Link
            href="/communities"
            className="ml-auto inline-flex items-center gap-1 text-brand-gold font-semibold hover:text-brand-orange transition-colors"
          >
            Visit Communities
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link href="/market" className="flex items-center gap-2 shrink-0">
          <span className="text-brand-green text-2xl leading-none">🌿</span>
          <span className="font-serif text-xl md:text-2xl font-bold text-brand-green tracking-tight">
            Fresh <span className="text-brand-green-mid">for Us</span>{" "}
            <span className="text-brand-gold">Market</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1 mx-6">
          {MARKET_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-brand-gray-dark rounded-md hover:bg-brand-green-light hover:text-brand-green transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/market/cart"
            className="relative p-2 rounded-full text-brand-green hover:bg-brand-green-light transition-colors"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md text-brand-gray-dark hover:bg-brand-green-light transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-brand-divider bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
            {MARKET_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-brand-gray-dark rounded-md hover:bg-brand-green-light hover:text-brand-green transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 pt-2 border-t border-brand-divider">
              <Link
                href="/communities"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-brand-gold hover:text-brand-orange transition-colors"
              >
                Visit Communities
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
