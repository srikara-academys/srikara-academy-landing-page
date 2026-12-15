import type { VideoStory } from "@/types";

export const SEED_VIDEO_STORIES: VideoStory[] = [
  {
    id: "v1",
    name: "Madhumitha S.",
    role: "Accountant · ₹4.0 LPA",
    track: "Zoho Books & Tally GST",
    videoSrc: "/videos/testimonial-01.mp4",
    quote:
      "Practising real GST filings and Zoho Books ledgers every day gave me complete confidence in my first interview.",
    published: true,
    sortOrder: 1,
  },
  {
    id: "v2",
    name: "Bharath K.",
    role: "Full Stack Developer · ₹5.5 LPA",
    track: "Full Stack & AI",
    videoSrc: "/videos/testimonial-02.mp4",
    quote:
      "After a career gap, daily coding reviews and mock interviews at Srikara helped me land a developer role in Coimbatore.",
    published: true,
    sortOrder: 2,
  },
  {
    id: "v3",
    name: "Raksana M.",
    role: "Accounts Executive · ₹3.5 LPA",
    track: "Accounting & Taxation",
    videoSrc: "/videos/testimonial-03.mp4",
    quote:
      "From resume building to final placement drives, the mentors guided me at every step.",
    published: true,
    sortOrder: 3,
  },
];
