import { mkdirSync, writeFileSync } from "node:fs";

// A poem about the last message never sent: typed at 2:14 a.m.,
// revised a hundred times in the head, deleted letter by letter.
// The program writes only the poem to /output/entry.txt.

const poem = `Drafts, 2:14 a.m.

The cursor blinks where your name ends.
I type it again, slower, like pressing
a bruise to see if it still hurts.

Three words. I miss you.
Four, if you count the period —
a small stone I set down
and then pick back up.

Outside, the streetlight hums its one note.
Somewhere a dog dreams, twitching, and runs
toward a yard it will never reach.

I have written this message a hundred times:
in the shower, in line, at red lights —
each version a little braver, a little
less true. The honest one is the shortest.

My thumb hovers over send the way
you hovered once, in my doorway, deciding
whether to stay. You left. I understand.

I delete the words one by one, watching
them go dark, letter by letter, the way
a house goes dark, room by room, at night.

The message stays where I left it: unsent,
one small light left on in an empty room,
waiting for someone who already knows
and will never ask.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
