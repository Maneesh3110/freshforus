"use client";

import { useState } from "react";
import { Clock, MapPin, CalendarDays } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const upcomingSessions = [
  {
    title: "Summer Kitchen Kickoff",
    date: "June 14, 2026",
    time: "10:00 AM – 12:30 PM",
    location: "Community Center Kitchen",
    spotsLeft: 8,
  },
  {
    title: "Healthy Snacks Workshop",
    date: "June 28, 2026",
    time: "10:00 AM – 12:00 PM",
    location: "Community Center Kitchen",
    spotsLeft: 12,
  },
  {
    title: "Farm-to-Table Cooking",
    date: "July 12, 2026",
    time: "10:00 AM – 1:00 PM",
    location: "Riverside Community Hall",
    spotsLeft: 5,
  },
  {
    title: "Baking Basics",
    date: "July 26, 2026",
    time: "10:00 AM – 12:30 PM",
    location: "Community Center Kitchen",
    spotsLeft: 15,
  },
];

const sessionOptions = upcomingSessions.map((s) => s.title);

export default function YouthProgramsPage() {
  const [formData, setFormData] = useState({
    youthName: "",
    age: "",
    grade: "",
    school: "",
    guardianName: "",
    phone: "",
    email: "",
    session: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Enrollment submitted! We'll be in touch soon.");
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-orange-light border-b border-brand-orange/20">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <span className="text-5xl sm:text-6xl leading-relaxed tracking-widest">
              👨‍🍳👩‍🍳🥗🍳
            </span>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-orange tracking-tight">
              Youth Culinary Classes
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-2xl mx-auto leading-relaxed">
              Teaching young people real cooking skills with fresh, wholesome
              ingredients — building confidence, nutrition literacy, and a love
              of food that lasts a lifetime.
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
              Our Youth Culinary Classes bring young people (ages 8–18) into the
              kitchen for hands-on cooking sessions led by experienced
              instructors. Using fresh ingredients from local farms, students
              learn fundamental techniques — knife skills, flavor building,
              nutrition basics — in a fun, supportive environment.
            </p>
            <p>
              Each session includes a take-home recipe card so participants can
              recreate dishes at home and share what they've learned with their
              families. All ingredients and materials are provided at no cost.
            </p>
          </div>
        </section>

        {/* Class Schedule */}
        <section className="bg-brand-orange-light/50 border-y border-brand-orange/10">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-orange text-center">
              Upcoming Sessions
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {upcomingSessions.map((session) => (
                <div
                  key={session.title}
                  className="rounded-xl border border-brand-orange/15 bg-white p-5 shadow-sm"
                >
                  <h3 className="font-serif text-lg font-bold text-brand-gray-dark">
                    {session.title}
                  </h3>
                  <div className="mt-3 space-y-1.5 text-sm text-brand-gray-mid">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-brand-orange" />
                      {session.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-brand-orange" />
                      {session.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-brand-orange" />
                      {session.location}
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-brand-orange">
                    {session.spotsLeft} spots remaining
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Photo Gallery Placeholder */}
        <section className="mx-auto max-w-5xl px-4 py-16 text-center">
          <h2 className="font-serif text-2xl font-bold text-brand-green">
            Gallery
          </h2>
          <p className="mt-2 text-brand-gray-mid">
            A snapshot of our students in action.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["👨‍🍳", "👩‍🍳", "🥗", "🍳"].map((emoji, i) => (
              <div
                key={i}
                className="flex items-center justify-center h-40 rounded-xl bg-brand-orange-light border border-brand-orange/10"
              >
                <span className="text-5xl">{emoji}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Enrollment Form */}
        <section className="bg-brand-gold-light border-y border-brand-gold/20">
          <div className="mx-auto max-w-2xl px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-brand-orange text-center">
              Enroll Your Child
            </h2>
            <p className="mt-3 text-center text-brand-gray-mid">
              Fill out the form below and we'll confirm enrollment via email.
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
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors"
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
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                    Grade
                  </label>
                  <input
                    type="text"
                    name="grade"
                    required
                    value={formData.grade}
                    onChange={handleChange}
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors"
                    placeholder="e.g. 5th"
                  />
                </div>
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
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors"
                  />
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
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors"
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
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                  Preferred Session
                </label>
                <select
                  name="session"
                  required
                  value={formData.session}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-orange focus:outline-none transition-colors bg-white"
                >
                  <option value="">Select a session…</option>
                  {sessionOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-brand-orange py-3.5 text-lg font-bold text-white shadow-sm hover:bg-brand-gold transition-colors"
              >
                Enroll Now
              </button>
            </form>
          </div>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
