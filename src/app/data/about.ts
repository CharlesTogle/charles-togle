export interface EducationEntry {
  period?: string;
  degree: string;
  school: string;
  gwa?: string;
  bullets: string[];
}

export interface AwardEntry {
  period?: string;
  title: string;
  summary: string;
  event?: string;
  source?: string;
  project?: string;
}

export interface ContactItem {
  label: string;
  val: string;
  href?: string;
}

export const profileMeta = {
  fullName: "Charles Nathaniel Togle",
  shortName: "Charles Togle",
  domain: "6digits.dev",
  currentTitle: "Software Engineer",
  currentCompany: "Parallel Distribution",
  location: "Makati City, Philippines",
  homeBase: "Pasay City, Philippines",
  availability: "Software Engineer at Parallel Distribution · Open to select freelance & consulting",
  shortAvailability: "Select freelance & consulting open",
} as const;

export const educationEntries: EducationEntry[] = [
  {
    period: "Expected 2027",
    degree: "Bachelor of Science in Computer Science, Major in Application Development",
    school: "University of Makati, Makati City",
    gwa: "1.16",
    bullets: [
      "Dean's List, 1st Sem (4th Year), 2026–2027",
      "Dean's List, 1st & 2nd Sem (3rd Year), 2025–2026",
      "Dean's List, 1st & 2nd Sem (2nd Year), 2024–2025",
      "Dean's List, 1st & 2nd Sem (1st Year), 2023–2024",
    ],
  },
];

export const awardEntries: AwardEntry[] = [
  {
    period: "Nov 2026",
    title: "Blockchain Campus Conference 2026 (UMak × Binance Hackathon): Champion",
    event: "https://blockhub.academy/activities/bcc-2026-umak-binance-hackathon",
    source: "https://github.com/Jerothegreat/BlockchainCampus",
    summary:
      "Won first place by building HeronPay, an offline-first campus payment app and stall POS. Students pay by tapping an NFC student ID with a 6-digit PIN while stalls verify signed balances and queue receipts in IndexedDB, settling batches onto BNB Smart Chain Testnet via Fastify and Solidity once online.",
  },
  {
    period: "Oct 2026",
    title: "InfoTechnOlympics 2026 Hackathon: Champion, Best Prototype and Best Presenter",
    summary:
      "Won all three awards out of 7 teams by building, in 5 hours, a LangChain retrieval chatbot that answers questions from PDF documents and pulls student details from Technology-Based Learning (TBL) Hub accounts.",
  },
  {
    period: "Jul 2026",
    title: "eGovHackathon 2026: Top 10 Finalist",
    source: "https://github.com/Jerothegreat/eGovPHHackaton2026",
    project: "https://e-handa.vercel.app/",
    summary:
      "National-level hackathon finalist for building eHANDA, a post-disaster household needs-assessment tool integrated with the eGovPH platform.",
  },
  {
    period: "Nov 2024 & Nov 2025",
    title: "InfoTechnOlympics Java Speed Coding: Champion, two years running",
    summary:
      "First place in 2024 and 2025 against 10–15 competing pairs, solving easy-to-hard algorithmic problems in Java under strict time limits.",
  },
];

export const contactItems: ContactItem[] = [
  { label: "EMAIL", val: "charles3togle@gmail.com", href: "mailto:charles3togle@gmail.com" },
  { label: "LOCATION", val: "Pasay City, PH" },
  {
    label: "GITHUB",
    val: "github.com/CharlesTogle",
    href: "https://github.com/CharlesTogle",
  },
  {
    label: "LINKEDIN",
    val: "in/charles-nathaniel-togle",
    href: "https://www.linkedin.com/in/charles-nathaniel-togle-09858b350/",
  },
  {
    label: "FACEBOOK",
    val: "facebook.com/charles3togle",
    href: "https://www.facebook.com/charles3togle",
  },
];

export const availability = profileMeta.availability;

export function findContact(label: string) {
  return contactItems.find((item) => item.label === label);
}
