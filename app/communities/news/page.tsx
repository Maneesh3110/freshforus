"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight, Tag } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const articles = [
  {
    date: "February 24, 2026",
    title: "500 Meals and Counting: A Milestone Worth Celebrating",
    excerpt:
      "This month we hit a major milestone — 500 after-school meals served through our Fresh Meals program. Here's how we got here and where we're headed next.",
    category: "Impact",
  },
  {
    date: "February 10, 2026",
    title: "Youth Chefs Shine at the Spring Showcase",
    excerpt:
      "Students from our Youth Culinary Classes prepared a three-course meal for family and community members at the Spring Showcase event last Saturday.",
    category: "Programs",
  },
  {
    date: "January 28, 2026",
    title: "New Partnership with Valley Health Clinic",
    excerpt:
      "We're proud to announce a new partnership with Valley Health Clinic to provide nutrition counseling alongside our Senior Care Pack distributions.",
    category: "Partnerships",
  },
  {
    date: "January 15, 2026",
    title: "Volunteer Spotlight: Maria Santiago",
    excerpt:
      "Maria has volunteered over 200 hours in the past year alone. Learn about her journey from curious neighbor to indispensable team member.",
    category: "Volunteers",
  },
  {
    date: "December 20, 2025",
    title: "Holiday Care Pack Drive Exceeds Goals",
    excerpt:
      "Thanks to generous donations and 40+ volunteers, we assembled and delivered over 100 holiday care packs to seniors in our community.",
    category: "Events",
  },
];

const events = [
  {
    date: "March 15, 2026",
    title: "Spring Senior Care Pack Distribution",
    location: "Riverside Community Center",
    time: "9:00 AM – 12:00 PM",
  },
  {
    date: "April 5, 2026",
    title: "Community Partner Appreciation Breakfast",
    location: "Valley View Recreation Hall",
    time: "8:30 AM – 10:30 AM",
  },
  {
    date: "April 18, 2026",
    title: "Youth Cooking Showcase: Farm to Table",
    location: "Community Center Kitchen",
    time: "11:00 AM – 1:00 PM",
  },
];

const categories = ["All", "Impact", "Programs", "Partnerships", "Volunteers", "Events"];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    alert("You're subscribed! Look for our next newsletter in your inbox.");
    setNewsletterEmail("");
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-gold-light border-b border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <span className="text-5xl">📰</span>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-green tracking-tight">
              News & Events
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-xl mx-auto leading-relaxed">
              Stories from the field, upcoming events, and updates on the impact
              your support makes possible.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="flex-1">
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      selectedCategory === cat
                        ? "bg-brand-green text-white"
                        : "bg-brand-gray-light text-brand-gray-mid hover:bg-brand-green-light hover:text-brand-green"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Articles */}
              <div className="space-y-6">
                {filteredArticles.map((article) => (
                  <article
                    key={article.title}
                    className="rounded-xl border border-brand-divider bg-white p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 text-sm text-brand-gray-mid">
                      <CalendarDays className="h-4 w-4" />
                      {article.date}
                      <span className="flex items-center gap-1 rounded-full bg-brand-green-light px-3 py-0.5 text-xs font-semibold text-brand-green">
                        <Tag className="h-3 w-3" />
                        {article.category}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-bold text-brand-gray-dark">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-brand-gray-mid leading-relaxed">
                      {article.excerpt}
                    </p>
                    <Link
                      href="#"
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-mid transition-colors"
                    >
                      Read More <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="w-full lg:w-80 shrink-0 space-y-8">
              {/* Upcoming Events */}
              <div className="rounded-xl border border-brand-gold/20 bg-brand-gold-light p-6">
                <h3 className="font-serif text-lg font-bold text-brand-gold">
                  Upcoming Events
                </h3>
                <div className="mt-4 space-y-4">
                  {events.map((event) => (
                    <div
                      key={event.title}
                      className="border-b border-brand-gold/10 pb-4 last:border-0 last:pb-0"
                    >
                      <p className="text-xs font-semibold text-brand-gold">
                        {event.date}
                      </p>
                      <p className="mt-1 font-semibold text-brand-gray-dark text-sm">
                        {event.title}
                      </p>
                      <div className="mt-1 flex items-center gap-1 text-xs text-brand-gray-mid">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </div>
                      <p className="text-xs text-brand-gray-mid">{event.time}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="rounded-xl border border-brand-divider bg-brand-green-light p-6">
                <h3 className="font-serif text-lg font-bold text-brand-green">
                  Stay Connected
                </h3>
                <p className="mt-2 text-sm text-brand-gray-mid">
                  Get monthly updates, stories, and event invitations delivered
                  to your inbox.
                </p>
                <form onSubmit={handleNewsletter} className="mt-4 space-y-3">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-brand-divider px-3 py-2 text-sm focus:border-brand-green focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-brand-green py-2 text-sm font-semibold text-white hover:bg-brand-green-mid transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>

              {/* Categories sidebar */}
              <div className="rounded-xl border border-brand-divider bg-white p-6">
                <h3 className="font-serif text-lg font-bold text-brand-gray-dark">
                  Categories
                </h3>
                <ul className="mt-3 space-y-2">
                  {categories.filter((c) => c !== "All").map((cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-sm transition-colors ${
                          selectedCategory === cat
                            ? "font-semibold text-brand-green"
                            : "text-brand-gray-mid hover:text-brand-green"
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <CommunityFooter />
    </>
  );
}
