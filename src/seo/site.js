export const SITE_URL = "https://athomecomfortliving.com";
export const SITE_NAME = "At Home Comfort Assisted Living";
export const ADDRESS = { street: "2141 Monferrato St.", city: "Manteca", region: "CA", postalCode: "95337" };
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postalCode}`;
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`;
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS_LINE)}&z=15&output=embed`;
export const corePages = {
  "privacy-policy": {
    "title": "Privacy Policy & SMS Consent | At Home Comfort",
    "description": "How At Home Comfort Assisted Living handles website inquiries, personal information, SMS consent, and your text messaging choices.",
    "path": "/privacy-policy/"
  },
  "home": {
    "title": "Assisted Living in Manteca, CA | At Home Comfort",
    "description": "A small, family-style assisted living home in Manteca, CA offering personalized senior care, daily support, meals, medication routines, and private tours.",
    "path": "/"
  },
  "about": {
    "title": "About At Home Comfort Assisted Living | Manteca, CA",
    "description": "Learn the family story behind At Home Comfort Assisted Living, a small senior care home in Manteca built around dignity, warmth, and personalized care.",
    "path": "/about/"
  },
  "faqs": {
    "title": "Assisted Living FAQs | At Home Comfort Assisted Living",
    "description": "Answers to common family questions about assisted living, safety, staffing, cost, admissions, daily life, and small-home senior care in Manteca.",
    "path": "/faqs/"
  },
  "schedule-a-tour": {
    "title": "Schedule a Tour | Assisted Living in Manteca, CA",
    "description": "Contact At Home Comfort Assisted Living to schedule a private tour and discuss care options for your loved one in Manteca, CA.",
    "path": "/schedule-a-tour/"
  },
  "virtual-tour": {
    "title": "Virtual Tour | See Our Assisted Living Home in Manteca, CA",
    "description": "Explore At Home Comfort Assisted Living through our virtual tour and photos of private rooms, living spaces, kitchen, bathrooms, and outdoor areas.",
    "path": "/virtual-tour/"
  },
  "admissions": {
    "title": "Admissions & Tours | At Home Comfort Assisted Living Manteca",
    "description": "Schedule a private tour, discuss care needs, and learn about admissions at At Home Comfort Assisted Living in Manteca, CA.",
    "path": "/admissions/"
  },
  "care-and-services": {
    "title": "Care & Services | Assisted Living Support in Manteca, CA",
    "description": "Personalized assisted living services in Manteca, including daily living support, meals, safety supervision, medication routines, mobility help, and family communication.",
    "path": "/care-and-services/"
  }
};
