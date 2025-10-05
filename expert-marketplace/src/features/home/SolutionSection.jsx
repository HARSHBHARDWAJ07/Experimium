import React from "react";
import Card from "../../shared/ui/Card";
import { motion } from "framer-motion";

const features = [
  {
    icon: "🤖",
    headline: "AI-Powered Matching",
    text: "Answer a few questions and get matched instantly with experts who solved your exact problem.",
  },
  {
    icon: "✓",
    headline: "Verified Reliability Scores",
    text: "Every expert is vetted and scored so you know who delivers actionable outcomes.",
  },
  {
    icon: "🔒",
    headline: "Actionable Advice Guarantee",
    text: "If your session isn't actionable, get a full refund or credit for another session.",
  },
];

const steps = [
  {
    step: "1",
    title: "Describe your challenge",
    text: "Use plain English in the search bar — the more detail the better. We'll prefill this for booking.",
  },
  {
    step: "2",
    title: "Get instantly matched",
    text: "Our AI recommends the top 2–3 experts with proven experience for your exact problem.",
  },
  {
    step: "3",
    title: "Book & get an action plan",
    text: "Choose a time, attach documents if needed, and walk away with a clear, prioritized next-step plan.",
  },
];

function SolutionSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Intelligent Matching.{" "}
            <span className="text-slate-600">Verified Results.</span>
          </h2>
          <p className="text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed">
            Our AI-powered platform understands your specific challenge and connects you 
            with experts who have lived it—not salespeople. Every expert is rigorously vetted.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.headline}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <Card hoverable className="text-center flex flex-col items-center p-8 rounded-2xl border border-slate-100 h-full hover:shadow-lg transition-all duration-300 group">
                <span className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </span>
                <h3 className="text-xl font-semibold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {feature.headline}
                </h3>
                <p className="text-slate-600 leading-relaxed flex-grow">
                  {feature.text}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-center mb-12">
            Your Answer in 3 Simple Steps
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {steps.map((s, idx) => (
              <motion.div
                key={s.title}
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Card className="p-6 border border-slate-200 rounded-xl hover:border-blue-200 hover:shadow-md transition-all duration-300 group h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center font-bold text-blue-600 text-lg group-hover:bg-blue-100 group-hover:scale-105 transition-all duration-300 flex-shrink-0">
                      {s.step}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {s.title}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500">
            We'll pre-fill your booking form with your initial search so you never repeat yourself
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default SolutionSection;