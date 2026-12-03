import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my neighbor landed a homemade rocket in my driveway, I helped him plant a flag, and customs made me sign for the moon.";

if (excuse.length < 1 || excuse.length > 199) throw new Error("excuse length out of range");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
