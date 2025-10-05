import React, { useState } from "react";
import Button from "../../shared/ui/Button";

function PaymentMethods() {
  const [cards, setCards] = useState([
    { id: 1, brand: "Visa", last4: "1234" },
    { id: 2, brand: "Mastercard", last4: "5678" },
  ]);

  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Payment Methods</h2>
      <ul className="mb-4">
        {cards.map((card) => (
          <li key={card.id} className="flex items-center justify-between mb-2">
            <span>{card.brand} ****{card.last4}</span>
            <Button variant="secondary" size="sm">Remove</Button>
          </li>
        ))}
      </ul>
      <Button variant="accent" size="lg" className="w-full">Add New Card</Button>
    </div>
  );
}

export default PaymentMethods;
