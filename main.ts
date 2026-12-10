import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism: deadpan catastrophe — the car got towed WITH the driver still
// sitting in it. Concrete, visual, surprising; no traffic/alarm/cat cliché,
// no explanation, no meta-AI joke. The implausibility IS the joke.
const line = "My car got towed while I was still sitting in it.";

// Guard: the gate refuses anything over 200 characters, so fail loudly here
// instead of shipping an entry the judge never sees.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} chars, gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
