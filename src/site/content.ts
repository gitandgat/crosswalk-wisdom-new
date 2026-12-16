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
    body:
      "Strength training built around how you move, what hurts and what you want to keep doing for decades. I'm arranging gym space in Ottawa now. Write to me and you'll be first to hear when sessions open.",
    cta: { label: "Ask about training", href: "#contact" },
  },
  {
    title: "Health coaching",
    where: "Online",
    status: "Open now",
    body:
      "Small, steady changes to food, sleep, movement and stress, one at a time, so they actually stick.",
    cta: { label: "Ask about coaching", href: "#contact" },
  },
  {
    title: "Glute Longevity program",
    where: "Online, 6 weeks",
    status: "Applications open",
    body:
      "A six-week strength program for the hips, posture and power you need as you age, with every movement demonstrated.",
    cta: { label: "See the program", href: "/glute" },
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
