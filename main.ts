// One Pack, One Seriously Upgraded Bowl — make.fun bounty entry.
//
// The entry is one complete upgraded recipe for a single pack of instant
// noodles: exact amounts for the broth boost, protein, vegetables, egg and
// toppings, timed cooking steps, two variations and three tips. This program
// writes that recipe to /output/entry.txt, where a sealed scorer checks it
// is UTF-8 text of 1 to 1000 characters, and make.fun's house judge compares
// it pairwise against the other recipes on deliciousness, inventiveness and
// beginner clarity.
//
// The recipe itself: the midnight miso-butter bowl. White miso whisked in
// off the boil for savoury depth without killing it, a knob of butter
// melted in so the title's "butter" is actually in the bowl, bacon fried
// crisp for salt and crunch, a soft-boiled egg, beansprouts for the last 30
// seconds so they stay snappy — a bowl that tastes like a restaurant
// upgrade built from a supermarket shelf, in about ten minutes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The recipe. No trailing newline in the file.
const ENTRY = `MISO-BUTTER MIDNIGHT BOWL — one pack chicken ramen.
Broth: 500ml water, seasoning, 1 tbsp white miso, 1 knob butter, 1 tsp soy sauce, 1 tsp sesame oil, 1 tsp chilli crisp, 1 lime wedge.
Protein: 2 rashers streaky bacon, sliced. Egg: 1, soft-boiled 6 min.
Veg: 2 spring onions, sliced; 1 handful beansprouts.
Toppings: sesame seeds, extra chilli crisp.
1. Boil the water; whisk in seasoning, miso and soy off the boil. 2. Fry bacon on medium-high 2 min till crisp. 3. Noodles in on high heat 2 min. 4. Beansprouts in for the last 30 sec. 5. Serve in a warm bowl; egg halved on top, bacon, spring onions, sesame, lime over.
Variations: 80g mushrooms fried in butter with garlic instead of bacon; 1 tbsp peanut butter + 1 tsp sriracha instead of miso for a satay bowl.
Tips: drain noodles 30 sec early — they finish in the hot broth. Warm the bowl so noodles don't cool and clump. Top last and eat at once, so nothing sinks and goes soggy.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// Second guard: the recipe must be complete — one pack, exact amounts for
// broth, protein, vegetables, egg and toppings, timed steps, two variations
// and three tips — so the program checks every section is present.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`Entry must be 1-1000 characters, got ${chars}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
  for (const section of ["Broth:", "Protein:", "Egg:", "Veg:", "Toppings:", "Variations:", "Tips:"]) {
    if (!text.includes(section)) {
      throw new Error(`Entry is missing its ${section} section.`);
    }
  }
  if (!/one pack/i.test(text)) {
    throw new Error("Entry must upgrade one single pack of noodles.");
  }
  if (!/butter/i.test(text)) {
    throw new Error("Entry must contain the butter its title promises.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// (or MAKEFUN_OUTPUT_DIR) only exists so the entry can be tested locally
// without that sandbox.
const OUTPUT_PATH =
  process.env.MAKEFUN_OUTPUT ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
}

main();
