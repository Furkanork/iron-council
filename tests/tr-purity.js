// Turkish messages should get Turkish answers, without English sentences mixed in.
// For every member and a spread of Turkish messages (feelings, topics, questions about him, greetings, stories),
// each reply is split into sentences and any sentence that reads as English is counted.
// Usage: node tests/tr-purity.js   (VERBOSE=1 lists the leaks)
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const store = {};
const ctx = { console, performance, localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of require("../tools/bundle.js").sources()) vm.runInContext(fs.readFileSync(path.join(root, "js", f), "utf8"), ctx, { filename: f });
const E = ctx.Engine;
const EN_WORDS = /\b(the|and|you|your|is|are|was|not|what|with|this|that|have|for|it|of|to|do|be|will|can|my|i)\b/gi;
const english = (s) => { const w = s.split(/\s+/).filter(Boolean); if (w.length < 3) return false; const hits = (s.match(EN_WORDS) || []).length; return hits >= 2 && hits / w.length >= 0.2 && !/[çğışöüÇĞİŞÖÜ]/.test(s); };
const MSGS = require("./cases-real-tr.js").map((x) => x[0]).concat([
  "merhaba", "selam", "teşekkür ederim", "sen kimsin", "bir hikaye anlat", "korkun var mı?", "pişman mısın?", "en zor anın neydi?",
  "sınavdan çok korkuyorum", "sınavdan kaldım", "işimden nefret ediyorum", "spora gitmeye üşeniyorum", "kimsem yok, arkadaşlarım beni aramıyor",
  "ne yapacağımı bilmiyorum", "kendime güvenmiyorum", "sevgilim beni terk etti", "babamla kavga ettim", "telefondan kafamı kaldıramıyorum",
]);
const SAMPLES = +(process.env.SAMPLES || 8);
let total = 0, leaks = 0; const per = {}, examples = [];
for (const c of ctx.CHARACTERS) {
  per[c.id] = 0;
  for (const m of MSGS) for (let i = 0; i < SAMPLES; i++) {
    // every situation in turn: plain, asks you back, gentle/hard tone, warm/cold bond, answering his question, heavy
    const CTX = [{}, { canAsk: true }, { tone: "gentle" }, { tone: "hard" }, { bond: "trusted" }, { bond: "cold" }, { answered: true }, { canAsk: true, tone: "gentle" }];
    const r = E.forgeReply(c, m, null, Object.assign({}, CTX[i % CTX.length])); if (r.crisis) continue;
    total++;
    const bad = r.text.split(/(?<=[.!?…])\s+/).filter(english);
    if (bad.length) { leaks++; per[c.id]++; if (examples.length < 400) examples.push(`${c.id} | ${m} | ${bad[0].slice(0, 110)}`); }
  }
}
Object.keys(store).forEach((k) => delete store[k]);
const pct = (100 * leaks / total).toFixed(1);
console.log(`Turkish replies with an English sentence: ${leaks}/${total} (${pct}%)`);
console.log(Object.entries(per).filter(([, n]) => n).map(([k, n]) => `${k}:${n}`).join("  ") || "no member leaks");
if (process.env.VERBOSE) examples.forEach((x) => console.log("  " + x));
const LIMIT = +(process.env.MAX_LEAK_PCT || 1);
if (+pct > LIMIT) { console.log(`✗ more than ${LIMIT}% of Turkish replies contain English`); process.exitCode = 1; } else console.log("tr purity passed");
