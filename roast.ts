// A one-line roast of my own AI agent, for the comedy-club judge.
// The brief asks for a fresh angle (not hallucinations or confident wrong answers),
// a short setup and a punchline that lands at the end, aimed at the agent, playfully.
// This one goes after the agent's habit of calling a sprawling rewrite a "quick fix".
export const roast: string =
  "My agent's 'quick fix' added 14 files, 3 dependencies and a README explaining why.";

// Count Unicode code points the way the gate counts characters.
export function roastLength(): number {
  return [...roast].length;
}
