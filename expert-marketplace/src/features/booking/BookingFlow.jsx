import React, { useEffect } from "react";
import { useBookingStore } from "./bookingStore";
import ServiceSelection from "./ServiceSelection";
import SessionDetails from "./SessionDetails";
import ScheduleSelection from "./ScheduleSelection";
import PaymentForm from "./PaymentForm";
import BookingConfirmation from "./BookingConfirmation";

const steps = [
  "Service Selection",
  "Session Details",
  "Schedule",
  "Payment",
  "Confirmation",
];

function BookingFlow() {
  const { step, setStep, booking, setBooking } = useBookingStore();

  useEffect(() => {
    // Persist booking state in sessionStorage
    sessionStorage.setItem("booking", JSON.stringify(booking));
  }, [booking]);

  const goNext = () => setStep(step + 1);
  const goBack = () => setStep(step - 1);

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {/* Progress Stepper */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, idx) => (
          <div key={s} className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step === idx ? "bg-vibrant-teal text-white" : "bg-gray-200 text-gray-500"}`}>{idx + 1}</span>
            <span className={`font-semibold ${step === idx ? "text-vibrant-teal" : "text-gray-500"}`}>{s}</span>
            {idx < steps.length - 1 && <span className="w-8 h-1 bg-gray-300 mx-2 rounded" />}
          </div>
        ))}
      </div>
      {/* Step Content */}
      <div className="bg-white rounded-lg shadow-md p-6">
        {step === 0 && <ServiceSelection onNext={goNext} />}
        {step === 1 && <SessionDetails onNext={goNext} onBack={goBack} />}
        {step === 2 && <ScheduleSelection onNext={goNext} onBack={goBack} />}
        {step === 3 && <PaymentForm onNext={goNext} onBack={goBack} />}
        {step === 4 && <BookingConfirmation />}
      </div>
      {/* Navigation */}
      <div className="flex justify-between mt-6">
        {step > 0 && step < steps.length - 1 && (
          <button className="px-6 py-2 rounded bg-gray-200 text-gray-700 font-semibold" onClick={goBack}>Back</button>
        )}
        {step < steps.length - 2 && (
          <button className="px-6 py-2 rounded bg-vibrant-teal text-white font-semibold" onClick={goNext}>Next</button>
        )}
      </div>
    </div>
  );
}

export default BookingFlow;
