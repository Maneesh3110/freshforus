"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import MarketHeader from "@/components/MarketHeader";
import MarketFooter from "@/components/MarketFooter";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <MarketHeader />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-brand-green py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Contact Us
            </h1>
            <p className="mt-4 text-brand-green-light/90 max-w-xl mx-auto">
              We&apos;d love to hear from you. Whether you have a question, feedback, or just
              want to say hello — reach out anytime.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-3">
                <h2 className="font-serif text-2xl font-bold text-brand-gray-dark mb-6">
                  Send Us a Message
                </h2>

                {submitted ? (
                  <div className="bg-brand-green-light border border-brand-divider rounded-2xl p-8 text-center">
                    <div className="text-4xl mb-4">✉️</div>
                    <h3 className="font-serif text-xl font-bold text-brand-green">
                      Thank you!
                    </h3>
                    <p className="mt-2 text-brand-gray-mid">
                      We&apos;ve received your message and will get back to you within 1–2
                      business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-brand-gray-dark mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="w-full rounded-xl border border-brand-divider px-4 py-3 text-sm text-brand-gray-dark placeholder:text-brand-gray-mid/50 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-brand-gray-dark mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="w-full rounded-xl border border-brand-divider px-4 py-3 text-sm text-brand-gray-dark placeholder:text-brand-gray-mid/50 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-brand-gray-dark mb-1.5"
                      >
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        className="w-full rounded-xl border border-brand-divider px-4 py-3 text-sm text-brand-gray-dark placeholder:text-brand-gray-mid/50 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition"
                        placeholder="How can we help?"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-brand-gray-dark mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        className="w-full rounded-xl border border-brand-divider px-4 py-3 text-sm text-brand-gray-dark placeholder:text-brand-gray-mid/50 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition resize-y"
                        placeholder="Tell us more..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-mid text-white font-semibold px-8 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-2">
                <h2 className="font-serif text-2xl font-bold text-brand-gray-dark mb-6">
                  Get in Touch
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-brand-green" />
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-gray-dark text-sm">Email</h3>
                      <p className="text-brand-gray-mid text-sm mt-0.5">
                        hello@freshforus.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-brand-green" />
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-gray-dark text-sm">Phone</h3>
                      <p className="text-brand-gray-mid text-sm mt-0.5">
                        (555) 123-4567
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-brand-green" />
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-gray-dark text-sm">Address</h3>
                      <p className="text-brand-gray-mid text-sm mt-0.5">
                        123 Market Street
                        <br />
                        San Marcos, CA 92069
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-brand-green" />
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-gray-dark text-sm">
                        Business Hours
                      </h3>
                      <div className="text-brand-gray-mid text-sm mt-0.5 space-y-0.5">
                        <p>Mon – Fri: 8:00 AM – 6:00 PM</p>
                        <p>Saturday: 9:00 AM – 4:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-8 bg-brand-gray-light rounded-2xl h-48 flex items-center justify-center border border-brand-divider">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-brand-gray-mid mx-auto mb-2" />
                    <p className="text-sm text-brand-gray-mid">Map coming soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MarketFooter />
    </>
  );
}
