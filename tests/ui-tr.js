/*
 * The interface in Türkçe (task 4.1): every page is opened with the interface set to Türkçe, with some data in it
 * (an oath to judge, today's oath, a campaign, a journal entry, a saved chat, a weekly review, Forge lines, a misread),
 * and every visible text and label outside what you wrote or what the members say is checked: anything that still
 * reads as English is listed.
 *   node tests/ui-tr.js            check (fails if English is left)
 *   EXTRACT=1 node tests/ui-tr.js  list every interface string as it is in English (to write js/ui-tr.js)
 * Needs playwright, like smoke.js.
 */
const path = require("path");
let chromium;
try { ({ chromium } = require("playwright")); } catch (e) { console.error("playwright is not installed"); process.exit(2); }
const BASE = process.env.BASE || "file://" + path.resolve(__dirname, "..", "index.html");
const EXTRACT = !!process.env.EXTRACT;

const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const seed = (lang) => ({
  "ironcouncil.settings": JSON.stringify(lang ? { ui: lang } : {}),
  "ironcouncil.profile": JSON.stringify({ name: "Deniz", goal: "pass the exam" }),
  "ironcouncil.oaths": JSON.stringify([
    { date: day(-3), id: "rumi", text: "walk an hour", status: "kept", reply: "x", verdict: "y" },
    { date: day(-2), id: "tesla", text: "read 20 pages", status: "broken", reply: "x", verdict: "y" },
    { date: day(-1), id: "musashi", text: "train for an hour", status: "pending", reply: "x" },
    { date: day(0), id: "napoleon", text: "study two hours", status: "pending", reply: "x", campaign: "way", day: 1 }]),
  "ironcouncil.campaign": JSON.stringify({ id: "way", started: day(0), done: [], focus: "chemistry" }),
  "ironcouncil.campaigns.done": JSON.stringify([{ id: "way", kept: 11, finished: day(-30) }]),
  "ironcouncil.journal": JSON.stringify([{ at: new Date().toISOString(), who: "marcus", text: "Today I was tired.", reply: "Rest." }]),
  "ironcouncil.saved": JSON.stringify([{ sid: "s1", kind: "chat", ids: ["rumi"], title: "I feel lost", date: new Date().toISOString(), messages: [{ who: "You", text: "I feel lost" }, { who: "Mevlana Rumi", text: "Come." }] },
    { sid: "s2", kind: "council", ids: ["rumi", "tesla"], title: "Should I?", date: new Date().toISOString(), messages: [{ who: "You", text: "Should I?" }, { who: "Mevlana Rumi", text: "Yes." }] }]),
  "ironcouncil.weekly": JSON.stringify([{ at: new Date().toISOString(), who: "marcus", from: day(-6), to: day(0), text: "A week." }]),
  "ironcouncil.moods": JSON.stringify({ [day(0)]: { tired: 2, afraid: 1 }, [day(-1)]: { angry: 1 } }),
  "ironcouncil.forge.napoleon": JSON.stringify({ beliefs: ["Speed wins."], examples: [{ q: "I skipped", a: "Go." }], lines: { tired: ["Rest."], "topic:work": ["Work."], "about:fear": ["None."], "opinion:tesla": ["Clever."] } }),
  "ironcouncil.misreads": JSON.stringify([{ q: "my cat died", got: { mood: "general", topic: null }, want: { mood: "lost", topic: "grief" } }]),
  "ironcouncil.chat.napoleon": JSON.stringify([{ role: "user", content: "I'm exhausted" }, { role: "char", content: "Rest.", q: "I'm exhausted", mood: "tired", feel: "tired", topic: "work", read: "exhaustion · work · asks you" }, { role: "user", content: "my boss" }, { role: "char", content: "Fight.", q: "my boss", feel: "angry", topic: "work", read: "anger · work", fixing: true }]),
  "ironcouncil.seen.napoleon": day(0),
  "ironcouncil.bond.napoleon": JSON.stringify({ score: 6, day: day(0), shown: "respect" }),
});
const ROUTES = ["#/", "#/c/napoleon", "#/c/joan", "#/council", "#/council?debate", "#/forge/napoleon", "#/oath", "#/journal", "#/campaign/way", "#/campaign/standard",
  "#/saved", "#/saved/s1", "#/saved/s2", "#/mood", "#/weekly", "#/search?lost", "#/settings", "#/about"];
const EN = /\b(the|and|you|your|is|are|was|not|what|with|this|that|have|for|it|of|to|do|be|will|can|my|day|days|kept|broken|save|delete|download|oath|oaths|back|about|all|no|one|who|how)\b/i;
// the name "The Iron Council" is kept as it is; a campaign's title is content (task 1.12)
const looksEnglish = (s) => { s = s.replace(/The Iron Council/g, ""); return /[a-z]{2,}/i.test(s) && EN.test(s) && !/[çğışöüÇĞİŞÖÜ]/.test(s); };

(async () => {
  const browser = await chromium.launch();
  const found = new Map(); let errors = [];
  for (const r of ROUTES) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: "en-GB" });
    const page = await ctx.newPage(); page.on("pageerror", (e) => { if (!/ServiceWorker/.test(String(e))) errors.push(r + ": " + e); });
    const lang = EXTRACT ? "en" : "tr";
    await page.addInitScript((data) => { if (!sessionStorage.getItem("seeded")) { for (const [k, v] of Object.entries(data)) localStorage.setItem(k, v); sessionStorage.setItem("seeded", "1"); } }, seed(lang));
    const [hash, extra] = r.split("?");
    if (extra === "debate") await page.addInitScript(() => localStorage.setItem("ironcouncil.councilMode", "debate"));
    await page.goto(BASE + hash); await page.waitForTimeout(300);
    if (hash === "#/council") {
      await page.fill("#cq", extra === "debate" ? "Should I quit my job?" : "I'm afraid of the exam");
      await page.click("#cs"); await page.waitForTimeout(extra === "debate" ? 6000 : 2500);
      if (!extra) { const b = await page.$("#argue"); if (b) { await b.click(); await page.waitForTimeout(2500); } }
    }
    if (hash === "#/search") { await page.fill("#sq", extra); await page.waitForTimeout(500); }
    const items = await page.evaluate(() => {
      const NO = ".body, .msg.user, .entry-text, blockquote, .sres span, .saved b, .mislist q, [id^='a-'], .no-tr, textarea, script, style, .quote q, .quote small";
      const out = [];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) { const el = n.parentElement; if (!el || el.closest(NO) || !n.nodeValue.trim()) continue; if (el.closest("select") && !el.closest("option, optgroup")) continue; out.push(n.nodeValue.trim()); }
      for (const el of document.querySelectorAll("[placeholder],[aria-label],[title],optgroup[label]")) { if (el.closest(NO.replace(", textarea", ""))) continue; for (const a of ["placeholder", "aria-label", "title", "label"]) if (el.getAttribute(a)) out.push(el.getAttribute(a)); }
      out.push(document.title);
      // content that has its own Turkish (task 1.12): campaigns and bios
      for (const el of document.querySelectorAll(".camp h4, .camp p, ul.rules li, .dt, .dw, .campaign .msg.char .body, h2.section-title.no-tr, p.sub.no-tr, p.bio")) out.push(el.textContent.trim());
      return out;
    });
    for (const s of items) if (!found.has(s)) found.set(s, r);
    await ctx.close();
  }
  // what you do in Türkçe: a feeling chip is answered in Turkish, its bubble and the toasts are Turkish
  const acts = [];
  if (!EXTRACT) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage(); page.on("pageerror", (e) => { if (!/ServiceWorker/.test(String(e))) errors.push("chat: " + e); });
    await page.addInitScript(() => { if (!sessionStorage.getItem("seeded")) { localStorage.setItem("ironcouncil.settings", JSON.stringify({ ui: "tr" })); sessionStorage.setItem("seeded", "1"); } });
    await page.goto(BASE + "#/c/marcus"); await page.waitForTimeout(300);
    const chip = page.locator("#moods .chip").first(); const chipText = (await chip.textContent()).trim();
    await chip.click(); await page.waitForTimeout(2500);
    const user = (await page.locator(".msg.user").last().textContent()).trim(), reply = (await page.locator(".msg .body").last().textContent()).trim();
    const tr = /[çğışöüÇĞİŞÖÜ]/;
    if (!tr.test(chipText)) acts.push("feeling chip not in Turkish: " + chipText);
    if (!tr.test(user)) acts.push("your bubble not in Turkish: " + user);
    if (!tr.test(reply)) acts.push("feeling chip answered in English: " + reply.slice(0, 80));
    await page.click("#saveChat"); await page.waitForTimeout(400);
    const toast = (await page.locator(".toast").last().textContent().catch(() => "")).trim();
    if (!/kaydedildi/i.test(toast)) acts.push("toast not in Turkish: " + toast);
    // a Turkish debate: every opening, answer and verdict in Turkish
    await page.evaluate(() => localStorage.setItem("ironcouncil.councilMode", "debate"));
    await page.goto(BASE + "#/council"); await page.waitForTimeout(300);
    await page.fill("#cq", "İşimi bırakıp kendi işimi kurmalı mıyım?"); await page.click("#cs"); await page.waitForTimeout(9000);
    const EN_SENT = (x) => { const w = x.split(/\s+/).filter(Boolean); const h = (x.match(/\b(the|and|you|your|is|are|was|not|what|with|this|that|have|for|it|of|to|do|be|will|can|my|i)\b/gi) || []).length; return w.length >= 3 && h >= 2 && h / w.length >= 0.2 && !tr.test(x); };
    const debateEn = await page.$$eval("#ans [id^=a-], #ans .tally p", (els) => els.map((e) => e.textContent.trim()));
    for (const b of debateEn) for (const sent of b.split(/(?<=[.!?…])\s+/)) if (EN_SENT(sent)) acts.push("debate answer in English: " + sent.slice(0, 80));
    if (debateEn.length < 4) acts.push("debate gave " + debateEn.length + " answers");
    // swear an oath in Turkish: his reply is Turkish
    await page.goto(BASE + "#/oath"); await page.waitForTimeout(300);
    const free = await page.$("#oText");
    if (free) { await page.fill("#oText", "iki saat telefonsuz kimya çalışacağım"); await page.click("#swear"); await page.waitForTimeout(500);
      const oathReply = await page.$$eval(".msg.char .body", (els) => els.map((e) => e.textContent.trim()).join(" "));
      if (!tr.test(oathReply) || oathReply.split(/(?<=[.!?…])\s+/).some(EN_SENT)) acts.push("oath reply not Turkish: " + oathReply.slice(0, 80)); }
    await page.goto(BASE + "#/settings"); await page.waitForTimeout(300);
    if ((await page.getAttribute("html", "lang")) !== "tr") acts.push("<html lang> is not tr");
    await ctx.close();
  }
  for (const a of acts) errors.push(a);
  await browser.close();
  if (EXTRACT || process.env.DUMP) { for (const [s, r] of found) console.log(JSON.stringify(s) + "\t" + r); return; }
  // Names of members, their titles, regions and ideas are content; the check is for interface text.
  const left = [...found].filter(([s]) => looksEnglish(s));
  for (const [s, r] of left) console.log(`  ✗ ${r}  ${JSON.stringify(s).slice(0, 140)}`);
  if (errors.length) console.log("page errors:\n  " + errors.join("\n  "));
  console.log(`${found.size} interface strings checked, ${left.length} still in English, ${errors.length} page error(s)`);
  process.exit(left.length || errors.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
