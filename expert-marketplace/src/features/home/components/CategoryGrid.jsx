import React from "react";
import Card from "../../../shared/ui/Card";
import categories from "../../../data/mockCategories";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function CategoryGrid() {
  const navigate = useNavigate();
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-4xl font-bold mb-12">Explore Expert Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                hoverable
                className="flex flex-col items-center cursor-pointer text-center py-8"
                onClick={() => navigate(`/experts?category=${cat.id}`)}
              >
                <span className="text-5xl mb-3">{cat.icon}</span>
                <span className="text-lg font-bold text-deep-navy mb-2">{cat.name}</span>
                <span className="text-sm text-gray-600">{cat.expertCount} experts</span>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryGrid;
