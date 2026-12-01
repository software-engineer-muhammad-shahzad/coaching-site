export const site = {
  name: "Pam",
  brand: "Life Coaching with Pam",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  email: process.env.NEXT_PUBLIC_COACHING_EMAIL?.trim() || undefined,
  title: "Life Coaching with Pam | Life Transitions & Confidence",
  description:
    "One-to-one life coaching with Pam for navigating change, reconnecting with your strengths, and deciding what comes next.",
};

export const bookingHref = "#contact";
export const bookingLabel = "Let’s talk";

export const navLinks = [
  { href: "#about", label: "Meet Pam" },
  { href: "#services", label: "Coaching" },
  { href: "#process", label: "How it works" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const highlights = [
  "One-to-one life coaching",
  "A strengths-based approach",
];

export const services = [
  {
    title: "Navigating change",
    text: "When life shifts, it can be hard to know what to do first. Make room to sort through what’s changing, what matters now, and what feels like a manageable next step.",
    image: "/images/service-career-photo.webp",
  },
  {
    title: "Rebuilding confidence",
    text: "If you’ve been second-guessing yourself, we can look at the strengths you already use and find ways to bring them into the decisions you’re facing.",
    image: "/images/service-habits-photo.webp",
  },
  {
    title: "Finding your direction",
    text: "If you feel stuck or pulled in several directions, we can name what matters most to you and explore a next step that fits your everyday life.",
    image: "/images/service-clarity-photo.webp",
  },
];

export const steps = [
  {
    title: "Start with a conversation",
    text: "Tell me a little about what brought you here. You can ask questions and get a feel for how we might work together.",
  },
  {
    title: "Choose a focus together",
    text: "We’ll talk through what you want to change and choose something meaningful and manageable to focus on.",
  },
  {
    title: "Try a next step",
    text: "We’ll find a practical step you can try in daily life, then reflect on what you learned and adjust as you go.",
  },
];

export const faqs = [
  {
    question: "What can I bring to life coaching?",
    answer:
      "You might be navigating a change, feeling unsure what to do next, or hoping to trust your decisions more. We can start with whatever feels most important to you right now.",
  },
  {
    question: "What does a session feel like?",
    answer:
      "Clients have described talking with me as an easy conversation in a living room. We’ll make time to talk things through, notice what’s already helping, and decide what you’d like to try next.",
  },
  {
    question: "Do I need a clear goal before I reach out?",
    answer:
      "You can start with a situation you’d like to talk through or a sense that something needs to change. Figuring out where to begin can be part of the conversation.",
  },
  {
    question: "What does life coaching focus on?",
    answer:
      "Life coaching focuses on personal goals, strengths, everyday decisions, and practical next steps. Mental health care is outside the scope of this service.",
  },
];
