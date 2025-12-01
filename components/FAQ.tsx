"use client";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqData = [
    {
      question: "How do we start?",
      answer:
        "We talk about your goals and what you need.",
    },
    {
      question: "What services do you offer?",
      answer:
        "We handle SEO, ads, and content."
    },
    {
      question: "How long does it take to see results?",
      answer:
        "Most projects show results in 1–2 months.",
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          Our Working Process
        </h2>

        {/* Accordion */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-lg"
                onClick={() => toggle(index)}
              >
                {item.question}

                <span className="text-2xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
