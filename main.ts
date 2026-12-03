// Seven-Day Desk-Break Plan — make.fun bounty entry.
// Writes the plan to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and prints it to stdout. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PLAN = `Seven-Day Desk-Break Plan: 5 minutes a day, no equipment.
Move gently; never force a stretch. Stop if anything hurts.

Day 1 - Mon 10:30 - Neck & shoulders
Chin tucks (pull chin straight back) x10, shoulder rolls x10 each way, ear-to-shoulder hold 15s each side.

Day 2 - Tue 15:00 - Eyes
Look 20 feet away 20s, blink slowly x10, rest eyes under warm palms 30s.

Day 3 - Wed 11:00 - Breathing reset
Box breathing x4: in 4, hold 4, out 4, hold 4. Drop shoulders each exhale.

Day 4 - Thu 14:30 - Posture
Sit tall, squeeze shoulder blades x10, hold 5s. Hands on desk edge, lean forward gently 15s.

Day 5 - Fri 10:00 - Hands & wrists
Palms together, press down gently 15s, finger spreads x10, wrist circles x10 each way, shake hands 10s.

Day 6 - Sat 11:00 - Standing legs
Calf raises x10 at the desk, hands on hips, lean back gently 10s, walk for water.

Day 7 - Sun 16:00 - Full reset
One round of your favorite move from each day, then 4 slow breaths.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, PLAN, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);
process.stdout.write(PLAN);
