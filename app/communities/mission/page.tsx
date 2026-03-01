import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import CommunityHeader from "@/components/CommunityHeader";
import CommunityFooter from "@/components/CommunityFooter";

const values = [
  {
    emoji: "💛",
    title: "Compassion",
    description:
      "We believe every person deserves to be treated with dignity and care, especially when it comes to something as fundamental as food.",
  },
  {
    emoji: "🫱🏾‍🫲🏽",
    title: "Access",
    description:
      "Healthy, fresh food should never be a luxury. We work to eliminate barriers that keep underserved communities from nutritious meals.",
  },
  {
    emoji: "📚",
    title: "Education",
    description:
      "Knowledge is the bridge to lasting change. We teach cooking skills, nutrition literacy, and healthy habits that endure for a lifetime.",
  },
  {
    emoji: "🏘️",
    title: "Community",
    description:
      "Strong neighborhoods are built around shared tables. We foster connection through partnership, volunteerism, and collective action.",
  },
];

const team = [
  { name: "Executive Director", emoji: "👤", role: "Leadership & Vision" },
  { name: "Programs Manager", emoji: "👤", role: "Youth & Senior Programs" },
  { name: "Outreach Coordinator", emoji: "👤", role: "Partnerships & Events" },
  { name: "Volunteer Lead", emoji: "👤", role: "Volunteer Management" },
];

export default function MissionPage() {
  return (
    <>
      <CommunityHeader />
      <main>
        {/* Hero */}
        <section className="bg-brand-gold-light border-b border-brand-gold/20">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-green tracking-tight">
              Our Mission
            </h1>
            <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-brand-gold" />
            <p className="mt-6 text-lg sm:text-xl text-brand-gray-dark leading-relaxed max-w-2xl mx-auto">
              To nourish underserved communities by providing fresh food, culinary
              education, and compassionate support — so that every neighbor, young
              and old, can thrive.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
          <h2 className="font-serif text-3xl font-bold text-brand-green">
            Our Story
          </h2>
          <div className="mt-6 space-y-4 text-brand-gray-dark leading-relaxed">
            <p>
              Fresh for Us Communities was born from a simple observation: in a
              region overflowing with some of the finest produce in the country,
              too many families were going without. Children left school hungry.
              Seniors chose between groceries and medicine. Young people had never
              learned to cook a healthy meal.
            </p>
            <p>
              Our founders saw an opportunity to change that. Drawing on their
              experience with{" "}
              <Link
                href="/market"
                className="text-brand-green font-semibold underline decoration-brand-green/30 hover:decoration-brand-green transition-colors"
              >
                Fresh for Us Market
              </Link>
              — a for-profit e-commerce platform connecting local farmers to
              families — they established the Communities arm as a registered 501(c)(3)
              nonprofit. A portion of every Market sale goes directly to funding
              community programs, creating a self-sustaining cycle where commerce
              fuels compassion.
            </p>
            <p>
              What started as a weekend meal delivery to a handful of seniors has
              grown into a multi-program organization serving hundreds of
              neighbors every month through youth culinary classes, after-school
              meals, senior care packs, and partnerships with local organizations.
            </p>
          </div>
        </section>

        {/* Sister Entity */}
        <section className="bg-brand-green-light border-y border-brand-divider">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
            <div className="flex flex-col sm:flex-row items-start gap-8">
              <div className="shrink-0 text-5xl">🤝</div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-brand-green">
                  Two Platforms, One Mission
                </h2>
                <p className="mt-3 text-brand-gray-dark leading-relaxed">
                  <strong>Fresh for Us Market</strong> is our for-profit sister
                  entity — an online marketplace offering fresh, local produce at
                  prices that beat the supermarket. A percentage of every
                  transaction is channeled into{" "}
                  <strong>Fresh for Us Communities</strong>, the nonprofit you're
                  reading about now. When you shop at the Market, you're not just
                  feeding your family — you're feeding the mission.
                </p>
                <Link
                  href="/market"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-green-mid transition-colors"
                >
                  Visit Fresh for Us Market <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green">
              Our Values
            </h2>
            <p className="mt-3 text-brand-gray-mid max-w-xl mx-auto">
              These principles guide every program we run, every meal we serve,
              and every partnership we build.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-brand-gold/15 bg-brand-gold-light/50 p-6 text-center"
              >
                <span className="text-4xl">{v.emoji}</span>
                <h3 className="mt-3 font-serif text-xl font-bold text-brand-gold">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-gray-mid">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section className="bg-brand-gray-light border-t border-brand-divider">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-brand-green">
                Our Team
              </h2>
              <p className="mt-3 text-brand-gray-mid">
                The people behind the programs — dedicated to service every day.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="flex flex-col items-center rounded-xl bg-white p-6 shadow-sm border border-brand-divider"
                >
                  <span className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-gold-light text-3xl">
                    {member.emoji}
                  </span>
                  <h3 className="mt-4 font-serif text-base font-bold text-brand-gray-dark">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-brand-gray-mid">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-gold-light border-t border-brand-gold/20">
          <div className="mx-auto max-w-3xl px-4 py-12 text-center">
            <h2 className="font-serif text-2xl font-bold text-brand-gold">
              Join Our Mission
            </h2>
            <p className="mt-3 text-brand-gray-dark">
              Whether you donate, volunteer, or simply shop at our Market, you
              make a difference.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/communities/donate"
                className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange transition-colors"
              >
                <Heart className="h-4 w-4" />
                Donate
              </Link>
              <Link
                href="/communities/volunteer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-green px-6 py-2.5 text-sm font-semibold text-brand-green hover:bg-brand-green-light transition-colors"
              >
                Volunteer
              </Link>
            </div>
          </div>
        </section>
      </main>
      <CommunityFooter />
    </>
  );
}
