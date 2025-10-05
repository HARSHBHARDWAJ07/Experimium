import React, { useEffect } from "react";
import Button from "../../shared/ui/Button";
import { FaCheckCircle } from "react-icons/fa";

function BookingConfirmation() {
  useEffect(() => {
    // Confetti animation placeholder
    // You can use a confetti library here
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <FaCheckCircle className="text-green-500 text-6xl mb-4 animate-bounce" />
      <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
      <div className="text-lg text-gray-700 mb-4">Confirmation #: <span className="font-bold">BK1234567</span></div>
      <div className="bg-gray-50 rounded-lg p-6 mb-6 w-full max-w-md">
        <h4 className="font-bold mb-2">Session Recap</h4>
        <ul className="text-gray-700">
          <li>Date: 2025-10-12</li>
          <li>Time: 14:00</li>
          <li>Expert: David Martinez</li>
          <li>Service: 60-Minute Strategy Session</li>
        </ul>
      </div>
      <div className="mb-6 w-full max-w-md">
        <h4 className="font-bold mb-2">Next Steps</h4>
        <ul className="text-gray-700">
          <li>✅ Confirmation email sent</li>
          <li>📧 Calendar invite sent</li>
          <li>📱 SMS reminder (24h before)</li>
          <li>💬 Preparation email from expert</li>
        </ul>
      </div>
      <div className="flex gap-4 mb-6">
        <Button variant="secondary" size="md">Add to Calendar</Button>
        <Button variant="secondary" size="md">View Booking Details</Button>
        <Button variant="secondary" size="md">Message Expert</Button>
        <Button variant="accent" size="md">Go to Dashboard</Button>
      </div>
      <div className="text-sm text-gray-500 mt-4">Preparation tips: Review your challenge, gather relevant documents, and be ready to discuss goals.</div>
    </div>
  );
}

export default BookingConfirmation;
