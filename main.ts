// Tidecaller — a one-line game pitch writer.
// Writes a four-line pitch (Name, Hook, Core loop, Why replay) to /output/entry.txt.
// The pitch must stay within 120 words / 800 characters and be plain text.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Name: Tidecaller",
  "Hook: You conduct the ocean like an orchestra, and the tide obeys your baton.",
  "Core loop: In the first 30 seconds you raise a wave, catch a drifting boat, and set it gently onto a dock before the swell drops.",
  "Why replay: Each run deals a new coastline, a new storm deck, and new stranded sailors with conflicting wishes, so every tide tells a different rescue story.",
];
const pitch = lines.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${pitch.length} characters)`);
