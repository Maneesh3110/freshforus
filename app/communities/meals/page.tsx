"use client";

import { useState } from "react";
import { Clock, UtensilsCrossed, Heart, Users } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const sampleMeals = [
  {
    emoji: "🍗",
    name: "Herb-Roasted Chicken & Veggie Bowl",
    description:
      "Tender roasted chicken served over brown rice with seasonal roasted vegetables and a lemon herb drizzle.",
  },
  {
    emoji: "🌮",
    name: "Black Bean & Sweet Potato Tacos",
    description:
      "Soft corn tortillas filled with seasoned black beans, roasted sweet potato, fresh salsa, and avocado.",
  },
  {
    emoji: "🍝",
    name: "Whole-Wheat Pasta Primavera",
    description:
      "Whole-wheat penne tossed with zucchini, bell peppers, cherry tomatoes, and a light marinara sauce.",
  },
  {
    emoji: "🥗",
    name: "Harvest Grain Salad",
    description:
      "Quinoa and farro tossed with roasted beets, kale, dried cranberries, and a honey-mustard vinaigrette.",
  },
];

const sites = [
  "Riverside Community Center",
  "MLK Elementary After-School",
  "Hillcrest Youth Center",
  "Valley View Recreation Hall",
];

export default function MealsPage() {
  const [formData, setFormData] = useState({
    youthName: "",
    age: "",
    school: "",
    site: "",
    guardianName: "",
    phone: "",
    email: "",
    dietary: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Enrollment submitted! We'll confirm your child's spot via email.");
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-green-light border-b border-brand-divider">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <span className="text-5xl">🍽️</span>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-green tracking-tight">
              Fresh for Us Meals
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-2xl mx-auto leading-relaxed">
              Nutritious, made-from-scratch after-school meals served Monday
              through Friday — so no child goes home hungry.
            </p>
          </div>
        </section>

        {/* Program Overview */}
        <section className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green">
            Program Overview
          </h2>
          <div className="mt-6 space-y-4 text-brand-gray-dark leading-relaxed">
            <p>
              The Fresh for Us Meals program provides hot, pre-made meals to
              children at participating after-school sites across the community.
              Every dish is prepared with fresh, locally sourced ingredients and
              designed by nutrition-conscious cooks to fuel growing bodies and
              minds.
            </p>
            <p>
              Meals are served Monday through Friday during the school year, with
              expanded summer programming at select locations.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-brand-divider bg-brand-green-light/50 p-4">
              <Clock className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-brand-gray-dark">Schedule</p>
                <p className="text-sm text-brand-gray-mid">Mon–Fri, 3:30–5:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-brand-divider bg-brand-green-light/50 p-4">
              <UtensilsCrossed className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-brand-gray-dark">Cost</p>
                <p className="text-sm text-brand-gray-mid">Free for all enrolled youth</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-brand-divider bg-brand-green-light/50 p-4">
              <Users className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-brand-gray-dark">Eligibility</p>
                <p className="text-sm text-brand-gray-mid">Ages 5–18, open enrollment</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Meals */}
        <section className="bg-brand-green-light/50 border-y border-brand-divider">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-green text-center">
              Sample Meals
            </h2>
            <p className="mt-3 text-center text-brand-gray-mid">
              Here's a taste of what we serve each week.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {sampleMeals.map((meal) => (
                <div
                  key={meal.name}
                  className="flex items-start gap-4 rounded-xl bg-white border border-brand-divider p-5"
                >
                  <span className="text-4xl shrink-0">{meal.emoji}</span>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-gray-dark">
                      {meal.name}
                    </h3>
                    <p className="mt-1 text-sm text-brand-gray-mid leading-relaxed">
                      {meal.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enrollment Form */}
        <section className="mx-auto max-w-2xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green text-center">
            Enroll Your Child
          </h2>
          <p className="mt-3 text-center text-brand-gray-mid">
            Enrollment is free. Complete the form below and we'll reach out to
            confirm.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Youth Name
                </label>
                <input
                  type="text"
                  name="youthName"
                  required
                  value={formData.youthName}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  min="5"
                  max="18"
                  required
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  School
                </label>
                <input
                  type="text"
                  name="school"
                  required
                  value={formData.school}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Program Site
                </label>
                <select
                  name="site"
                  required
                  value={formData.site}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors bg-white"
                >
                  <option value="">Select a site…</option>
                  {sites.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Parent / Guardian Name
              </label>
              <input
                type="text"
                name="guardianName"
                required
                value={formData.guardianName}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors"
              />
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
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors"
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
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Dietary Restrictions / Allergies
              </label>
              <textarea
                name="dietary"
                rows={3}
                value={formData.dietary}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-green focus:outline-none transition-colors resize-none"
                placeholder="Please list any food allergies or dietary requirements…"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand-green py-3.5 text-lg font-bold text-white shadow-sm hover:bg-brand-green-mid transition-colors"
            >
              Enroll Your Child
            </button>
          </form>
        </section>

        {/* Volunteer */}
        <section className="bg-brand-gold-light border-t border-brand-gold/20">
          <div className="mx-auto max-w-3xl px-4 py-12 text-center">
            <Heart className="mx-auto h-8 w-8 text-brand-gold" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-brand-gold">
              Volunteer Opportunities
            </h2>
            <p className="mt-3 text-brand-gray-dark max-w-lg mx-auto leading-relaxed">
              We rely on volunteers to prep meals, serve students, and clean up.
              If you have a few hours a week to give, you can make a real
              difference in a child's day.
            </p>
            <a
              href="/communities/volunteer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange transition-colors"
            >
              Sign Up to Volunteer
            </a>
          </div>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
