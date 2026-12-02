export const site = {
  name: "Pam",
  brand: "Life Coaching with Pam",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  email: process.env.NEXT_PUBLIC_COACHING_EMAIL?.trim() || undefined,
  title: "Life Coaching with Pam | Life Transitions & Confidence",
  description:
    "One-to-one life coaching with Pam for life transitions, self-confidence, and reconnecting with your strengths.",
};

export const bookingHref = "/contact";
export const bookingLabel = "Let’s talk";
export const aboutCoachingHref = "/about-coaching";

export const navLinks = [
  { href: "/about", label: "Meet Pam" },
  { href: "/services", label: "Coaching" },
  { href: "/process", label: "How it works" },
  { href: aboutCoachingHref, label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: bookingHref, label: "Contact" },
] as const;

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
    text: "If you’ve been second-guessing yourself, we can look at moments when you trusted your judgment and what helped. Together, we can find a small way to draw on those strengths again.",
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

export const faqGroups = [
  {
    id: "getting-started",
    title: "Getting started",
    questions: [
      {
        question: "What can I bring to life coaching?",
        answer: "You might be navigating a change, feeling unsure what to do next, or hoping to trust your decisions more. We can start with whatever feels most important to you right now.",
      },
      {
        question: "Do I need a clear goal before I reach out?",
        answer: "You can start with a situation you’d like to talk through or a sense that something needs to change. Figuring out where to begin can be part of the conversation.",
      },
    ],
  },
  {
    id: "coaching-sessions",
    title: "Coaching sessions",
    questions: [
      {
        question: "What does a session feel like?",
        answer: "Clients have told me it feels like sitting in my living room for a casual conversation. You can bring whatever is on your mind, and we’ll take the conversation at your pace.",
      },
      {
        question: "What does life coaching focus on?",
        answer: "Life coaching focuses on personal goals, strengths, everyday decisions, and practical next steps.",
      },
      {
        question: "What if my priorities change?",
        answer: "Bring up what has changed. We can revisit what you’d like to focus on and decide together what would be useful to talk about next.",
      },
    ],
  },
  {
    id: "scheduling",
    title: "Scheduling and fees",
    questions: [
      {
        question: "Where can I ask about availability, session length, or fees?",
        answer: "Send me a note with the details you’d like to know before you decide whether to get started.",
      },
      {
        question: "What should I include in my first message?",
        answer: "A sentence or two about what brought you here is enough. Include any questions you have, and share as much as you’re comfortable with.",
      },
    ],
  },
];
