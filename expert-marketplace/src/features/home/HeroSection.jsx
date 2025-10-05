import React from "react";
import { FaChevronDown, FaCheckCircle, FaStar } from "react-icons/fa";
import Button from "../../shared/ui/Button";
import { motion } from "framer-motion";
import Badge from "../../shared/ui/Badge";

function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 relative text-white overflow-hidden">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-slate-900/20 to-slate-900"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Don't Just Find an Expert.{" "}
          <span className="text-cyan-400 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Find Your Answer.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-slate-200 font-light leading-relaxed"
        >
          Describe your challenge—career, startup, travel, anything. Get instantly matched with vetted experts for actionable solutions, guaranteed.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-2xl mb-8"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-2 flex gap-2 items-center shadow-2xl hover:bg-white/10 transition-all duration-300">
            <input
              className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-400 px-4 py-4 text-lg"
              placeholder="Describe your challenge or question..."
              aria-label="Describe your challenge"
            />
            <Button variant="accent" size="sm" className="whitespace-nowrap">Get Matched</Button>
          </div>
          <p className="text-sm text-slate-400 mt-3">Answer a few quick questions and get matched instantly</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex gap-4 justify-center mb-12 flex-wrap"
        >
          <Button variant="accent" size="lg" className="shadow-lg hover:shadow-xl transition-shadow">Solve My Challenge Now</Button>
          <Button variant="secondary" size="lg" className="text-white border-white/30 hover:border-white/50 backdrop-blur-sm">How It Works</Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex gap-4 sm:gap-6 items-center justify-center flex-wrap"
        >
          <Badge icon={<FaCheckCircle className="text-green-400" />} score={null}>
            3,000+ Vetted Experts
          </Badge>
          <Badge icon={<FaStar className="text-yellow-400" />} score={null}>
            10,000+ Problems Solved
          </Badge>
          <Badge icon={<FaStar className="text-cyan-300" />} score={null}>
            98% Actionability Score
          </Badge>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <FaChevronDown className="text-2xl text-white/70" />
      </motion.div>
    </section>
  );
}

export default HeroSection;