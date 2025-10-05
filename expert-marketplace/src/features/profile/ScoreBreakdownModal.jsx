import React from "react";
import PropTypes from "prop-types";
import Modal from "../../shared/ui/Modal";

const breakdown = [
  { label: "Client satisfaction", points: 40 },
  { label: "Completion rate", points: 30 },
  { label: "Response time", points: 15 },
  { label: "Session quality", points: 15 },
];

function ScoreBreakdownModal({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reliability Score Breakdown" size="md">
      <div className="space-y-6">
        {breakdown.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between mb-1">
              <span className="font-semibold">{item.label}</span>
              <span className="font-bold text-vibrant-teal">{item.points} pts</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded">
              <div className="h-3 rounded bg-vibrant-teal" style={{ width: `${item.points * 2.5}%` }} />
            </div>
          </div>
        ))}
        <div className="mt-6 text-gray-700 text-sm">
          This score reflects verified credentials (25%), client satisfaction (30%), session completion rate (20%), repeat client percentage (15%), and platform responsiveness (10%).
        </div>
      </div>
    </Modal>
  );
}

ScoreBreakdownModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ScoreBreakdownModal;
