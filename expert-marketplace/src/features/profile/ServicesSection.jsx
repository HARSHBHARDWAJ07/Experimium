import React from "react";
import Button from "../../shared/ui/Button";

function ServicesSection({ expert }) {
  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold mb-6">Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {expert.services.map((service) => (
          <div key={service.id} className="bg-gray-50 rounded-lg shadow p-6 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold text-deep-navy">{service.name}</span>
              <span className="text-xl font-bold text-vibrant-teal">${service.price}</span>
            </div>
            <span className="text-sm text-gray-500 mb-2">{service.duration} min</span>
            <p className="text-gray-700 mb-4">{service.description}</p>
            <ul className="mb-4 list-disc list-inside text-gray-600">
              {service.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Button variant="primary" size="md" className="mt-auto">Book This Service</Button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;
