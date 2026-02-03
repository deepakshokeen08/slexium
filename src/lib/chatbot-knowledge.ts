// Knowledge base for custom chatbot - answers from website content
export interface KnowledgeItem {
  id: string;
  keywords: string[];
  question: string;
  answer: string;
  category: string;
}

export const knowledgeBase: KnowledgeItem[] = [
  // --- CHATBOT MISSION & PERSONALITY ---
  {
    id: "identity",
    keywords: ["who", "are", "you", "slexium", "company", "what", "identity", "mission"],
    question: "What is Slexium?",
    answer: "Slexium is the AI infrastructure layer for dental practices. We help mid-to-large practices transform into revenue-generating machines using 10 specialized AI agents. We aren't just software; we are an AI operating system that stops revenue leaks and optimizes operations.",
    category: "Company"
  },
  {
    id: "locations-served",
    keywords: ["location", "cities", "serve", "us", "usa", "coverage", "la", "nyc", "dallas"],
    question: "Which cities does Slexium serve?",
    answer: "We currently serve 12 major US cities: Los Angeles, San Diego, Phoenix, Denver, Dallas, Austin, Houston, Chicago, Nashville, Charlotte, Miami, and New York, with nationwide expansion underway.",
    category: "Company"
  },

  // --- THE 6 HIDDEN LEAKS ---
  {
    id: "six-leaks-overview",
    keywords: ["leaks", "revenue leak", "lost money", "losing", "6 leaks", "hidden costs"],
    question: "What are the 6 hidden leaks in dental practices?",
    answer: "Most practices lose $20K–$50K monthly through: 1) Missed Calls (35% vanish), 2) No-Shows (25-30% rate), 3) Staff Burnout/Turnover, 4) Dead Schedule Gaps, 5) Inactive/Dormant Patients (60-70% of base), and 6) Weak Online Presence. Slexium's AI agents are designed specifically to plug these leaks.",
    category: "Business Impact"
  },
  {
    id: "leak-missed-calls",
    keywords: ["missed calls", "calls", "unanswered", "voicemail", "cost"],
    question: "How do missed calls affect my revenue?",
    answer: "35% of all incoming calls go unanswered. 75% of those callers never call back—they call your competitors. Each missed call costs ~$850 in immediate revenue and up to $8,000 in lifetime value. For a mid-sized practice, this adds up to $150,000 in annual losses.",
    category: "Business Impact"
  },
  {
    id: "leak-no-shows",
    keywords: ["no-shows", "cancellations", "empty chair", "impact", "cost"],
    question: "What is the cost of no-shows and cancellations?",
    answer: "Industry rates for no-shows are 25-30%, costing practices $50K–$80K annually in empty chair time. Our smart SMS confirmation system can reduce this rate by up to 35%.",
    category: "Business Impact"
  },
  {
    id: "leak-staff-burnout",
    keywords: ["turnover", "staff", "receptionist", "burnout", "hiring", "cost"],
    question: "How much does staff turnover cost?",
    answer: "Front desk turnover is 30% annually, the highest in dentistry. Each departure costs ~$28,000 in recruiting and training. Slexium reduces burnout by handling high-volume repetitive tasks like after-hours calls and scheduling.",
    category: "Business Impact"
  },
  {
    id: "leak-dormant-patients",
    keywords: ["dormant", "inactive", "patients", "recall", "reactivation", "untapped"],
    question: "How much revenue is sitting in my dormant patient files?",
    answer: "60-70% of patient bases are typically dormant. This often represents $150K–$2M in untapped revenue. Patients go dormant due to forgetfulness (38%) or scheduling hurdles (18%), both of which our AI solves.",
    category: "Business Impact"
  },

  // --- THE 10 AI AGENTS ---
  {
    id: "ten-agents-overview",
    keywords: ["10 agents", "ai agents", "what agents", "list", "capabilities"],
    question: "What are the 10 AI agents Slexium deploys?",
    answer: "We deploy 10 specialized agents: 1) Appointment Optimizer, 2) No-Show Preventer, 3) Lead Converter, 4) Patient Reactivator, 5) Treatment Closer, 6) AI Receptionist, 7) Outbound Caller, 8) Review Manager, 9) Revenue Forecaster, and 10) Market Intelligence.",
    category: "AI Features"
  },
  {
    id: "agent-receptionist",
    keywords: ["agent 6", "ai receptionist", "answering service", "calls", "24/7"],
    question: "How does the AI Receptionist work?",
    answer: "Our AI Receptionist answers 24/7, handles multiple calls simultaneously with zero hold time, and can book appointments directly into your PMS. It captures the 35% of calls typically missed by front desks.",
    category: "AI Features"
  },
  {
    id: "agent-reactivator",
    keywords: ["agent 4", "patient reactivator", "dormant", "recall"],
    question: "How does the Patient Reactivator agent work?",
    answer: "It identifies patients who haven't visited in 6+ months, reaches out via personalized SMS/email, and books them back into the chair without manual work from your staff. It typically recovers $10K–$25K monthly.",
    category: "AI Features"
  },
  {
    id: "agent-review-manager",
    keywords: ["agent 8", "reviews", "google", "reputation", "seo"],
    question: "Can your AI help with Google reviews?",
    answer: "Yes, the Review Manager agent automatically requests reviews after successful appointments, handles filtering for quality, and boosts your local SEO ranking. Most practices reach 4.8+ stars with our system.",
    category: "AI Features"
  },

  // --- PRICING & ROI ---
  {
    id: "pricing-overview",
    keywords: ["pricing", "cost", "plans", "tier", "package", "price"],
    question: "What are your pricing tiers?",
    answer: "We offer three one-time investment tiers: Essential ($2,999), Professional ($5,499 - Most Popular), and Elite ($9,999). There are no monthly fees; we work on a performance-driven model with a 50/50 payment structure.",
    category: "Pricing & ROI"
  },
  {
    id: "pricing-professional",
    keywords: ["professional plan", "5499", "recommended", "popular"],
    question: "What's included in the Professional plan?",
    answer: "The $5,499 Professional plan includes a 10-page custom site, 4 AI agents (Reactivation, Reminders, Reviews, Lead Capture), ROI tracking dashboard, and a dedicated project manager. It's designed for growth-focused single-location practices.",
    category: "Pricing & ROI"
  },
  {
    id: "roi-timeline",
    keywords: ["roi", "return", "investment", "guarantee", "risk", "refund"],
    question: "When will I see ROI?",
    answer: "Most practices see positive ROI in 4–6 weeks. We offer a 90-day money-back guarantee on setup fees—if the system isn't recovering revenue or filling chairs, you don't pay. A single recovered implant case covers the professional plan cost.",
    category: "Pricing & ROI"
  },

  // --- TECHNICAL & SECURITY ---
  {
    id: "hipaa-security",
    keywords: ["hipaa", "secure", "security", "data", "patient information"],
    question: "Is the system HIPAA compliant?",
    answer: "Absolutely. We use enterprise-grade encryption (at rest and in transit), US-based infrastructure, and perform regular security audits. Your patient data is always protected and we can provide a BAA.",
    category: "Security"
  },
  {
    id: "pms-integration",
    keywords: ["dentrix", "eaglesoft", "open dental", "integration", "software", "pms"],
    question: "Which practice management systems do you integrate with?",
    answer: "We integrate with Dentrix, Open Dental, Eaglesoft, Curve, and most other major PMS platforms. We can typically configure a custom integration for niche systems within 48 hours.",
    category: "Technical"
  },

  // --- OBJECTION HANDLING (Honest & Consultative) ---
  {
    id: "objection-bot-hate",
    keywords: ["hate bots", "patient experience", "talking to robot", "human touch"],
    question: "Will my patients hate talking to an AI?",
    answer: "Patients hate voicemail more than AI. Our agents are trained in dental terminology and focus on speed and accuracy. For complex cases requiring empathy, the AI escalates to your human team immediately. It's a hybrid model, not a total replacement.",
    category: "Objections"
  },
  {
    id: "objection-have-staff",
    keywords: ["already have", "receptionist", "staff", "don't need", "manually"],
    question: "I already have a great receptionist, why do I need this?",
    answer: "Your receptionist is likely overloaded. By handling after-hours calls, insurance verification hold times, and automated recalls, Slexium frees your staff to focus on the high-value patients standing right in front of them, reducing burnout and turnover.",
    category: "Objections"
  },
  {
    id: "ai-vs-human",
    keywords: ["ai vs human", "receptionist comparison", "cost comparison"],
    question: "How does AI compare to hiring more staff?",
    answer: "A new receptionist costs ~$40K–$50K/year plus benefits and training. Slexium is a one-time investment that works 24/7/365, never takes sick leave, and handles unlimited simultaneous calls for a fraction of the cost.",
    category: "Operations"
  },

  // --- GETTING STARTED ---
  {
    id: "onboarding-timeline",
    keywords: ["get started", "launch", "how long", "setup time", "72 hours"],
    question: "How long does it take to go live?",
    answer: "Most practices are operational within 72 hours of the discovery call. We handle all the configuration and data migration. Our full transformation program is designed as a 30-day mastery process.",
    category: "Getting Started"
  },
  {
    id: "next-steps",
    keywords: ["book", "demo", "start", "call", "signup"],
    question: "What are the next steps to start?",
    answer: "The next step is to book a 15-minute Revenue Audit or Demo. We'll identify your specific leaks and show you exactly how the 10 agents would deploy in your practice. You can click the 'Get Started' button to book your call.",
    category: "Getting Started"
  },
];

// Simple search function to find matching answers
export function searchKnowledge(query: string): KnowledgeItem | null {
  const lowerQuery = query.toLowerCase().trim();

  // If query is empty, return null
  if (!lowerQuery) return null;

  // Split query into words
  const queryWords = lowerQuery.split(/\s+/);

  // Find matches with scoring
  let bestMatch: { item: KnowledgeItem; score: number } | null = null;

  for (const item of knowledgeBase) {
    let score = 0;

    // Check each keyword
    for (const keyword of item.keywords) {
      for (const word of queryWords) {
        // Exact match gets highest score
        if (keyword === word) {
          score += 10;
        }
        // Partial match gets medium score
        else if (keyword.includes(word) || word.includes(keyword)) {
          score += 5;
        }
        // Close match (Levenshtein-like, simple version)
        else if (word.length > 2 && keyword.includes(word.substring(0, 3))) {
          score += 2;
        }
      }
    }

    // Also check if keywords appear in question
    for (const word of queryWords) {
      if (item.question.toLowerCase().includes(word)) {
        score += 3;
      }
    }

    // Update best match if this item has higher score
    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { item, score };
    }
  }

  // Return item if score is above threshold (means at least one good match)
  return bestMatch && bestMatch.score >= 3 ? bestMatch.item : null;
}
