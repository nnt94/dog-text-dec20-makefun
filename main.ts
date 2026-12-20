// The Funniest Text Your Dog Would Send You — make.fun one-liner entry
// "Santa's Cookies Were Hush Money".
// Motif scan of 2,000 field titles (live 10:07 VN 20/12/2026, field
// 3,075, round 1 cutoff 15:11 VN 20/12/2026): the crowded clusters are
// shoe hostage (shoe 119, hostage 78), squirrel (116), cheese (100),
// sock (71), vacuum (65), chicken (59), treats (58), cat (52), mailman
// (49), emergency (47), couch (41), walk (35), bowl (29), rent/lawyer
// (26/22), keys (23) and buried (28). Santa, cookies, google, password,
// alexa, shower and dream appear in zero of the 2,000 titles scanned.
// Ten candidate mechanisms were drafted and counted exactly: Santa's
// cookies as hush money (131), bad/worse/good-news Santa confession
// (129), dog reading the owner's "why does my dog stare at me" search
// over their shoulder (125), shower-concert review (126), dating
// profile cut (120), password-is-my-name bank threat (117), dream hunt
// (116), Alexa ordering 400 tennis balls (113), street-dog group chat
// ranking (112), and the plain Santa confession (132).
// The winner uses the season — it is 20 December — and a fresh premise
// no crowded cluster touches: the dog ate the cookies and milk left
// out for Santa, wagged at the empty plate (the dog-voice tell), knows
// perfectly well that Santa is the owner, and converts that secret
// into blackmail: two plates next year, one of them hush money. The
// confession, the reveal and the payoff land in three short beats,
// one line, well under the 160-character gate.
// Revision pass (20/12/2026): re-read against the crowded clusters and
// kept the line unchanged at 131/160 characters — "wagged at the empty
// plate" is the dog-voice detail no shoe/squirrel/cheese line uses,
// "I know Santa is you" is the reveal, and "one's hush money" is the
// payoff, so no word was cut and no treat/walk/bowl demand was added:
// the blackmail plate is funnier than begging, because the dog is not
// asking, it is invoicing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I ate Santa's cookies, drank his milk, and wagged at the empty plate. I know Santa is you. Two plates next year — one's hush money.";

// Gate: a single line of at most 160 characters.
const LIMIT = 160;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
