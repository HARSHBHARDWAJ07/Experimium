import React from "react";
import Button from "../../../shared/ui/Button";

function SessionCard({ session, type }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="flex-1">
        <div className="font-bold text-deep-navy text-lg">{session.expert}</div>
        <div className="text-gray-600">{session.service}</div>
        <div className="text-sm text-gray-500">{session.date} at {session.time}</div>
        {type === "cancelled" && (
          <div className="text-xs text-red-500 mt-2">Reason: {session.reason} | Refund: {session.refund}</div>
        )}
      </div>
      <div className="flex gap-2">
        {type === "upcoming" && (
          <>
            <Button variant="accent" size="sm">Join Session</Button>
            <Button variant="secondary" size="sm">View Details</Button>
            <Button variant="secondary" size="sm">Message</Button>
            <Button variant="secondary" size="sm">Reschedule</Button>
            <Button variant="secondary" size="sm">Cancel</Button>
          </>
        )}
        {type === "past" && (
          <>
            <Button variant="secondary" size="sm">Leave Review</Button>
            <Button variant="secondary" size="sm">View Summary</Button>
            <Button variant="secondary" size="sm">Download Recording</Button>
            <Button variant="accent" size="sm">Book Again</Button>
          </>
        )}
      </div>
    </div>
  );
}

export default SessionCard;
