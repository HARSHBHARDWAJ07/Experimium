import React, { useState } from "react";
import Button from "../../shared/ui/Button";

const availableDates = ["2025-10-10", "2025-10-12", "2025-10-15"];
const timeSlots = ["09:00", "11:00", "14:00", "16:00", "18:00"];

function ScheduleSelection({ onNext, onBack }) {
  const [selectedDate, setSelectedDate] = useState(availableDates[0]);
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="md:w-1/2 w-full">
        <h3 className="font-bold mb-2">Select Date</h3>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {availableDates.map((date) => (
            <button
              key={date}
              className={`px-4 py-2 rounded ${selectedDate === date ? "bg-vibrant-teal text-white" : "bg-gray-100 text-gray-700"}`}
              onClick={() => setSelectedDate(date)}
            >
              {date}
            </button>
          ))}
        </div>
        <div className="text-sm text-gray-500 mb-2">Expert timezone: GMT+1 | Your timezone: GMT+5</div>
      </div>
      <div className="md:w-1/2 w-full">
        <h3 className="font-bold mb-2">Select Time Slot</h3>
        <div className="grid grid-cols-2 gap-2 mb-4">
          {timeSlots.map((time) => (
            <button
              key={time}
              className={`px-4 py-2 rounded ${selectedTime === time ? "bg-vibrant-teal text-white" : "bg-gray-100 text-gray-700"}`}
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </button>
          ))}
        </div>
        <div className="mb-2 text-sm text-gray-500">Selected: {selectedDate} at {selectedTime}</div>
        <Button variant="secondary" size="sm" className="mb-2">Request custom time</Button>
      </div>
      <div className="w-full flex justify-between mt-4">
        <Button variant="secondary" size="md" onClick={onBack}>Back</Button>
        <Button variant="primary" size="md" onClick={onNext}>Next</Button>
      </div>
    </div>
  );
}

export default ScheduleSelection;
