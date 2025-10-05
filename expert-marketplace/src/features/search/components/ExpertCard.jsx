import React from "react";
import PropTypes from "prop-types";
import Card from "../../../shared/ui/Card";
import Avatar from "../../../shared/ui/Avatar";
import Badge from "../../../shared/ui/Badge";
import Button from "../../../shared/ui/Button";
import Rating from "../../../shared/ui/Rating";

function ExpertCard({ expert }) {
  if (!expert) return null;
  const specialties = expert.specialties || [];
  return (
    <Card hoverable className="flex gap-4 p-4">
      <Avatar src={expert.avatar} name={expert.name} size="lg" status="online" bordered />
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-deep-navy">{expert.name}</span>
          <Badge score={expert.reliabilityScore} />
        </div>
        <div className="text-gray-600">{expert.title}</div>
        <div className="flex gap-4 mt-2">
          <span className="text-vibrant-teal font-semibold">${expert.hourlyRate}/hour</span>
          <span className="text-sm text-gray-500">{expert.responseTime}</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {specialties.slice(0, 3).map((spec) => (
            <span key={spec} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">{spec}</span>
          ))}
          {specialties.length > 3 && (
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">+{specialties.length - 3} more</span>
          )}
        </div>
        <div className="text-sm text-gray-700 mt-2 line-clamp-2">{expert.bio}</div>
        <div className="flex justify-between items-center mt-3">
          <div className="flex items-center gap-2">
            <Rating value={expert.rating} readonly size="sm" />
            <span className="text-xs text-gray-500">{expert.reviewCount} reviews</span>
            <span className="text-xs text-gray-500">👁️ {expert.totalSessions} recent views</span>
          </div>
          <div className="flex gap-2">
            {/* Use Link to navigate to profile page */}
            <a href={`/expert/${expert.id}`}>
              <Button variant="secondary" size="sm">View Profile</Button>
            </a>
            {/* Use Link to navigate to booking page */}
            <a href="/booking">
              <Button variant="primary" size="sm">Book Session</Button>
            </a>
          </div>
        </div>
      </div>
    </Card>
  );
}

ExpertCard.propTypes = {
  expert: PropTypes.object.isRequired,
};

export default ExpertCard;
