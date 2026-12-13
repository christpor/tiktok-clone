import { legalDocSchema, type LegalDoc } from "@/types/schemas";

const raw: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "2026-01-01",
    sections: [
      { heading: "What this clone is", body: "This is an educational interface study. It runs entirely in your browser with bundled demo data. No account is created, no personal data is collected, and no server stores your activity." },
      { heading: "Data we do not collect", body: "We do not collect names, emails, phone numbers, location, contacts, or device identifiers. There is no analytics pipeline and no advertising network." },
      { heading: "Local state", body: "Likes, follows, and form inputs are held in memory for the current tab only. Refreshing the page resets them." },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Use",
    updated: "2026-01-01",
    sections: [
      { heading: "Educational purpose", body: "This project demonstrates frontend architecture, responsive layout, and motion design. It is not affiliated with, endorsed by, or connected to TikTok or ByteDance." },
      { heading: "No service warranty", body: "The demo is provided as-is, without warranty of any kind. Features may change or break as the interface study evolves." },
      { heading: "Acceptable use", body: "Use the demo to learn about UI engineering. Do not present it as the real platform or use it to mislead people." },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Notice",
    updated: "2026-01-01",
    sections: [
      { heading: "No tracking cookies", body: "This build sets no advertising or analytics cookies. Theme and UI state live in memory or local storage on your own device." },
      { heading: "Third-party assets", body: "Demo media and avatars are bundled locally. No third-party embeds load at runtime." },
    ],
  },
  {
    slug: "dmca",
    title: "Content & Takedown Notice",
    updated: "2026-01-01",
    sections: [
      { heading: "Own media only", body: "All video clips are openly licensed demo footage and all icons are original recreations. No TikTok-owned video, logo file, or trademark artwork is bundled." },
      { heading: "Report a concern", body: "If you believe an asset here infringes your rights, open an issue on the public repository and it will be reviewed." },
    ],
  },
];

export const legalDocs: LegalDoc[] = legalDocSchema.array().parse(raw);
export const legalBySlug = Object.fromEntries(legalDocs.map((d) => [d.slug, d]));
