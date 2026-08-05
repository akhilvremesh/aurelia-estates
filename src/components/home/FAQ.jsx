import { useState } from "react";
import { ChevronDown } from "lucide-react";
import faqs from "../../data/faq";

function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
            FAQ
          </p>

          <h2 className="text-5xl font-light mt-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-5">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border rounded-2xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setActive(active === faq.id ? null : faq.id)
                }
                className="w-full flex justify-between items-center p-6 text-left font-semibold"
              >
                {faq.question}

                <ChevronDown
                  className={`transition-transform ${
                    active === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {active === faq.id && (
                <div className="px-6 pb-6 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;