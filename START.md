# Start here

One page for running the Iron Council project: how to start a work session, check progress, and put finished work on the live site.

- **Live site:** https://furkanork.github.io/iron-council/ (built from the `main` branch)
- **Plan and progress:** [TODO.md](TODO.md). Every task, ticked off with a date, plus a log at the bottom.
- **What the site does:** [README.md](README.md)

---

## 1. Start a work session

Open Claude Code on this repository (claude.ai/code, the desktop app or the phone app) and send:

> Read START.md and TODO.md, then continue the plan: do the next unchecked task, test it, tick it off and push to claude/auto-work. Keep going task after task until the usage limit runs out. Write a ⏸ note if you stop mid-task.

That's all a session needs. After a limit reset, send the same message again; the plan remembers where it stopped.

If you set up a **scheduled task** in Claude Code, use the same text as its prompt. It then continues on its own every time it runs.

## 2. See what was done

- **TODO.md** → each finished task has `[x]`, a date, and a line in the **Progress log**.
- **Questions for the owner** (in TODO.md) → a task marked 🔒 waits for your answer. Write your answer right under the question. The next session reads it and goes on.
- **GitHub → Actions tab** → a green ✓ means every test passed for the last push; a red ✗ means something broke (the session that pushed it should fix it).

## 3. Put the work live

Work goes to the `claude/auto-work` branch first, so nothing reaches the live site until you say so. To make it live:

1. Open https://github.com/Furkanork/iron-council/compare/main...claude/auto-work
2. Press **Create pull request**, then **Merge pull request**, then **Confirm merge**.
3. Wait about 1 minute. GitHub rebuilds the site.
4. On your phone, close the app and open it again (or press Ctrl+F5 on a PC) to get the new version.

You can also try it before merging: download the branch (**Code → Download ZIP** on the `claude/auto-work` branch), unzip it, and double-click `start.bat`.

## 4. Help it learn your wording

When a member misreads you, press **✎ Misread me** under the answer and pick what you meant. Every so often, open **Saved → Misread messages → Download list** and give the file to a session ("train on this misreads file"). It becomes a permanent test, and the engine learns it for everyone.

## 5. Run it on your PC

- Double-click `start.bat` (needs Node.js), or run `node serve.js` and open http://localhost:8080.
- Or just open `index.html` in a browser.

---

## For Claude: session checklist

1. `git fetch origin`, then work on `claude/auto-work`. If `main` has commits that `claude/auto-work` lacks, merge `main` in first. Never push to `main`.
2. Read **TODO.md**: the rules at the top, the **Questions for the owner** (answers unlock 🔒 tasks), and any `⏸ in progress` note, which you finish first.
3. Before changing anything, run the baseline so you know what "no regressions" means:
   ```
   node tools/bundle.js            # regenerate js/bundle.js after any js/ change (CI fails on a stale bundle)
   MAX_MISSES=8 VERBOSE=0 node tests/run.js
   node tests/lang.js && node tests/followup.js && node tests/intensity.js && node tests/safety.js && node tests/content.js
   node tests/smoke.js && node tests/full.js      # Playwright; Chromium is preinstalled in the cloud container
   for f in tests/holdout/*.js; do VERBOSE=0 node tests/run.js $f | tail -1; done
   ```
4. Work task by task in the order of TODO.md. After each task: tests green, look at changed pages at phone width (390 px), bump `?v=` in `index.html`/`eval.html` and the cache name in `sw.js` when app files change, tick the task with date and commit, add a Progress-log line, commit, push to `claude/auto-work`.
5. Blind test sets (`tests/holdout/`) are written **before** running them and measured once; after you tune on one, say so in TODO.md, since it's a regression set from then on.
6. Keep going until the usage runs out. If you stop mid-task, leave a `⏸ in progress:` note saying what's done and what's left, and push.
7. Content rules: no quote marked **sourced** without a confirmed source; everything else is written *in the spirit* of the figure; no photos or likenesses of real people; no invented "facts" about real people's lives.
