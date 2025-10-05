import React from "react";
import Button from "../../../shared/ui/Button";
import { motion } from "framer-motion";

function FinalCTA() {
  return (
    <section className="bg-gradient-to-r from-vibrant-teal to-blue-500 py-20">
      <motion.div
        className="max-w-4xl mx-auto text-center px-4 text-white"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Ready to solve your challenge?</h2>
        <p className="text-xl mb-8">Join thousands who've found their perfect expert</p>
        <Button
          variant="primary"
          size="lg"
          className="bg-white text-vibrant-teal font-bold text-lg px-8 py-4 rounded-lg shadow-lg hover:bg-gray-100 transition-all"
        >
          Find Your Expert Now
        </Button>
        <div className="text-sm text-white/80 mt-4">No credit card required</div>
      </motion.div>
    </section>
  );
}

export default FinalCTA;
