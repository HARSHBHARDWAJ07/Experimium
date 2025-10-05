import React, { useState } from "react";
import Card from "../../shared/ui/Card";
import Button from "../../shared/ui/Button";
import mockExperts from "../../data/mockExperts";
import { useBookingStore } from "./bookingStore";

const addOns = [
  { name: "Session recording", price: 25 },
  { name: "Follow-up email summary", price: 15 },
  { name: "Extended Q&A", price: 50 },
];

function ServiceSelection({ onNext }) {
  const expert = mockExperts[0]; // Example: David Martinez
  const [selectedService, setSelectedService] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const { setBooking } = useBookingStore();

  const handleServiceSelect = (service) => setSelectedService(service);
  const handleAddOnToggle = (addOn) => {
    setSelectedAddOns((prev) =>
      prev.includes(addOn)
        ? prev.filter((a) => a !== addOn)
        : [...prev, addOn]
    );
  };

  const basePrice = selectedService ? selectedService.price : 0;
  const addOnTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const subtotal = basePrice + addOnTotal;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + tax;

  const handleNext = () => {
    setBooking({ service: selectedService, addOns: selectedAddOns, subtotal, tax, total });
    onNext();
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1">
        <h3 className="text-xl font-bold mb-4">Select a Service</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {expert.services.map((service) => (
            <Card
              key={service.id}
              hoverable
              className={`cursor-pointer ${selectedService?.id === service.id ? "border-2 border-vibrant-teal" : ""}`}
              onClick={() => handleServiceSelect(service)}
            >
              <div className="flex flex-col gap-2">
                <span className="text-lg font-bold text-deep-navy">{service.name}</span>
                <span className="text-sm text-gray-500">{service.duration} min</span>
                <span className="text-xl font-bold text-vibrant-teal">${service.price}</span>
                <p className="text-gray-700 mb-2">{service.description}</p>
                <ul className="list-disc list-inside text-gray-600 mb-2">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
        <h4 className="font-semibold mb-2">Add-ons</h4>
        <div className="flex flex-col gap-2 mb-6">
          {addOns.map((addOn) => (
            <label key={addOn.name} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAddOns.includes(addOn)}
                onChange={() => handleAddOnToggle(addOn)}
              />
              <span>{addOn.name} (+${addOn.price})</span>
            </label>
          ))}
        </div>
        <Button variant="primary" size="lg" disabled={!selectedService} onClick={handleNext}>
          Next
        </Button>
      </div>
      {/* Price Summary Sidebar */}
      <div className="md:w-1/3 w-full md:sticky md:top-24 h-fit bg-gray-50 rounded-lg shadow p-6">
        <h4 className="font-bold mb-4">Price Summary</h4>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between"><span>Base Price</span><span>${basePrice}</span></div>
          <div className="flex justify-between"><span>Add-ons</span><span>${addOnTotal}</span></div>
          <div className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></div>
          <div className="flex justify-between"><span>Tax (8%)</span><span>${tax}</span></div>
          <div className="flex justify-between font-bold text-vibrant-teal"><span>Total</span><span>${total}</span></div>
        </div>
      </div>
    </div>
  );
}

export default ServiceSelection;
