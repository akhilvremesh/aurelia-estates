import { motion } from "framer-motion";
import ScrollStoryShell from "../components/common/ScrollStoryShell";
import aboutHero from "../assets/images/hero.jpeg";

const storyPoints = [
  {
    title: "A trusted guide in every market",
    body: "From first-time buyers to seasoned investors, we shape each journey around clarity, confidence, and calm decision-making.",
  },
  {
    title: "Local expertise with a global lens",
    body: "Our specialists understand the emotional and financial stakes behind every move, whether it is a waterfront villa or a strategic portfolio expansion.",
  },
  {
    title: "A process built around people",
    body: "We pair rigorous market insight with thoughtful communication so clients always feel supported, informed, and one step ahead.",
  },
];

function About() {
  return (
    <ScrollStoryShell
      eyebrow="About Aurelia Estates"
      title="Where ambition meets elevated living."
      subtitle="We turn property decisions into timeless experiences, backed by strategy, trust, and a deeply personal approach."
      backgroundImage={aboutHero}
    >
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">
              Our story
            </p>
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              Crafted for clients who expect more than a transaction.
            </h2>
            <p className="text-lg leading-8 text-slate-600">
              Aurelia Estates was founded to redefine luxury real estate service in a market that moves quickly and demands precision. We blend local knowledge with a global perspective to deliver a calm, intelligent experience from the very first conversation.
            </p>
            <p className="text-lg leading-8 text-slate-600">
              Our team combines market intelligence, design sensibility, and flawless execution to help clients secure homes, investments, and legacies with confidence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[1.5rem]"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400"
              alt="Luxury property exterior"
              className="h-full min-h-[320px] w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {storyPoints.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="mb-4 h-10 w-10 rounded-full bg-amber-100 text-center leading-10 text-amber-700">
                0{index + 1}
              </div>
              <h3 className="mb-3 text-2xl font-semibold text-slate-900">{item.title}</h3>
              <p className="text-base leading-8 text-slate-600">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-8 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] bg-slate-900 p-10 text-white shadow-[0_30px_80px_-25px_rgba(15,23,42,0.65)] lg:p-14"
        >
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                Why clients return
              </p>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                A boutique experience with the reach of a global firm.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["30+", "years of combined experience"],
                ["1:1", "white-glove advisory support"],
                ["98%", "client referral rate"],
                ["24/7", "availability for key milestones"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <p className="text-3xl font-semibold text-white">{value}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </ScrollStoryShell>
  );
}

export default About;