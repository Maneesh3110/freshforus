"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, DollarSign, Users, UtensilsCrossed, Package, GraduationCap } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const presetAmounts = [25, 50, 100, 250];

const breakdownItems = [
  {
    icon: UtensilsCrossed,
    label: "Fresh Meals Program",
    percent: 35,
    description: "After-school meals for children, Monday through Friday.",
  },
  {
    icon: GraduationCap,
    label: "Youth Culinary Classes",
    percent: 25,
    description: "Cooking education, ingredients, and kitchen supplies.",
  },
  {
    icon: Package,
    label: "Senior Care Packs",
    percent: 25,
    description: "Bi-monthly fresh food packages for seniors in need.",
  },
  {
    icon: Users,
    label: "Community Operations",
    percent: 15,
    description: "Outreach, partnerships, and program coordination.",
  },
];

export default function DonatePage() {
  const [amount, setAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [isMonthly, setIsMonthly] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const goalAmount = 25000;
  const raisedAmount = 8500;
  const progressPercent = Math.round((raisedAmount / goalAmount) * 100);

  const selectedAmount = amount ?? (customAmount ? Number(customAmount) : 0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(
      `Thank you for your ${isMonthly ? "monthly" : "one-time"} donation of $${selectedAmount}!`
    );
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-gold-light border-b border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <span className="text-5xl">💛</span>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-green tracking-tight">
              Support Our Mission
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-xl mx-auto leading-relaxed">
              Your generosity puts fresh meals on tables, teaches young people to
              cook, and delivers care packages to seniors in need.
            </p>
          </div>
        </section>

        {/* Campaign Thermometer */}
        <section className="mx-auto max-w-3xl px-4 py-12">
          <div className="rounded-2xl border border-brand-gold/20 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-brand-green text-center">
              Spring Campaign
            </h2>
            <div className="mt-4 flex items-end justify-between text-sm">
              <span className="font-semibold text-brand-gold">
                ${raisedAmount.toLocaleString()} raised
              </span>
              <span className="text-brand-gray-mid">
                of ${goalAmount.toLocaleString()} goal
              </span>
            </div>
            <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-brand-gold-light">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-gold to-brand-orange transition-all duration-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-2 text-center text-xs text-brand-gray-mid">
              {progressPercent}% of our goal — help us get there!
            </p>
          </div>
        </section>

        {/* Donation Form */}
        <section className="mx-auto max-w-3xl px-4 pb-16">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-brand-gold/20 bg-white p-6 sm:p-8 shadow-sm"
          >
            {/* One-time / Monthly toggle */}
            <div className="flex justify-center">
              <div className="inline-flex rounded-full border border-brand-gold/30 p-1">
                <button
                  type="button"
                  onClick={() => setIsMonthly(false)}
                  className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
                    !isMonthly
                      ? "bg-brand-gold text-white"
                      : "text-brand-gray-mid hover:text-brand-gold"
                  }`}
                >
                  One-Time
                </button>
                <button
                  type="button"
                  onClick={() => setIsMonthly(true)}
                  className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
                    isMonthly
                      ? "bg-brand-gold text-white"
                      : "text-brand-gray-mid hover:text-brand-gold"
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>

            {/* Preset amounts */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {presetAmounts.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => {
                    setAmount(a);
                    setCustomAmount("");
                  }}
                  className={`rounded-xl border-2 py-3 text-center text-lg font-bold transition-colors ${
                    amount === a
                      ? "border-brand-gold bg-brand-gold-light text-brand-gold"
                      : "border-brand-gray-light text-brand-gray-dark hover:border-brand-gold/50"
                  }`}
                >
                  ${a}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <div className="mt-4">
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-gray-mid" />
                <input
                  type="number"
                  min="1"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setAmount(null);
                  }}
                  className="w-full rounded-xl border-2 border-brand-gray-light py-3 pl-10 pr-4 text-lg focus:border-brand-gold focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Donor info */}
            <div className="mt-8 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Message{" "}
                  <span className="font-normal text-brand-gray-mid">(optional)</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                  placeholder="Leave a note of encouragement…"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!selectedAmount || selectedAmount <= 0}
              className="mt-8 w-full rounded-full bg-brand-gold py-3.5 text-lg font-bold text-white shadow-sm hover:bg-brand-orange transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Heart className="h-5 w-5" />
              Donate {selectedAmount > 0 ? `$${selectedAmount}` : ""}
              {isMonthly ? " / month" : ""}
            </button>
          </form>
        </section>

        {/* Where Your Money Goes */}
        <section className="bg-brand-green-light border-y border-brand-divider">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-green text-center">
              Where Your Money Goes
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {breakdownItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-xl bg-white p-5 border border-brand-divider"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-green-light">
                    <item.icon className="h-6 w-6 text-brand-green" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-xl font-bold text-brand-green">
                        {item.percent}%
                      </span>
                      <span className="font-semibold text-brand-gray-dark">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-brand-gray-mid">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Donations */}
        <section className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="font-serif text-2xl font-bold text-brand-green">
            Corporate & Large Donations
          </h2>
          <p className="mt-4 text-brand-gray-dark max-w-xl mx-auto leading-relaxed">
            Interested in a corporate partnership, sponsorship, or large
            donation? We'd love to talk about how your organization can make a
            meaningful impact.
          </p>
          <Link
            href="/communities/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-brand-green px-6 py-2.5 text-sm font-semibold text-brand-green hover:bg-brand-green-light transition-colors"
          >
            Contact Us
          </Link>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
