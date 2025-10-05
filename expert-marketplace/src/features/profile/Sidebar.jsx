import React from "react";
import Button from "../../shared/ui/Button";
import Card from "../../shared/ui/Card";

function Sidebar({ expert }) {
  return (
    <div className="flex flex-col gap-6">
      <Card className="p-4">
        <h4 className="font-bold mb-2">Quick Booking</h4>
        <input type="date" className="w-full mb-2 px-2 py-1 border rounded" />
        <div className="mb-2 text-gray-600">Price: <span className="font-bold text-vibrant-teal">${expert.hourlyRate}/hr</span></div>
        <div className="mb-2 text-gray-600">Availability: <span className="font-bold">Next week</span></div>
        <Button variant="accent" size="md" className="w-full">Contact Expert</Button>
      </Card>
      <Card className="p-4">
        <h4 className="font-bold mb-2">Similar Experts</h4>
        {/* Placeholder for similar experts */}
        <div className="text-gray-500">Coming soon...</div>
      </Card>
    </div>
  );
}

export default Sidebar;
