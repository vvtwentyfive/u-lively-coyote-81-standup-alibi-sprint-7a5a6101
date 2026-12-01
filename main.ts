import { writeFileSync, mkdirSync } from "node:fs";

const entry = "Sorry I missed standup, my smart fridge locked me out of the kitchen until I apologized out loud for calling its milk expired.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
