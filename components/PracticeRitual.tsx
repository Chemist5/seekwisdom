const STEPS = [
  {
    title: "Pick one line for the week",
    text: "Choose a single affirmation. Keep it close. Let it be ordinary and true.",
  },
  {
    title: "Listen for ten quiet minutes",
    text: "Sit with one calm session. No rush. No score. Just the line, repeated slowly.",
  },
  {
    title: "Repeat morning and night",
    text: "Say the line once in the morning and once at night. Let the ten-minute session carry into the day.",
  },
];

export function PracticeRitual() {
  return (
    <div className="practice">
      {STEPS.map((step) => (
        <article key={step.title} className="practice-step">
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>
      ))}
    </div>
  );
}
