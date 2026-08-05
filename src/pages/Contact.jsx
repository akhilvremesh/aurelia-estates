import { motion } from "framer-motion";
import ScrollStoryShell from "../components/common/ScrollStoryShell";
import contactHero from "../assets/images/property2.jpeg";

function Contact() {
  return (
    <ScrollStoryShell
      eyebrow="Contact Aurelia Estates"
      title="Let’s begin your next chapter."
      subtitle="Reach out for private tours, investment guidance, or a tailored strategy for your next move."
      backgroundImage={contactHero}
    >
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_25px_70px_-25px_rgba(15,23,42,0.35)] lg:p-10"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">
              Start the conversation
            </p>
            <h2 className="mb-6 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Share your goals and we will shape the next step together.
            </h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none transition focus:border-amber-500 focus:bg-white"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none transition focus:border-amber-500 focus:bg-white"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none transition focus:border-amber-500 focus:bg-white"
              />
              <textarea
                rows="6"
                placeholder="Tell us about your property goals, timeline, or preferred neighborhoods."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 outline-none transition focus:border-amber-500 focus:bg-white"
              ></textarea>
              <button className="w-full rounded-xl bg-slate-900 px-5 py-4 font-semibold text-white transition hover:bg-amber-600">
                Send Message
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="rounded-[2rem] border border-slate-200 bg-slate-900 p-8 text-white shadow-[0_25px_70px_-25px_rgba(15,23,42,0.6)] lg:p-10">
              <h3 className="mb-6 text-2xl font-semibold">Visit our studio</h3>
              <div className="space-y-4 text-slate-300">
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p>123 Luxury Avenue, Palm Jumeirah, Dubai</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p>+971 50 123 4567</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p>info@aureliaestates.com</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Office hours</p>
                  <p>Monday – Friday: 9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
              <h3 className="mb-4 text-2xl font-semibold text-slate-900">What to expect</h3>
              <ul className="space-y-3 text-base leading-8 text-slate-600">
                <li>• A private consultation tailored to your goals and timeline.</li>
                <li>• Curated property recommendations that match your lifestyle.</li>
                <li>• Guided support for pricing, negotiation, and closing.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </ScrollStoryShell>
  );
}

export default Contact;