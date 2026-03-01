"use client";

import { useState } from "react";
import { CalendarDays, MapPin } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const packContents = [
  { emoji: "🧃", item: "2 Fruit Juices", note: "100% juice, no added sugar" },
  { emoji: "🫘", item: "Beans", note: "Dried or canned, a protein-rich staple" },
  { emoji: "🍗", item: "1–2 Proteins", note: "Canned tuna, chicken, or equivalent" },
  { emoji: "🥬", item: "Fresh / Canned Vegetables", note: "Seasonal fresh produce + shelf-stable options" },
  { emoji: "🥜", item: "Healthy Snack", note: "Trail mix, granola bars, or similar" },
];

const distributions = [
  { date: "March 15, 2026", location: "Riverside Community Center", time: "9:00 AM – 12:00 PM" },
  { date: "May 17, 2026", location: "MLK Senior Center", time: "9:00 AM – 12:00 PM" },
  { date: "July 19, 2026", location: "Valley View Recreation Hall", time: "10:00 AM – 1:00 PM" },
  { date: "September 20, 2026", location: "Riverside Community Center", time: "9:00 AM – 12:00 PM" },
];

const incomeRanges = [
  "Under $15,000",
  "$15,000 – $25,000",
  "$25,000 – $35,000",
  "$35,000 – $50,000",
  "Over $50,000",
  "Prefer not to say",
];

const distributionLocations = [
  "Riverside Community Center",
  "MLK Senior Center",
  "Valley View Recreation Hall",
];

export default function SeniorPacksPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    address: "",
    phone: "",
    income: "",
    location: "",
    dietary: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Application submitted! We'll review and reach out within 5 business days.");
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-gold-light border-b border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <span className="text-5xl">👵🧡</span>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-gold tracking-tight">
              Senior Fresh Care Packs
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-2xl mx-auto leading-relaxed">
              Bi-monthly care packages filled with fresh produce, proteins, and
              pantry staples — delivered with dignity to seniors who need a
              helping hand.
            </p>
          </div>
        </section>

        {/* Program Description */}
        <section className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green">
            About the Program
          </h2>
          <div className="mt-6 space-y-4 text-brand-gray-dark leading-relaxed">
            <p>
              Our Senior Fresh Care Packs are assembled every two months and
              distributed free of charge to qualifying seniors in our community.
              Each pack is thoughtfully curated to provide a balanced mix of
              nutrition, convenience, and comfort.
            </p>
            <p>
              We partner with local farms through{" "}
              <a
                href="/market"
                className="text-brand-green font-semibold underline decoration-brand-green/30 hover:decoration-brand-green transition-colors"
              >
                Fresh for Us Market
              </a>{" "}
              to include seasonal fresh produce alongside shelf-stable staples,
              ensuring every pack is both nutritious and practical.
            </p>
          </div>
        </section>

        {/* Pack Contents */}
        <section className="bg-brand-gold-light/50 border-y border-brand-gold/10">
          <div className="mx-auto max-w-4xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-gold text-center">
              What's in Each Pack
            </h2>
            <div className="mt-10 space-y-4 max-w-lg mx-auto">
              {packContents.map((item) => (
                <div
                  key={item.item}
                  className="flex items-center gap-4 rounded-xl bg-white border border-brand-gold/15 p-4"
                >
                  <span className="text-3xl shrink-0">{item.emoji}</span>
                  <div>
                    <p className="font-semibold text-brand-gray-dark">
                      {item.item}
                    </p>
                    <p className="text-sm text-brand-gray-mid">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Eligibility */}
        <section className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green">
            Eligibility
          </h2>
          <ul className="mt-6 space-y-3 text-brand-gray-dark">
            {[
              "Age 60 or older",
              "Reside within our service area",
              "Demonstrate financial need (self-reported income screening)",
              "Not currently receiving duplicate food-assistance benefits for the same items",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-brand-gold shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Distribution Schedule */}
        <section className="bg-brand-green-light border-y border-brand-divider">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-green text-center">
              Distribution Schedule
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {distributions.map((d) => (
                <div
                  key={d.date}
                  className="rounded-xl bg-white border border-brand-divider p-5"
                >
                  <div className="flex items-center gap-2 text-brand-gold font-semibold">
                    <CalendarDays className="h-4 w-4" />
                    {d.date}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-brand-gray-mid">
                    <MapPin className="h-4 w-4 text-brand-green" />
                    {d.location}
                  </div>
                  <p className="mt-1 text-sm text-brand-gray-mid">{d.time}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="mx-auto max-w-2xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-gold text-center">
            Apply for Care Packs
          </h2>
          <p className="mt-3 text-center text-brand-gray-mid">
            Complete the form below. We'll review your application and get back
            to you promptly.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  min="60"
                  required
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Address
              </label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
                placeholder="Street address, City, State, ZIP"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Income Range
                </label>
                <select
                  name="income"
                  required
                  value={formData.income}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors bg-white"
                >
                  <option value="">Select…</option>
                  {incomeRanges.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Preferred Location
                </label>
                <select
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors bg-white"
                >
                  <option value="">Select…</option>
                  {distributionLocations.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Dietary Restrictions
              </label>
              <textarea
                name="dietary"
                rows={3}
                value={formData.dietary}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                placeholder="Please note any allergies or dietary needs…"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand-gold py-3.5 text-lg font-bold text-white shadow-sm hover:bg-brand-orange transition-colors"
            >
              Apply Now
            </button>
          </form>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
