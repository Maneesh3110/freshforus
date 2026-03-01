"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, X, ArrowRight } from "lucide-react";
import { COMMUNITY_NAV } from "@/lib/constants";

export default function CommunityHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-brand-gold/30 shadow-sm">
      {/* Top accent bar */}
      <div className="bg-brand-gold-light">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-1.5 text-xs">
          <span className="text-brand-gold font-medium hidden sm:inline-flex items-center gap-1">
            <Heart className="w-3 h-3 fill-brand-gold" />
            Nourishing neighborhoods, one meal at a time
          </span>
          <Link
            href="/market"
            className="ml-auto inline-flex items-center gap-1 text-brand-green font-semibold hover:text-brand-green-mid transition-colors"
          >
            Visit Market
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link href="/communities" className="flex items-center gap-2 shrink-0">
          <span className="text-brand-gold text-2xl leading-none">💛</span>
          <span className="font-serif text-xl md:text-2xl font-bold text-brand-green tracking-tight">
            Fresh <span className="text-brand-green-mid">for Us</span>{" "}
            <span className="text-brand-gold">Communities</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1 mx-6">
          {COMMUNITY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-brand-gray-dark rounded-md hover:bg-brand-gold-light hover:text-brand-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/communities/donate"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 bg-brand-gold text-white text-sm font-semibold rounded-full hover:bg-brand-orange transition-colors shadow-sm"
          >
            <Heart className="w-4 h-4" />
            Donate
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md text-brand-gray-dark hover:bg-brand-gold-light transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-brand-gold/20 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
            {COMMUNITY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-brand-gray-dark rounded-md hover:bg-brand-gold-light hover:text-brand-gold transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 pt-2 border-t border-brand-gold/20">
              <Link
                href="/communities/donate"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-brand-gold"
              >
                <Heart className="w-4 h-4" />
                Donate Now
              </Link>
              <Link
                href="/market"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-brand-green hover:text-brand-green-mid transition-colors"
              >
                Visit Market
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
