export type WatchItem = {
  id: string;
  title: string;
  line: string;
  kind: "Talk" | "Seek Wisdom";
};

export const watchItems: WatchItem[] = [
  {
    id: "talk-discipline",
    title: "A talk on daily discipline",
    line: "A future watch room pick. Official link coming soon.",
    kind: "Talk",
  },
  {
    id: "talk-purpose",
    title: "A talk on purpose and work",
    line: "A future watch room pick. Official link coming soon.",
    kind: "Talk",
  },
  {
    id: "talk-calm",
    title: "A talk on a calm mind",
    line: "A future watch room pick. Official link coming soon.",
    kind: "Talk",
  },
  {
    id: "sw-morning",
    title: "Seek Wisdom morning film",
    line: "Our own short film for the daily card. Coming soon.",
    kind: "Seek Wisdom",
  },
  {
    id: "sw-practice",
    title: "How to use the deck",
    line: "A quiet walkthrough of the morning practice. Coming soon.",
    kind: "Seek Wisdom",
  },
];
