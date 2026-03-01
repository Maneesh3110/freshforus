"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";

const FAQS = [
  {
    question: "How do I place an order?",
    answer:
      "Simply browse our Shop page, add items to your cart, and proceed to checkout. You can filter by category to find exactly what you're looking for. Once your order is confirmed, we'll prepare it with care and have it ready for pickup or delivery.",
  },
  {
    question: "How fresh is the produce?",
    answer:
      "Extremely fresh! Our partner farms harvest your items the day of delivery. There are no warehouses or long supply chains involved — just a direct path from the farm to your table. Most items are picked within 24 hours of reaching you.",
  },
  {
    question: "What are my delivery and pickup options?",
    answer:
      "We offer convenient pickup locations throughout the area as well as home delivery for select zip codes. During checkout, you'll be able to see all available options for your address along with any associated fees and estimated times.",
  },
  {
    question: "Why are your prices lower than grocery stores?",
    answer:
      "We work directly with local farms and artisans, cutting out the middlemen — distributors, wholesalers, and large retail overhead. This direct relationship lets us pass significant savings on to you while still paying our farmers fairly.",
  },
  {
    question: "How does my purchase support the community?",
    answer:
      "Fresh for Us Market is a social enterprise. A percentage of the profit from every sale goes directly to Fresh for Us Communities, our nonprofit arm. These funds support free meal programs, senior care packages, healthy-eating education, and youth development initiatives.",
  },
  {
    question: "What if I'm not satisfied with my order?",
    answer:
      "Your satisfaction is our priority. If any item doesn't meet your expectations for freshness or quality, contact us within 48 hours of delivery and we'll issue a full refund or replacement for that item — no questions asked.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards (Visa, Mastercard, American Express, Discover), Apple Pay, Google Pay, and EBT/SNAP benefits. We're committed to making fresh food accessible to everyone.",
  },
  {
    question: "Can I modify or cancel my order?",
    answer:
      "You can modify or cancel your order up until the cutoff time (typically 24 hours before your scheduled pickup or delivery). After that, your items have already been harvested and prepared, so changes may not be possible. Contact us as soon as you can and we'll do our best to help.",
  },
  {
    question: "Do you offer weekly subscriptions or recurring orders?",
    answer:
      "Yes! We're rolling out a subscription box program that lets you receive a curated selection of seasonal produce on a weekly or bi-weekly basis. Sign up for our newsletter to be the first to know when it launches.",
  },
  {
    question: "Where do you source your products?",
    answer:
      "All of our produce comes from farms within 100 miles of our community. You can visit our Farmers page to learn about each of our partner farms, their growing practices, and their stories. Transparency is one of our core values.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <>
      <MarketHeader />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-brand-green-light/90 max-w-xl mx-auto">
              Have questions? We&apos;ve got answers. If you don&apos;t see what you&apos;re
              looking for, feel free to contact us.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4">
            <div className="divide-y divide-brand-divider border-t border-b border-brand-divider">
              {FAQS.map((faq, i) => (
                <div key={i}>
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex items-center justify-between py-5 text-left group"
                    aria-expanded={openIndex === i}
                  >
                    <span className="font-serif font-bold text-brand-gray-dark pr-4 group-hover:text-brand-green transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-gray-mid shrink-0 transition-transform duration-200 ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-200 ${
                      openIndex === i ? "max-h-96 pb-5" : "max-h-0"
                    }`}
                  >
                    <p className="text-sm text-brand-gray-mid leading-relaxed pr-10">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
