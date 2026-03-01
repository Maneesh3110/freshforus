import Link from "next/link";
import { Search, ExternalLink, ArrowRight } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const articles = [
  {
    emoji: "🥗",
    title: "Eating Seasonally: A Guide to What's Fresh Right Now",
    description:
      "Discover the fruits and vegetables that are at their peak this season, and learn why seasonal eating is better for your health and your wallet.",
    href: "#",
  },
  {
    emoji: "💰",
    title: "Meal Planning on a Budget",
    description:
      "Practical strategies for feeding your family nutritious meals without breaking the bank — from batch cooking to smart grocery lists.",
    href: "#",
  },
  {
    emoji: "🧒",
    title: "Nutrition for Kids: Building Healthy Habits Early",
    description:
      "Tips for getting children excited about healthy foods, from creative snacks to involving them in the kitchen.",
    href: "#",
  },
  {
    emoji: "👵",
    title: "Nutrition for Seniors: Eating Well as We Age",
    description:
      "How dietary needs change as we get older, and simple adjustments that support energy, bone health, and heart health.",
    href: "#",
  },
  {
    emoji: "🏷️",
    title: "Understanding Food Labels: What to Look For",
    description:
      "A plain-language guide to reading ingredient lists, nutrition facts, and marketing claims so you can shop smarter.",
    href: "#",
  },
  {
    emoji: "🍳",
    title: "Easy, Healthy Recipes for Busy Families",
    description:
      "Ten 30-minute recipes made with simple, wholesome ingredients — perfect for weeknight dinners that everyone will love.",
    href: "#",
  },
];

const resources = [
  { label: "USDA MyPlate", href: "https://www.myplate.gov" },
  { label: "ChooseMyPlate Nutrition Resources", href: "https://www.choosemyplate.gov" },
  { label: "American Heart Association – Healthy Eating", href: "https://www.heart.org" },
  { label: "Academy of Nutrition and Dietetics", href: "https://www.eatright.org" },
];

export default function HealthyEatingPage() {
  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-green-light border-b border-brand-divider">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <span className="text-5xl">🥦</span>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-green tracking-tight">
              Healthy Eating Hub
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-xl mx-auto leading-relaxed">
              Knowledge is the first ingredient in a healthier life. Explore our
              collection of articles, tips, and resources to help you and your
              family make nutritious food choices every day.
            </p>
          </div>
        </section>

        {/* Search Placeholder */}
        <section className="mx-auto max-w-3xl px-4 -mt-6 relative z-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-gray-mid" />
            <input
              type="text"
              placeholder="Search articles, tips, and recipes…"
              className="w-full rounded-full border-2 border-brand-divider bg-white py-3 pl-12 pr-6 shadow-sm focus:border-brand-green focus:outline-none transition-colors"
              readOnly
            />
          </div>
        </section>

        {/* Articles Grid */}
        <section className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green">
            Featured Articles
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.title}
                href={article.href}
                className="group flex flex-col rounded-2xl border border-brand-divider bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-4xl">{article.emoji}</span>
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-gray-dark group-hover:text-brand-green transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-gray-mid flex-1">
                  {article.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green group-hover:text-brand-green-mid transition-colors">
                  Read More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Resources */}
        <section className="bg-brand-gold-light border-y border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
            <h2 className="font-serif text-2xl font-bold text-brand-gold text-center">
              Nutrition Resources & Partners
            </h2>
            <p className="mt-3 text-center text-brand-gray-mid">
              Trusted external resources for deeper learning.
            </p>
            <ul className="mt-8 space-y-3 max-w-lg mx-auto">
              {resources.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 border border-brand-gold/15 text-brand-gray-dark font-medium hover:bg-brand-gold-light transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-brand-gold shrink-0" />
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
