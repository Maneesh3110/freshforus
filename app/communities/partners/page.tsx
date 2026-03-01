"use client";

import { useState } from "react";
import { Handshake, ArrowRight } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const benefits = [
  "Co-branded visibility at community events and on our website",
  "Impact reports showing the reach of your contribution",
  "Networking with other civic-minded organizations",
  "Volunteer coordination for team-based giving days",
  "Tax-deductible donation receipts for qualifying contributions",
];

const partnerMockups = [
  { emoji: "⛪", name: "Grace Community Church" },
  { emoji: "🏫", name: "Lincoln Elementary School" },
  { emoji: "🏢", name: "Downtown Business Alliance" },
  { emoji: "🏥", name: "Valley Health Clinic" },
  { emoji: "🌱", name: "Green Valley Organics" },
  { emoji: "🎭", name: "Civic Arts Center" },
  { emoji: "🏛️", name: "Rotary Club of Riverside" },
  { emoji: "📚", name: "Public Library Foundation" },
];

const orgTypes = [
  "Nonprofit",
  "Church",
  "School",
  "Business",
  "Civic Group",
  "Other",
];

const interestAreas = [
  "Donation",
  "Volunteer",
  "Co-promotion",
  "In-kind support",
];

export default function PartnersPage() {
  const [formData, setFormData] = useState({
    orgName: "",
    orgType: "",
    contactPerson: "",
    phone: "",
    email: "",
    website: "",
    message: "",
  });
  const [interests, setInterests] = useState<string[]>([]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function toggleInterest(area: string) {
    setInterests((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Thank you! Your partnership registration has been submitted.");
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-green-light border-b border-brand-divider">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <Handshake className="mx-auto h-12 w-12 text-brand-green-mid" />
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-green-mid tracking-tight">
              Community Outreach Partners
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-2xl mx-auto leading-relaxed">
              Together, we can do more. Partner with Fresh for Us Communities to
              expand access to fresh food, education, and care across our
              neighborhoods.
            </p>
          </div>
        </section>

        {/* Partner Benefits */}
        <section className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green">
            Why Partner With Us
          </h2>
          <p className="mt-4 text-brand-gray-dark leading-relaxed">
            We welcome nonprofits, faith-based organizations, schools,
            businesses, and civic groups to join our mission. As a partner,
            you'll receive:
          </p>
          <ul className="mt-6 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-brand-gray-dark">
                <ArrowRight className="h-4 w-4 mt-1 text-brand-green-mid shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </section>

        {/* Partner Wall */}
        <section className="bg-brand-gold-light border-y border-brand-gold/20">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-green text-center">
              Our Partners
            </h2>
            <p className="mt-3 text-center text-brand-gray-mid">
              Organizations making a difference alongside us.
            </p>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {partnerMockups.map((p) => (
                <div
                  key={p.name}
                  className="flex flex-col items-center rounded-xl bg-white border border-brand-gold/15 p-5 text-center"
                >
                  <span className="text-4xl">{p.emoji}</span>
                  <p className="mt-2 text-sm font-semibold text-brand-gray-dark leading-tight">
                    {p.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section className="mx-auto max-w-2xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green-mid text-center">
            Register as a Partner
          </h2>
          <p className="mt-3 text-center text-brand-gray-mid">
            Tell us about your organization and how you'd like to collaborate.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Organization Name
              </label>
              <input
                type="text"
                name="orgName"
                required
                value={formData.orgName}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green-mid focus:outline-none transition-colors"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Organization Type
                </label>
                <select
                  name="orgType"
                  required
                  value={formData.orgType}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green-mid focus:outline-none transition-colors bg-white"
                >
                  <option value="">Select…</option>
                  {orgTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Contact Person
                </label>
                <input
                  type="text"
                  name="contactPerson"
                  required
                  value={formData.contactPerson}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green-mid focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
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
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green-mid focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green-mid focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Website{" "}
                <span className="font-normal text-brand-gray-mid">(optional)</span>
              </label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green-mid focus:outline-none transition-colors"
                placeholder="https://"
              />
            </div>

            {/* Interest checkboxes */}
            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-2">
                Area of Interest
              </label>
              <div className="flex flex-wrap gap-3">
                {interestAreas.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => toggleInterest(area)}
                    className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition-colors ${
                      interests.includes(area)
                        ? "border-brand-green-mid bg-brand-green-light text-brand-green"
                        : "border-brand-gray-light text-brand-gray-mid hover:border-brand-green-mid/50"
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green-mid focus:outline-none transition-colors resize-none"
                placeholder="Tell us how you'd like to collaborate…"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand-green-mid py-3.5 text-lg font-bold text-white shadow-sm hover:bg-brand-green transition-colors"
            >
              Register as Partner
            </button>
          </form>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
