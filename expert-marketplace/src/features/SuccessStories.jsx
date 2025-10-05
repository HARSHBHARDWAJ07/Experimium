import React from "react";
import Card from "../shared/ui/Card";

const stories = [
  {
    title: "CloudTech Solutions: European Expansion",
    before: "Struggling with regulatory hurdles and market entry.",
    after: "Launched in 5 countries, 40% revenue growth in 6 months.",
    video: null,
    expert: "David Martinez",
  },
  {
    title: "GrowthStart: Sales Team Scaling",
    before: "Flat sales, high turnover, unclear strategy.",
    after: "Doubled sales team, 30% increase in quarterly revenue.",
    video: null,
    expert: "Maria Lopez",
  },
];

function SuccessStories() {
  return (
    <div className="max-w-5xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-bold font-display mb-8 text-center">Success Stories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {stories.map((story) => (
          <Card key={story.title} className="p-6 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-deep-navy">{story.title}</h2>
            <div className="text-gray-700"><span className="font-semibold">Before:</span> {story.before}</div>
            <div className="text-gray-700"><span className="font-semibold">After:</span> {story.after}</div>
            <div className="text-gray-600">Expert: {story.expert}</div>
            <div className="bg-gray-100 rounded-lg p-4 text-center text-gray-400">[Video Testimonial Placeholder]</div>
          </Card>
        ))}
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Expert Spotlights</h2>
        <Card className="p-6 mb-4">David Martinez: International Expansion Strategist - Helped 200+ companies enter new markets.</Card>
        <Card className="p-6">Maria Lopez: Sales Team Specialist - Scaled teams for 50+ startups.</Card>
      </div>
    </div>
  );
}

export default SuccessStories;
