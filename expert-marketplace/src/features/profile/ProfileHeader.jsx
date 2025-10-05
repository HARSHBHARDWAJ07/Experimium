import React from "react";
import Avatar from "../../shared/ui/Avatar";
import Badge from "../../shared/ui/Badge";
import Rating from "../../shared/ui/Rating";
import Button from "../../shared/ui/Button";

function ProfileHeader({ expert }) {
  return (
    <section className="flex flex-col md:flex-row gap-8 items-center md:items-start">
      <div className="flex-shrink-0">
        <Avatar src={expert.avatar} name={expert.name} size="2xl" status="online" bordered />
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{expert.name}</h1>
        <h2 className="text-xl text-gray-600">{expert.title}</h2>
        <div className="flex gap-4 items-center mt-2">
          <span className="text-gray-500">Location: London, UK (GMT+1)</span>
          <Badge score={expert.reliabilityScore} size="lg" />
        </div>
        <div className="flex gap-4 items-center mt-2">
          <Rating value={expert.rating} readonly size="md" />
          <span className="text-gray-600">{expert.reviewCount} reviews</span>
        </div>
        <div className="flex gap-6 mt-2">
          <span className="text-sm text-gray-500">Response: {expert.responseTime}</span>
          <span className="text-sm text-gray-500">Completion: {expert.completionRate}%</span>
          <span className="text-sm text-gray-500">Sessions: {expert.totalSessions}</span>
        </div>
        <div className="flex gap-4 mt-4">
          <Button variant="accent" size="lg">Book a Session</Button>
          <Button variant="secondary" size="md">Save</Button>
          <Button variant="secondary" size="md">Share</Button>
          <Button variant="secondary" size="md">Message</Button>
        </div>
      </div>
    </section>
  );
}

export default ProfileHeader;
