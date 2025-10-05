import React from "react";
import { FaTimesCircle } from "react-icons/fa";
import Card from "../../shared/ui/Card";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";


const painPoints = [
  "Hours of searching and still no clear next step",
  "Consultants who overpromise and underdeliver",
  "Hidden fees and opaque pricing models",
  "Advice with no accountability or clear outcomes",
];

function ProblemSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Tired of Endless Searching <br className="hidden sm:block" />
            <span className="text-slate-600">and Generic Advice?</span>
          </h2>
          <p className="text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed">
            Hours on Google and scrolling through profiles rarely gives you a clear roadmap. 
            You need conversations that lead to action—not another list of possibilities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {painPoints.map((point, index) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="flex gap-4 items-start bg-white p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-all duration-300 group hover:shadow-lg">
                <span className="flex-shrink-0 mt-1">
                  <FaTimesCircle className="text-rose-500 text-xl group-hover:scale-110 transition-transform" />
                </span>
                <span className="text-slate-700 leading-relaxed group-hover:text-slate-900 transition-colors">
                  {point}
                </span>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h3 className="text-2xl font-semibold text-slate-900 mb-4">
            Go from Question to Action Plan — Fast
          </h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            We remove the guesswork. Get matched with experts who've solved this before, 
            book a focused session, and walk away with a prioritized plan.
          </p>
          <div className="flex justify-center">
            <Card className="p-5 inline-flex items-center gap-4 bg-white border border-emerald-100 bg-gradient-to-r from-emerald-50 to-white">
              <div className="text-left">
                <div className="font-semibold text-slate-900 flex items-center gap-2">
                  <FaCheckCircle className="text-emerald-500" />
                  Actionable Advice Guarantee
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  Didn't get clear next steps? We'll refund or credit your session
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProblemSection;