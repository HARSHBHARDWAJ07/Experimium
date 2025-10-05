import React from "react";
import Button from "../../../shared/ui/Button";
import { motion } from "framer-motion";

const steps = [
  { number: 1, icon: "📝", title: "Describe Challenge", text: "Tell us what you need to solve" },
  { number: 2, icon: "🎯", title: "Get Matched", text: "Our AI finds your perfect expert" },
  { number: 3, icon: "📅", title: "Book Session", text: "Schedule at your convenience" },
  { number: 4, icon: "✅", title: "Achieve Results", text: "Get actionable solutions" },
];

function HowItWorks() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-4xl font-bold font-display mb-12">How It Works</h2>
        <div className="relative grid md:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md"
            >
              <div className="mb-4">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-vibrant-teal text-white text-2xl font-bold mb-2">{step.number}</span>
                <span className="text-5xl mb-3">{step.icon}</span>
              </div>
              <h3 className="text-lg font-bold text-deep-navy mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.text}</p>
            </motion.div>
          ))}
          {/* Timeline connector for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 border-dotted border-b-2 border-gray-300 z-0" style={{ transform: 'translateY(-50%)' }} />
        </div>
        <div className="flex justify-center mt-12">
          <Button variant="primary" size="lg">Get Started Free</Button>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
