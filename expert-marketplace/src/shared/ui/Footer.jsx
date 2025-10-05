import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

const columns = [
  {
    heading: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "How It Works", to: "/how-it-works" },
      { label: "Success Stories", to: "/success-stories" },
      { label: "Careers", to: "/careers" },
    ],
  },
  {
    heading: "For Users",
    links: [
      { label: "Find Experts", to: "/experts" },
      { label: "Pricing", to: "/pricing" },
      { label: "Help Center", to: "/help" },
      { label: "Contact Support", to: "/contact" },
    ],
  },
  {
    heading: "For Experts",
    links: [
      { label: "Apply as Expert", to: "/apply" },
      { label: "Expert Resources", to: "/resources" },
      { label: "Payout Information", to: "/payout" },
      { label: "Expert Guidelines", to: "/guidelines" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
      { label: "Cookie Policy", to: "/cookies" },
      { label: "Trust & Safety", to: "/trust" },
    ],
  },
];

function Footer() {
  return (
    <footer className="bg-deep-navy text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="font-semibold text-lg mb-4">{col.heading}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="block text-gray-300 hover:text-vibrant-teal transition-colors mb-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-700 pt-6 mt-6 flex flex-col md:flex-row items-center justify-between">
          <span className="text-gray-300 text-sm">© 2025 Expert Marketplace. All rights reserved.</span>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-vibrant-teal transition-colors text-xl">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-vibrant-teal transition-colors text-xl">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-vibrant-teal transition-colors text-xl">
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
