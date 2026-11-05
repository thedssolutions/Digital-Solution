const industryRows = [
  ["Hospitals", "Healthcare", "🏥"],
  ["Clinics", "Healthcare", "🩺"],
  ["Dental Clinics", "Healthcare", "🦷"],
  ["Diagnostic Centers", "Healthcare", "🔬"],
  ["Pharmaceutical Companies", "Healthcare", "💊"],
  ["Medical Equipment Suppliers", "Healthcare", "🩻"],
  ["Schools", "Education", "🏫"],
  ["Colleges", "Education", "🏛️"],
  ["Universities", "Education", "🎓"],
  ["EdTech Companies", "Education", "💻"],
  ["Coaching Institutes", "Education", "📚"],
  ["Property Consultants", "Real Estate", "🏡"],
  ["Construction Companies", "Real Estate", "🏗️"],
  ["Architecture Firms", "Real Estate", "📐"],
  ["Interior Designers", "Real Estate", "🛋️"],
  ["Retail Stores", "E-Commerce & Retail", "🛍️"],
  ["Fashion Brands", "E-Commerce & Retail", "👗"],
  ["Apparel Manufacturers", "E-Commerce & Retail", "👕"],
  ["Jewelry Stores", "E-Commerce & Retail", "💎"],
  ["Beauty & Cosmetics", "E-Commerce & Retail", "💄"],
  ["Salons", "Beauty & Wellness", "✂️"],
  ["Spas & Wellness", "Beauty & Wellness", "🧘"],
  ["Fitness Centers", "Beauty & Wellness", "🏋️"],
  ["Gyms", "Beauty & Wellness", "🤼"],
  ["Yoga Studios", "Beauty & Wellness", "🧘‍♀️"],
  ["Sports Academies", "Beauty & Wellness", "⚽"],
  ["Dermatology Clinics", "Beauty & Wellness", "🧖‍♀️"],
  ["Hotels", "Hospitality & Food", "🏨"],
  ["Resorts", "Hospitality & Food", "🏖️"],
  ["Homestays", "Hospitality & Food", "🏠"],
  ["Restaurants", "Hospitality & Food", "🍽️"],
  ["Cafes", "Hospitality & Food", "☕"],
  ["Cloud Kitchens", "Hospitality & Food", "📦"],
  ["Catering Services", "Hospitality & Food", "🍱"],
  ["Bakeries", "Hospitality & Food", "🥐"],
  ["Travel Agencies", "Travel & Events", "✈️"],
  ["Tour Operators", "Travel & Events", "🗺️"],
  ["Event Management", "Travel & Events", "🎪"],
  ["Wedding Planners", "Travel & Events", "💒"],
  ["Photography Studios", "Travel & Events", "📷"],
  ["Manufacturing Companies", "Manufacturing & Auto", "🏭"],
  ["Industrial Equipment", "Manufacturing & Auto", "⚙️"],
  ["Automobile Dealers", "Manufacturing & Auto", "🚗"],
  ["Auto Service Centers", "Manufacturing & Auto", "🔧"],
  ["Logistics Companies", "Logistics & Warehousing", "🚛"],
  ["Transportation Services", "Logistics & Warehousing", "🚌"],
  ["Warehousing", "Logistics & Warehousing", "🏢"],
  ["Banks", "Finance & Legal", "🏦"],
  ["Insurance Companies", "Finance & Legal", "🛡️"],
  ["FinTech Startups", "Finance & Legal", "📱"],
  ["Investment Firms", "Finance & Legal", "📈"],
  ["Accounting Firms", "Finance & Legal", "🧮"],
  ["CA Firms", "Finance & Legal", "📋"],
  ["Law Firms", "Finance & Legal", "⚖️"],
  ["Legal Consultants", "Finance & Legal", "📜"],
  ["IT Companies", "Technology & IT", "💻"],
  ["Software Development", "Technology & IT", "👩‍💻"],
  ["SaaS Companies", "Technology & IT", "☁️"],
  ["Cybersecurity", "Technology & IT", "🔒"],
  ["Digital Marketing Agencies", "Technology & IT", "📣"],
  ["Advertising Agencies", "Technology & IT", "📺"],
  ["Media Companies", "Technology & IT", "📰"],
  ["News & Publishing", "Technology & IT", "🗞️"],
  ["Telecommunications", "Technology & IT", "📡"],
  ["NGOs", "NGO & Government", "🌿"],
  ["Non-Profit Organizations", "NGO & Government", "💖"],
  ["Government Contractors", "NGO & Government", "🏛️"],
  ["Renewable Energy", "Energy & Electronics", "🌱"],
  ["Solar Companies", "Energy & Electronics", "☀️"],
  ["Electrical Contractors", "Energy & Electronics", "⚡"],
  ["Electronics Manufacturers", "Energy & Electronics", "🔌"],
  ["Home Services", "Home Services", "🏠"],
  ["Cleaning Services", "Home Services", "🧹"],
  ["Pest Control", "Home Services", "🐛"],
  ["Security Services", "Home Services", "🛡️"],
  ["Recruitment Agencies", "HR & Consulting", "👥"],
  ["HR Consulting", "HR & Consulting", "📊"],
  ["Staffing Companies", "HR & Consulting", "🤝"],
  ["Business Consultants", "HR & Consulting", "💼"],
  ["BPO Companies", "HR & Consulting", "🎧"],
  ["Call Centers", "HR & Consulting", "📞"],
  ["Franchise Businesses", "HR & Consulting", "🏪"],
  ["Management Consulting", "HR & Consulting", "📈"],
  ["Agriculture Companies", "Agriculture & Food", "🌾"],
  ["Dairy Farms", "Agriculture & Food", "🐄"],
  ["Poultry Farms", "Agriculture & Food", "🐔"],
  ["Food Processing", "Agriculture & Food", "🥫"],
  ["Chemical Companies", "Agriculture & Food", "🧪"],
  ["Organic Farms", "Agriculture & Food", "🚜"],
];

const categoryContent = {
  Healthcare: {
    angle: "help people find trusted care and understand the next step",
    challenge:
      "Building trust while making it simple for people to find the right service and book an appointment.",
    channels: [
      "Local search and profile management",
      "Patient-friendly website content",
      "Appointment enquiry campaigns",
    ],
  },
  Education: {
    angle: "help learners and families discover programs that fit their goals",
    challenge:
      "Standing out during decision season and guiding prospective students from discovery to enquiry.",
    channels: [
      "Admissions landing pages",
      "Search and social campaigns",
      "Useful information for families and learners",
    ],
  },
  "Real Estate": {
    angle:
      "connect property seekers with relevant listings and timely conversations",
    challenge:
      "Reaching qualified buyers and renters with clear property information and a reliable follow-up journey.",
    channels: [
      "Local search visibility",
      "Property-focused paid campaigns",
      "Lead capture and follow-up journeys",
    ],
  },
  "E-Commerce & Retail": {
    angle:
      "turn product discovery into confident purchases and repeat customers",
    challenge:
      "Making product value easy to understand and keeping acquisition connected to conversion and retention.",
    channels: [
      "Product discovery and shopping campaigns",
      "Conversion-focused product pages",
      "Retention and remarketing flows",
    ],
  },
  "Beauty & Wellness": {
    angle:
      "showcase expertise, build local trust and encourage repeat bookings",
    challenge:
      "Turning visual proof and local discovery into a steady flow of relevant appointments and memberships.",
    channels: [
      "Local search and review journeys",
      "Visual social content",
      "Booking and re-engagement campaigns",
    ],
  },
  "Hospitality & Food": {
    angle: "put the experience in front of nearby guests and hungry customers",
    challenge:
      "Keeping discovery current and converting seasonal interest into reservations, visits or direct orders.",
    channels: [
      "Maps and local discovery",
      "Menu and experience-led content",
      "Offers, reservations and order campaigns",
    ],
  },
  "Travel & Events": {
    angle: "inspire people early and make planning or booking feel effortless",
    challenge:
      "Building confidence in a considered purchase and staying visible during the right planning window.",
    channels: [
      "Visual storytelling and social proof",
      "Seasonal search campaigns",
      "Enquiry and booking journeys",
    ],
  },
  "Manufacturing & Auto": {
    angle:
      "reach the right buyers with clear product value and dependable expertise",
    challenge:
      "Explaining complex offerings to decision-makers and creating a clear path from research to sales conversation.",
    channels: [
      "Product and capability pages",
      "B2B search and lead campaigns",
      "Sales enquiry tracking",
    ],
  },
  "Logistics & Warehousing": {
    angle:
      "make capabilities easy to evaluate for businesses with real operational needs",
    challenge:
      "Reaching business buyers who need dependable capacity, transparent service details and a quick response.",
    channels: [
      "Service-area search visibility",
      "B2B lead generation",
      "Capability and case content",
    ],
  },
  "Finance & Legal": {
    angle:
      "communicate expertise clearly and earn trust before the first consultation",
    challenge:
      "Making specialist services understandable while building credibility and attracting suitable enquiries.",
    channels: [
      "Expert-led educational content",
      "High-intent search campaigns",
      "Consultation enquiry journeys",
    ],
  },
  "Technology & IT": {
    angle: "turn technical value into a clear story for buyers and users",
    challenge:
      "Differentiating in a crowded market and helping prospects understand the use case, value and next step.",
    channels: [
      "Use-case and solution content",
      "Demand generation campaigns",
      "Demo and lead conversion journeys",
    ],
  },
  "NGO & Government": {
    angle:
      "reach communities, partners and supporters with clear, accessible communication",
    challenge:
      "Building awareness and participation while communicating purpose, outcomes and ways to get involved.",
    channels: [
      "Community-focused storytelling",
      "Accessible campaign pages",
      "Volunteer and partner outreach",
    ],
  },
  "Energy & Electronics": {
    angle:
      "help customers understand technical choices and find trusted providers",
    challenge:
      "Explaining product or installation value and converting research into qualified consultations or sales.",
    channels: [
      "Educational product content",
      "Local and high-intent search",
      "Quote and consultation funnels",
    ],
  },
  "Home Services": {
    angle: "be easy to find when nearby customers need a reliable service",
    challenge:
      "Winning local visibility and turning urgent searches into qualified calls and bookings.",
    channels: [
      "Local search and service-area pages",
      "Call and enquiry campaigns",
      "Reviews and follow-up",
    ],
  },
  "HR & Consulting": {
    angle:
      "show decision-makers how specialist expertise can solve a business need",
    challenge:
      "Building authority and starting the right conversations in a relationship-led market.",
    channels: [
      "Thought leadership and proof",
      "LinkedIn and search campaigns",
      "Lead qualification journeys",
    ],
  },
  "Agriculture & Food": {
    angle:
      "connect producers and suppliers with the buyers and communities they serve",
    challenge:
      "Reaching the right market with a clear value story across seasonal and supply-chain realities.",
    channels: [
      "Buyer and market education",
      "Seasonal discovery campaigns",
      "Distributor and enquiry outreach",
    ],
  },
};

function makeSlug(title) {
  return `marketing-for-${title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

export const industryCategories = [
  ...new Set(industryRows.map(([, category]) => category)),
];

export const industries = industryRows.map(([title, category, icon], index) => {
  const content = categoryContent[category];
  return {
    slug: makeSlug(title),
    title,
    category,
    icon,
    number: String(index + 1).padStart(2, "0"),
    summary: `Focused digital growth to ${content.angle}.`,
    challenge: content.challenge,
    channels: content.channels,
    samplePlan: `A sample ${title.toLowerCase()} growth plan could combine ${content.channels[0].toLowerCase()}, ${content.channels[1].toLowerCase()} and a clear enquiry journey. The right mix depends on your location, audience and goals.`,
  };
});

export const industryDemoNote =
  "Sample content for layout preview. Replace with verified industry insights and client results before publishing.";
