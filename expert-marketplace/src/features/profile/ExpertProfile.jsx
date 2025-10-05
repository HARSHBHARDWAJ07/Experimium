import React from "react";
import { useParams } from "react-router-dom";
import mockExperts from "../../data/mockExperts";
import mockReviews from "../../data/mockReviews";
import ProfileHeader from "./ProfileHeader";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import ReviewsSection from "./ReviewsSection";
import Sidebar from "./Sidebar";

function ExpertProfile() {
  const { id } = useParams();
  const expert = mockExperts.find((e) => String(e.id) === String(id));
  const reviews = mockReviews.filter((r) => String(r.expertId) === String(id));
  if (!expert) return <div className="p-8 text-center">Expert not found.</div>;
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      <main className="md:w-3/4 w-full flex flex-col gap-8">
        <ProfileHeader expert={expert} />
        <AboutSection expert={expert} />
        <ServicesSection expert={expert} />
        <ReviewsSection expert={expert} reviews={reviews} />
      </main>
      <aside className="md:w-1/4 w-full md:sticky md:top-24 h-fit">
        <Sidebar expert={expert} />
      </aside>
    </div>
  );
}

export default ExpertProfile;
