import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

function AboutSection({ expert }) {
  const [expanded, setExpanded] = useState(false);
  const bio = expert.bio;
  const shortBio = bio.length > 300 && !expanded ? bio.slice(0, 300) + "..." : bio;
  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold mb-4">About</h3>
      <p className="text-gray-700 mb-4">
        {shortBio}
        {bio.length > 300 && (
          <button className="text-vibrant-teal ml-2" onClick={() => setExpanded((e) => !e)}>
            {expanded ? "Read Less" : "Read More"}
          </button>
        )}
      </p>
      <h4 className="font-semibold mb-2">Credentials</h4>
      <ul className="mb-4">
        {expert.credentials.map((cred) => (
          <li key={cred} className="flex items-center gap-2 text-gray-700 mb-1">
            <FaCheckCircle className="text-vibrant-teal" /> {cred}
          </li>
        ))}
      </ul>
      <div className="flex gap-8">
        <div>
          <span className="font-bold text-deep-navy">{expert.yearsExperience} years</span>
          <span className="text-gray-500 ml-2">experience</span>
        </div>
        <div>
          <span className="font-bold text-deep-navy">Languages:</span>
          <span className="text-gray-500 ml-2">English, Spanish, Portuguese</span>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
