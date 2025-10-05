import React from "react";
import Card from "../shared/ui/Card";
import Button from "../shared/ui/Button";

function HowItWorks() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-bold font-display mb-8 text-center">How It Works</h1>
      <ol className="space-y-8 mb-12">
        <li><Card className="p-6"><span className="font-bold">1. Describe Your Challenge:</span> Share your business problem and goals.</Card></li>
        <li><Card className="p-6"><span className="font-bold">2. Get Matched Instantly:</span> Our AI matches you with vetted experts.</Card></li>
        <li><Card className="p-6"><span className="font-bold">3. Book & Pay Securely:</span> Transparent pricing, escrow protection, easy scheduling.</Card></li>
        <li><Card className="p-6"><span className="font-bold">4. Achieve Results:</span> Actionable solutions, follow-up support, satisfaction guarantee.</Card></li>
      </ol>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Trust & Safety</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>Background verification</li>
          <li>Skill assessment</li>
          <li>Reference checks</li>
          <li>Ongoing monitoring</li>
        </ul>
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Success Guarantee</h2>
        <p className="text-gray-700">If you're not completely satisfied with your session, we'll refund your payment and help you find a better match.</p>
      </div>
      <div className="flex justify-center">
        <Button variant="accent" size="lg">Get Started</Button>
      </div>
    </div>
  );
}

export default HowItWorks;
