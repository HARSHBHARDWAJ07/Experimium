import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Rating from "../../../shared/ui/Rating";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "David helped us structure our international expansion in just one session. His specific framework saved us months of trial and error. Worth every penny.",
    name: "Sarah Chen",
    title: "VP Operations, TechCorp",
    rating: 5,
  },
  {
    quote: "I was skeptical about online consulting, but Maria's expertise in scaling sales teams was exactly what we needed. Our revenue increased 40% in three months.",
    name: "Michael Rodriguez",
    title: "CEO, GrowthStart",
    rating: 5,
  },
  {
    quote: "The Reliability Score gave me confidence in choosing the right expert. James delivered actionable insights that transformed our product development process.",
    name: "Lisa Park",
    title: "Product Manager, InnovateLabs",
    rating: 5,
  },
];

function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <section className="bg-deep-navy text-white py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-4xl font-bold mb-12">Success Stories</h2>
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur p-8 rounded-lg text-center"
            >
              <p className="text-xl italic mb-6">"{testimonials[active].quote}"</p>
              <Rating value={testimonials[active].rating} readonly size="md" />
              <div className="flex items-center justify-center gap-3 mt-6">
                {/* Avatar placeholder */}
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-vibrant-teal text-white font-bold text-lg">
                  {testimonials[active].name[0]}
                </span>
                <span className="font-semibold">{testimonials[active].name}</span>
                <span className="text-gray-300">{testimonials[active].title}</span>
              </div>
            </motion.div>
          </AnimatePresence>
          {/* Navigation */}
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 text-white bg-deep-navy rounded-full p-2 shadow hover:bg-vibrant-teal transition-all"
            onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous testimonial"
          >
            <FaChevronLeft />
          </button>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 text-white bg-deep-navy rounded-full p-2 shadow hover:bg-vibrant-teal transition-all"
            onClick={() => setActive((active + 1) % testimonials.length)}
            aria-label="Next testimonial"
          >
            <FaChevronRight />
          </button>
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full ${active === idx ? "bg-vibrant-teal" : "bg-gray-400"}`}
                onClick={() => setActive(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialCarousel;
