import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const RECIPE = `Rouge 540 at home, 30 mL extrait (20%). Materials (perfumery suppliers or eBay): ambroxan 10%, ethyl maltol 10% (the sugar-cane sweetness), fir balsam absolute 10%, oakmoss absolute 10%, saffron tincture, jasmine absolute 10%, amberwood, ambergris tincture 3%, cedarwood oil, perfumer's alcohol 95%.
Concentrate, 120 drops (6 mL), base first: ambroxan 34, ethyl maltol 12, fir balsam 10, cedarwood 8, oakmoss 6. Heart: amberwood 20, ambergris 8. Top last: saffron 14, jasmine 8. Swirl, rest the concentrate 2 weeks cool and dark, shaking every few days. Add 24 mL alcohol for 30 mL at 20%, rest 1 more week, filter through a coffee filter into a spray bottle. It has settled when the alcohol sharpness is gone and the saffron reads sweet, not medicinal.
Wear 1-2 sprays on pulse points; it projects hard, so start light. Store away from heat and light; it sweetens over a month. Patch test first, keep alcohol away from flames, blend with ventilation.`;

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error("entry must be 1 to 1000 characters, got " + chars);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  for (const ch of text) {
    const n = ch.codePointAt(0) as number;
    if ((n < 32 && n !== 10) || n === 127) {
      throw new Error("entry holds a control character, code point " + n);
    }
  }
  const required = ["saffron", "amberwood", "drops", "alcohol", "Patch test"];
  for (const word of required) {
    if (!text.includes(word)) {
      throw new Error("entry is missing a required recipe element: " + word);
    }
  }
}

function outputDir(): string {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return isAbsolute(out) ? out : resolve(botDir, out);
}

validate(RECIPE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), RECIPE, "utf8");
console.log("entry.txt written:", [...RECIPE].length, "characters");
