import React, { useState } from "react";
import Button from "../../shared/ui/Button";
import Card from "../../shared/ui/Card";
import { useBookingStore } from "./bookingStore";

function PaymentForm({ onNext, onBack }) {
  const { booking } = useBookingStore();
  const [accepted, setAccepted] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onNext();
    }, 1500);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <form className="md:w-2/3 w-full flex flex-col gap-4" onSubmit={handleSubmit}>
        <h3 className="font-bold mb-2">Payment Method</h3>
        <div className="flex gap-4 mb-2">
          <label><input type="radio" name="method" defaultChecked /> Credit Card</label>
          <label><input type="radio" name="method" disabled /> PayPal</label>
          <label><input type="radio" name="method" disabled /> Bank Transfer</label>
        </div>
        <input type="text" placeholder="Card Number" className="border rounded px-3 py-2" required />
        <div className="flex gap-2">
          <input type="text" placeholder="MM/YY" className="border rounded px-3 py-2 w-1/2" required />
          <input type="text" placeholder="CVV" className="border rounded px-3 py-2 w-1/2" required />
        </div>
        <input type="text" placeholder="Name on Card" className="border rounded px-3 py-2" required />
        <input type="text" placeholder="Billing Address" className="border rounded px-3 py-2" required />
        <div className="bg-blue-50 text-blue-700 p-2 rounded mb-2">Escrow protection: Your payment is held securely until your session is complete.</div>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={accepted} onChange={() => setAccepted((a) => !a)} required />
          I accept the Terms & Conditions
        </label>
        <div className="flex justify-between mt-4">
          <Button variant="secondary" size="md" type="button" onClick={onBack}>Back</Button>
          <Button variant="primary" size="md" type="submit" loading={processing} disabled={!accepted || processing}>Complete Booking</Button>
        </div>
      </form>
      {/* Order Summary */}
      <Card className="md:w-1/3 w-full md:sticky md:top-24 h-fit p-4">
        <h4 className="font-bold mb-2">Order Summary</h4>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between"><span>Service</span><span>{booking.service?.name}</span></div>
          <div className="flex justify-between"><span>Add-ons</span><span>{booking.addOns?.map((a) => a.name).join(", ") || "None"}</span></div>
          <div className="flex justify-between"><span>Subtotal</span><span>${booking.subtotal}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>${booking.tax}</span></div>
          <div className="flex justify-between font-bold text-vibrant-teal"><span>Total</span><span>${booking.total}</span></div>
        </div>
      </Card>
    </div>
  );
}

export default PaymentForm;
