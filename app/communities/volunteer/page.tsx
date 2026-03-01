"use client";

import { useState } from "react";
import { Heart, UtensilsCrossed, Package, GraduationCap, Users } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const volunteerAreas = [
  {
    icon: UtensilsCrossed,
    title: "Fresh Meals Program",
    description:
      "Help prep, cook, and serve after-school meals to children at participating community sites.",
  },
  {
    icon: GraduationCap,
    title: "Youth Culinary Classes",
    description:
      "Assist instructors during cooking sessions, mentor students, and help with setup and cleanup.",
  },
  {
    icon: Package,
    title: "Senior Care Packs",
    description:
      "Sort and pack food items, assist with distribution days, and deliver packs to homebound seniors.",
  },
  {
    icon: Users,
    title: "Community Outreach",
    description:
      "Help at events, assist with social media, provide translation services, or support administrative tasks.",
  },
];

const areaOptions = [
  "Fresh Meals Program",
  "Youth Culinary Classes",
  "Senior Care Packs",
  "Community Outreach",
  "Wherever I'm needed most",
];

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: "",
    availability: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Thank you for signing up! Our volunteer coordinator will be in touch.");
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-gold-light border-b border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <Heart className="mx-auto h-12 w-12 text-brand-gold" />
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-green tracking-tight">
              Volunteer With Us
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-2xl mx-auto leading-relaxed">
              A few hours of your time can change someone's week. Join our team
              of volunteers and help bring fresh food, cooking skills, and care
              to those who need it most.
            </p>
          </div>
        </section>

        {/* Why Volunteer */}
        <section className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green">
            Why Volunteer?
          </h2>
          <div className="mt-6 space-y-4 text-brand-gray-dark leading-relaxed">
            <p>
              Volunteers are the heartbeat of Fresh for Us Communities. Whether
              you have a couple of hours or a standing weekly commitment, your
              help directly supports the meals, classes, and care packs that make
              a difference in our neighbors' lives.
            </p>
            <p>
              It's also a chance to meet incredible people, learn new skills, and
              feel the deep satisfaction of knowing your effort truly matters.
            </p>
          </div>
        </section>

        {/* How Volunteering Supports Programs */}
        <section className="bg-brand-green-light border-y border-brand-divider">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-green text-center">
              Where You Can Help
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {volunteerAreas.map((area) => (
                <div
                  key={area.title}
                  className="flex items-start gap-4 rounded-xl bg-white border border-brand-divider p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gold-light">
                    <area.icon className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-gray-dark">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-sm text-brand-gray-mid leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Volunteer Form */}
        <section className="mx-auto max-w-2xl px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-brand-green text-center">
            Sign Up to Volunteer
          </h2>
          <p className="mt-3 text-center text-brand-gray-mid">
            Fill out the form below and we'll match you with the right
            opportunity.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Area of Interest
                </label>
                <select
                  name="area"
                  required
                  value={formData.area}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors bg-white"
                >
                  <option value="">Select…</option>
                  {areaOptions.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Availability
                </label>
                <input
                  type="text"
                  name="availability"
                  required
                  value={formData.availability}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
                  placeholder="e.g. Weekday mornings, Saturdays"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                Message{" "}
                <span className="font-normal text-brand-gray-mid">(optional)</span>
              </label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                placeholder="Tell us a bit about yourself and why you'd like to volunteer…"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand-gold py-3.5 text-lg font-bold text-white shadow-sm hover:bg-brand-orange transition-colors"
            >
              Sign Up to Volunteer
            </button>
          </form>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
