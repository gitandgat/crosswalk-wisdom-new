// All facts on the personal brand site live here, so they are easy to check and edit.
// Keep every line true: no invented reviews, client numbers or results.

export const images = {
  // Not used on the draft pages: Sahawat's own photo goes where PhotoPlaceholder stands.
  crossingGuard: { src: "/site/crossing-guard.jpg", alt: "A crossing guard in an orange vest holding a stop sign at a crosswalk" },
  crossing: { src: "/site/crossing.jpg", alt: "A person walking across a city crosswalk at sunset" },
  workspace: { src: "/site/workspace.jpg", alt: "A laptop on a wooden desk in front of a pinboard" },
};

export const person = {
  name: "Sahawat Nilwatcharamanee",
  shortName: "Sahawat",
  role: "Personal trainer and health coach",
  place: "Ottawa, Canada",
  email: "sahawat@crosswalkwisdom.com",
};

export const credentials = [
  "MD-trained (medical degree, not practising medicine)",
  "NASM Certified Personal Trainer",
  "IIN Health Coach",
  "Standard First Aid, CPR and AED",
  "Health promotion bridge program, LEF (starting January 2027)",
];

export const offers = [
  {
    title: "In-person personal training",
    where: "Ottawa",
    status: "Setting up now",
    image: { src: "/site/training.jpg", alt: "A man doing a barbell squat in a gym" },
    body:
      "Strength training built around how you move, what hurts and what you want to keep doing for decades. I'm arranging gym space in Ottawa now. Write to me and you'll be first to hear when sessions open.",
    cta: { label: "Ask about training", href: "/contact" },
  },
  {
    title: "Health coaching",
    where: "Online",
    status: "Open now",
    image: { src: "/site/coaching.jpg", alt: "A person sitting quietly on a mountain top at sunset" },
    body:
      "Small, steady changes to food, sleep, movement and stress, one at a time, so they actually stick.",
    cta: { label: "Ask about coaching", href: "/contact" },
  },
  {
    title: "Glute Longevity program",
    where: "Online, 6 weeks",
    status: "Applications open",
    image: { src: "/site/crossing.jpg", alt: "A person walking across a city crosswalk at sunset" },
    body:
      "A six-week strength program for the hips, posture and power you need as you age, with every movement demonstrated.",
    cta: { label: "See the program", href: "/glute" },
  },
];

export type Project = {
  name: string;
  kind: string;
  summary: string;
  details: string[];
  built: string;
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    name: "MoveAssess",
    kind: "Movement assessment tool",
    summary:
      "An interactive 3D viewer that shows what a posture problem looks like in the body. Pick a test result and a skeleton takes the pose, with overactive muscles in red and lengthened ones in blue.",
    details: [
      "23 assessment scenarios, from the overhead squat to single-leg and push and pull tests",
      "Click any highlighted muscle for notes and a step-by-step corrective plan",
      "Based on the NASM corrective exercise approach",
    ],
    built: "Next.js, React Three Fiber, tested with Vitest and Playwright",
  },
  {
    name: "Glute Longevity client app",
    kind: "Coaching app",
    summary:
      "The app behind my glute program. Clients sign in to follow their program and log progress, and I see each client's progress and keep notes so the coaching stays personal.",
    details: [
      "Separate views for clients and for me as the trainer",
      "Progress tracking with notes and photos",
      "Installs on a phone like an app",
    ],
    built: "React, Supabase",
    link: { label: "See the program", href: "/glute" },
  },
];

// Posts from src/data/posts.ts shown on the Writing page, in this order.
// Posts that quote figures nobody has checked yet stay hidden until they are verified:
// training-for-the-marginal-decade, longevity-mindset.
export const featuredPostSlugs = [
  "burnout-habits-stop",
  "everyone-elses-safe-place",
  "dream-big-do-nothing-neuroscience",
];
