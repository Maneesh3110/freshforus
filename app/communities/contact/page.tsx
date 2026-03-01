"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "1234 Community Way, Suite 100\nRiverside, CA 92501",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(951) 555-0123",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@freshforus.org",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Monday – Friday, 9:00 AM – 5:00 PM",
  },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Thank you for reaching out! We'll respond within 1-2 business days.");
  }

  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-gold-light border-b border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <span className="text-5xl">💌</span>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-brand-green tracking-tight">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-brand-gray-dark max-w-xl mx-auto leading-relaxed">
              Have a question, idea, or want to get involved? We'd love to hear
              from you. Reach out anytime.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-green">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-gray-dark mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl border-2 border-brand-gray-light px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors resize-none"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-brand-gold py-3.5 text-lg font-bold text-white shadow-sm hover:bg-brand-orange transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Info Side */}
            <div className="space-y-8">
              {/* Contact Details */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-brand-green">
                  Get in Touch
                </h2>
                <div className="mt-6 space-y-5">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold-light">
                        <item.icon className="h-5 w-5 text-brand-gold" />
                      </div>
                      <div>
                        <p className="font-semibold text-brand-gray-dark">
                          {item.label}
                        </p>
                        <p className="text-sm text-brand-gray-mid whitespace-pre-line">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-green">
                  Follow Us
                </h3>
                <div className="mt-3 flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-light text-brand-green hover:bg-brand-green hover:text-white transition-colors"
                    >
                      <s.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-green">
                  Find Us
                </h3>
                <div className="mt-3 flex items-center justify-center h-56 rounded-xl bg-brand-gray-light border border-brand-divider">
                  <div className="text-center">
                    <MapPin className="mx-auto h-8 w-8 text-brand-gray-mid" />
                    <p className="mt-2 text-sm text-brand-gray-mid">
                      Interactive map coming soon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <CommunityFooter />
    </>
  );
}
