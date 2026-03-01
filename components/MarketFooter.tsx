"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight, Facebook, Instagram, Twitter, Heart, Send } from "lucide-react";

const quickLinks = [
  { label: "Shop All", href: "/market/shop" },
  { label: "Our Farmers", href: "/market/farmers" },
  { label: "How It Works", href: "/market/how-it-works" },
  { label: "Community Impact", href: "/market/impact" },
  { label: "About Us", href: "/market/about" },
];

const serviceLinks = [
  { label: "FAQ", href: "/market/faq" },
  { label: "Shipping & Delivery", href: "/market/shipping" },
  { label: "Returns & Refunds", href: "/market/returns" },
  { label: "Contact Support", href: "/market/contact" },
  { label: "Privacy Policy", href: "/market/privacy" },
];

export default function MarketFooter() {
  return (
    <footer>
      {/* Cross-platform banner */}
      <div className="bg-brand-green text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center">
          <p className="text-sm uppercase tracking-widest text-brand-green-light/80 mb-2">
            More than a market
          </p>
          <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3">
            Freshness for Our Neighbors
          </h3>
          <p className="text-white/80 max-w-xl mx-auto mb-5 text-sm md:text-base">
            A percentage of every purchase supports Fresh for Us Communities —
            bringing healthy food to families and seniors in need.
          </p>
          <Link
            href="/communities"
            className="inline-flex items-center gap-2 bg-brand-gold text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-brand-orange transition-colors shadow-md"
          >
            <Heart className="w-4 h-4" />
            Learn About Our Mission
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-brand-green-mid">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white text-center sm:text-left">
            <p className="font-serif text-lg font-bold">Stay Fresh</p>
            <p className="text-white/70 text-sm">
              Seasonal picks, farmer stories & exclusive deals — straight to your inbox.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full sm:w-auto max-w-md"
          >
            <div className="relative flex-1 sm:w-72">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray-mid" />
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-l-full text-sm bg-white text-brand-gray-dark placeholder:text-brand-gray-mid focus:outline-none focus:ring-2 focus:ring-brand-gold"
              />
            </div>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 bg-brand-gold text-white text-sm font-semibold rounded-r-full hover:bg-brand-orange transition-colors"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Subscribe</span>
            </button>
          </form>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="bg-brand-green-light">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* About */}
            <div>
              <Link href="/market" className="inline-block mb-4">
                <span className="font-serif text-lg font-bold text-brand-green">
                  Fresh <span className="text-brand-green-mid">for Us</span>{" "}
                  <span className="text-brand-gold">Market</span>
                </span>
              </Link>
              <p className="text-sm text-brand-gray-mid leading-relaxed mb-4">
                We connect local farms to your table — bringing you the freshest
                produce while supporting sustainable agriculture and our
                communities.
              </p>
              <Link
                href="/market/about"
                className="text-sm font-semibold text-brand-green hover:text-brand-green-mid transition-colors inline-flex items-center gap-1"
              >
                Learn more
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-base font-bold text-brand-green mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-gray-mid hover:text-brand-green transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="font-serif text-base font-bold text-brand-green mb-4">
                Customer Service
              </h4>
              <ul className="space-y-2.5">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-gray-mid hover:text-brand-green transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif text-base font-bold text-brand-green mb-4">
                Contact Us
              </h4>
              <ul className="space-y-3 text-sm text-brand-gray-mid">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-brand-green shrink-0" />
                  <span>123 Farmers Way, San Diego, CA 92101</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-green shrink-0" />
                  <span>(619) 555-0142</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-green shrink-0" />
                  <span>hello@freshforus.com</span>
                </li>
              </ul>
              {/* Social */}
              <div className="flex items-center gap-3 mt-5">
                {[
                  { icon: Facebook, label: "Facebook" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Twitter, label: "Twitter" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="p-2 rounded-full bg-brand-green/10 text-brand-green hover:bg-brand-green hover:text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-brand-divider">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-gray-mid">
            <span>&copy; {new Date().getFullYear()} Fresh for Us Market. All rights reserved.</span>
            <span className="inline-flex items-center gap-1">
              Made with <Heart className="w-3 h-3 fill-brand-orange text-brand-orange" /> for our community
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
