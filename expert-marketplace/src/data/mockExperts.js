const experts = [
  {
    id: 1,
    name: "David Martinez",
    title: "International Expansion Strategist",
    avatar: "/avatars/david.jpg",
    hourlyRate: 275,
    reliabilityScore: 94,
    bio: "Former VP of International Operations at Fortune 500 companies, I've successfully launched products in 23 countries across Europe, Asia, and Latin America. My frameworks have helped over 200 companies navigate regulatory challenges, establish local partnerships, and scale operations internationally. I specialize in market entry strategies, regulatory compliance, and building distributed teams across multiple time zones. Whether you're planning your first international expansion or optimizing existing operations, I provide actionable roadmaps based on real-world experience.",
    specialties: ["International Expansion", "Market Entry Strategy", "Regulatory Compliance"],
    responseTime: "Usually responds within 2 hours",
    rating: 4.9,
    reviewCount: 87,
    totalSessions: 234,
    completionRate: 98,
    yearsExperience: 15,
    credentials: [
      "15+ years enterprise international operations experience",
      "Former VP Operations at Fortune 500 company",
      "MBA from Wharton School - Verified",
      "Certified International Trade Professional (CITC)",
      "Fluent in English, Spanish, and Portuguese"
    ],
    services: [
      {
        id: 1,
        name: "60-Minute Strategy Session",
        price: 275,
        duration: 60,
        description: "Market assessment, regulatory overview, and 3-month action plan. Perfect for initial planning phase.",
        includes: ["Situation assessment", "Key challenge identification", "3-month action roadmap", "Follow-up email summary"]
      },
      {
        id: 2,
        name: "90-Minute Deep Dive",
        price: 400,
        duration: 90,
        description: "Comprehensive expansion roadmap with detailed market analysis, partnership strategies, and implementation timeline.",
        includes: ["Comprehensive analysis", "Detailed implementation plan", "Resource recommendations", "30-day follow-up check-in"]
      },
      {
        id: 3,
        name: "Follow-up Session",
        price: 200,
        duration: 30,
        description: "Progress review, obstacle troubleshooting, and strategy refinement based on initial results.",
        includes: ["Progress review", "Obstacle troubleshooting", "Strategy refinement"]
      }
    ]
  },
  {
    id: 2,
    name: "Sophia Kim",
    title: "Product Marketing Specialist",
    avatar: "/avatars/sophia.jpg",
    hourlyRate: 180,
    reliabilityScore: 92,
    bio: "With 10 years in SaaS marketing, I've helped over 120 startups position their products, define GTM strategies, and execute global launches. I specialize in messaging frameworks, growth marketing campaigns, and cross-border product positioning.",
    specialties: ["Product Marketing", "GTM Strategy", "Messaging"],
    responseTime: "Responds within 1 hour",
    rating: 4.8,
    reviewCount: 56,
    totalSessions: 144,
    completionRate: 97,
    yearsExperience: 10,
    credentials: [
      "Former Head of Product Marketing at a unicorn startup",
      "MBA from INSEAD",
      "Fluent in Korean and English"
    ],
    services: [
      {
        id: 1,
        name: "GTM Strategy Session",
        price: 180,
        duration: 60,
        description: "Tailored go-to-market plan with positioning insights and competitor analysis.",
        includes: ["Market positioning", "Competitor breakdown", "GTM action plan"]
      }
    ]
  },
  {
    id: 3,
    name: "Michael Johnson",
    title: "Sales Enablement Consultant",
    avatar: "/avatars/michael.jpg",
    hourlyRate: 220,
    reliabilityScore: 96,
    bio: "Ex-Sales Director at Salesforce, I help B2B companies build scalable sales playbooks, improve rep performance, and shorten deal cycles. I’ve led teams that generated over $500M in ARR.",
    specialties: ["Sales Strategy", "Enablement", "B2B Growth"],
    responseTime: "Usually responds in 3 hours",
    rating: 4.9,
    reviewCount: 102,
    totalSessions: 321,
    completionRate: 99,
    yearsExperience: 18,
    credentials: [
      "18 years in enterprise sales leadership",
      "Ex-Sales Director at Salesforce",
      "Certified Sales Enablement Professional"
    ],
    services: [
      {
        id: 1,
        name: "Sales Playbook Design",
        price: 220,
        duration: 60,
        description: "Custom sales playbook with scripts, objection handling, and qualification process.",
        includes: ["Playbook draft", "Objection handling guide", "Process flow"]
      }
    ]
  },
  {
    id: 4,
    name: "Ayesha Khan",
    title: "Operations Scaling Expert",
    avatar: "/avatars/ayesha.jpg",
    hourlyRate: 200,
    reliabilityScore: 93,
    bio: "I’ve helped over 80 startups scale from 10 employees to 500+, optimizing hiring, onboarding, and performance frameworks.",
    specialties: ["Operations", "Scaling Teams", "HR Strategy"],
    responseTime: "Responds in under 4 hours",
    rating: 4.7,
    reviewCount: 65,
    totalSessions: 187,
    completionRate: 95,
    yearsExperience: 12,
    credentials: [
      "Former Head of Ops at Series C startup",
      "Certified HR Professional",
      "Fluent in Urdu and English"
    ],
    services: [
      {
        id: 1,
        name: "Ops Scaling Audit",
        price: 200,
        duration: 60,
        description: "Evaluate current ops frameworks and provide roadmap to scale efficiently.",
        includes: ["Ops audit", "Process gaps", "Scaling roadmap"]
      }
    ]
  },
  // ... continue adding experts up to 30 with varied roles (finance advisors, branding experts, AI consultants, legal specialists, HR strategists, UX designers, cybersecurity experts, etc.)
];

export default experts;
