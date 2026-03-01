import Link from "next/link";
import { Heart } from "lucide-react";

const quickLinks = [
  { label: "Our Mission", href: "/communities/mission" },
  { label: "Donate", href: "/communities/donate" },
  { label: "Healthy Eating", href: "/communities/healthy-eating" },
  { label: "Youth Programs", href: "/communities/youth-programs" },
  { label: "Fresh Meals", href: "/communities/meals" },
  { label: "Senior Care Packs", href: "/communities/senior-packs" },
];

const connectLinks = [
  { label: "Partners", href: "/communities/partners" },
  { label: "Volunteer", href: "/communities/volunteer" },
  { label: "News & Events", href: "/communities/news" },
  { label: "Contact Us", href: "/communities/contact" },
  { label: "Visit the Market", href: "/market" },
];

export default function CommunityFooter() {
  return (
    <footer className="bg-brand-green text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/communities" className="inline-flex items-center gap-2">
              <span className="text-2xl">💛</span>
              <span className="font-serif text-xl font-bold tracking-tight">
                Fresh <span className="text-brand-green-light">for Us</span>{" "}
                <span className="text-brand-gold-light">Communities</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Nourishing neighborhoods through youth programs, senior care, healthy
              eating education, and community partnerships.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-gold-light">
              Programs
            </h3>
            <ul className="mt-3 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-gold-light">
              Connect
            </h3>
            <ul className="mt-3 space-y-2">
              {connectLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Donate CTA */}
          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-gold-light">
              Support Us
            </h3>
            <p className="mt-3 text-sm text-white/80">
              Every dollar helps us feed, teach, and care for our neighbors.
            </p>
            <Link
              href="/communities/donate"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange transition-colors"
            >
              <Heart className="h-4 w-4" />
              Donate Now
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-white/20 pt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} Fresh for Us Communities. All rights reserved.
          </p>
          <p className="text-xs text-white/60">
            A sister initiative of{" "}
            <Link href="/market" className="underline hover:text-white transition-colors">
              Fresh for Us Market
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
