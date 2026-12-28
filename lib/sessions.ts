export type Session = {
  slug: string;
  theme: string;
  title: string;
  hook: string;
  thumbnail: string;
  shorts: string[];
};

export const sessions: Session[] = [
  {
    slug: "i-am-at-peace",
    theme: "Peace",
    title: "I Am at Peace",
    hook: "When the season gets loud, you can still come back to a quiet place inside.",
    thumbnail: "I Am at Peace",
    shorts: [
      "I allow peace to find me here.",
      "I do not have to hurry.",
      "I let the rush of the season pass by me.",
    ],
  },
  {
    slug: "i-am-worthy",
    theme: "Self-Worth",
    title: "I Am Worthy",
    hook: "Your worth is not a score you have to earn before the year ends.",
    thumbnail: "I Am Worthy",
    shorts: [
      "I love myself, just as I am.",
      "I am worthy, without proving a thing.",
      "I am safe to feel what I feel.",
    ],
  },
  {
    slug: "i-meet-money-with-calm",
    theme: "Steady with Money",
    title: "I Meet Money with Calm",
    hook: "You can face money with a steady mind, without rushing or fear.",
    thumbnail: "Steady with Money",
    shorts: [
      "I meet money with a clear mind.",
      "I allow myself to pause before I spend.",
      "I treat what I have with care.",
    ],
  },
  {
    slug: "i-begin-again",
    theme: "Fresh Start",
    title: "I Begin Again",
    hook: "A new year does not ask you to become someone else. It only asks you to begin.",
    thumbnail: "I Begin Again",
    shorts: [
      "I allow myself a fresh start.",
      "I release the year behind me with care.",
      "I begin again, gently.",
    ],
  },
];
