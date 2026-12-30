export type Track = {
  id: string;
  title: string;
  line: string;
  length: string;
};

export const successTracks: Track[] = [
  {
    id: "success-morning",
    title: "Morning success",
    line: "A steady start for the work ahead.",
    length: "Coming soon",
  },
  {
    id: "success-focus",
    title: "Clear focus",
    line: "One task. Full attention.",
    length: "Coming soon",
  },
  {
    id: "success-courage",
    title: "Brave steps",
    line: "Show up before you feel ready.",
    length: "Coming soon",
  },
];

export const calmTracks: Track[] = [
  {
    id: "calm-breath",
    title: "Slow breath",
    line: "Let the rush pass through you.",
    length: "Coming soon",
  },
  {
    id: "calm-evening",
    title: "Evening quiet",
    line: "Set the day down.",
    length: "Coming soon",
  },
  {
    id: "calm-rest",
    title: "Rest is allowed",
    line: "You can pause before everything is done.",
    length: "Coming soon",
  },
];
