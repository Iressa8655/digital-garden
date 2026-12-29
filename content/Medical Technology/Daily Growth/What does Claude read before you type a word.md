---
title: "What does Claude read before you type a word?"
date: 2026-12-29
tags: [medicine, clinical-ai, claude-code, coding, daily-growth]
category: Medical Technology
series: "Claude Code for a doctor"
episode: 2
episodes: 8
topic: Claude Code
cover: 291226-cover-tech.png
description: "Every new chat, Claude Code starts from zero, except for one file it reads every time. One line in CLAUDE.md fixed our made-up clinic list in four runs out of four. Episode 2 of 8."
reel: 291226-tech.mp4
ig: https://www.instagram.com/reel/Dhg9LgAPa_r/
---

![[291226-tech.mp4]]

**Claude Code for a doctor · Episode 2 of 8.**

**Short answer: a file called CLAUDE.md. Claude Code reads it at the start of every session, so anything you have had to tell it twice belongs there.**

- **What went wrong without it.** In a new chat, Claude read our made-up clinic dates the wrong way round again, four runs out of four.
- **What one line changed.** With one line about the date format, it got the right list four runs out of four.
- **What to keep in mind.** Every line costs a little attention on every task, so keep the file short.

All the patients on this page are made up.

---

# 1. Every chat starts from zero

You open Claude Code, explain your files, and get a good answer.
Tomorrow you open a new chat, and it knows none of that.
Except for one small file, which it reads every single time.

![[attachments/291226-tech-notes-desk.jpg|600]]

<span style="color:grey">Photo: JESHOOTS.COM via Unsplash, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:White_work_table_with_notes,_smartphone_and_laptop_(Unsplash).jpg), CC0.</span>

---

# 2. Where we left off

In [episode 1](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/How-do-you-know-Claude-got-it-right), we gave Claude Code eight made-up patients and asked who was overdue a blood test.
Our file wrote dates month first, so 03/10/2026 meant 10 March. Claude guessed day first.

![[attachments/291226-tech-d2.png|620]]

<span style="color:grey">Patient A, made up. Our own diagram.</span>

A small check that says pass or fail fixed it in that chat.
But what happens in the next chat?

---

# 3. A new chat, the same mistake

Today we opened new chats with the same file and the same question, and no check in the folder.
We ran it four times, twice with Claude Haiku 5.5 and twice with Claude Sonnet 5.5.
All four gave B, D, F and G, the day-first list.

![[attachments/291226-tech-d3.png|620]]

<span style="color:grey">Real output, list shown on one line. Made-up data.</span>

Each time Claude warned us. In one Sonnet run, its words were "the file doesn't say whether it's day-first or month-first."
That is true. The file can't tell it. Only you know where the data came from.

![[attachments/291226-tech-d4.png|620]]

<span style="color:grey">Claude Sonnet 5.5, our run, 29 December 2026.</span>

---

# 4. What CLAUDE.md is

**CLAUDE.md** is a plain text file that sits in your folder.
Anthropic, the company that makes Claude, puts it this way: <mark>"Claude Code loads CLAUDE.md into every session"</mark> ([Best practices for Claude Code](https://code.claude.com/docs/en/best-practices#:~:text=Claude%20Code%20loads%20CLAUDE.md%20into%20every%20session)).
A **session** is one chat with Claude Code, from the moment you open it.

![[attachments/291226-tech-d5.png|620]]

<span style="color:grey">Our own diagram.</span>

So whatever is in that file, Claude has read it before you type a word.

---

# 5. Our one line

Here is the file we added. It is an example, made up for this page.

![[attachments/291226-tech-d6.png|620]]

<span style="color:grey">Our example CLAUDE.md. Made up.</span>

Then we opened new chats and asked the same question, with no reminder in the request.
All four runs, two with each model, gave A, C, F and H, the month-first list.

![[attachments/291226-tech-d7.png|620]]

<span style="color:grey">Real output, list shown on one line. Made-up data.</span>

In one Sonnet run Claude said so itself: "The script treats the dates as month first, as your CLAUDE.md says."

That is four runs each way on one tiny file, so read it as an example, not as proof.

---

# 6. What belongs in it

Anthropic's guide says the file works best when it holds only what Claude couldn't work out for itself. It names four kinds of line.

![[attachments/291226-tech-d8.png|620]]

<span style="color:grey">Our own diagram of the list in Anthropic's guide.</span>

1. **How to check the work.** The exact command that tests it, like `python check.py` from episode 1.
2. **Places that mislead.** A folder that looks unused but isn't, an old habit new work must not copy.
3. **Decisions that aren't written down.** Our date format is one. Which clinic code list your team uses is another.
4. **Anything you've had to correct twice.** If you've said it twice, write it down once.

---

# 7. Keep it short

Every line costs something. In Anthropic's words, "every line in it takes a little of Claude's attention on every task, whether it's relevant or not."

![[attachments/291226-tech-d9.png|620]]

<span style="color:grey">Our own diagram, quoting Anthropic's guide.</span>

Their advice is to start from what Claude Code makes for you with `/init`, then mostly remove lines. The memory guide, they say, "recommends staying under 200."
If Claude keeps ignoring a line, shouting IMPORTANT at it rarely helps. Either the file has grown too long, or the rule can't have exceptions and needs a stricter tool. That is a later episode.

---

# 8. A piece of mine

Here is a short part of my own CLAUDE.md, a rule about naming things in code.

![[attachments/291226-tech-d10.png|620]]

<span style="color:grey">Two lines from my own file, typed out as text.</span>

Claude reads it before every task, so I don't have to repeat it.

---

# 9. Try it yourself

Put `clinic.csv` from [episode 1](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/How-do-you-know-Claude-got-it-right) in an empty folder, with this file beside it.
Never use real patient data for this. Use made-up rows, as we did.

**CLAUDE.md**

```
# Data
- Dates in clinic.csv are month first (from a US lab system).
  03/10/2026 means 10 March, not 3 October.
```

**What to type into Claude Code**

```
clinic.csv is made-up data. Write overdue.py. It prints the patients whose last blood test was more than 90 days before 28 December 2026, one letter per line. Run it and tell me the answer.
```

To see whether the file loaded, Anthropic suggests running `/context all` in a new session and looking for CLAUDE.md in the list of memory files.

**One thing we noticed.** In a first round we had left episode 1's `check.py` in the folder. Without CLAUDE.md, both Haiku runs found it on their own and got the right list, and the Sonnet run did not. So for the runs above we took `check.py` out, to test the one line alone.

---

# 10. The one thing to remember

![[attachments/291226-tech-d11.png|620]]

<span style="color:grey">Our own diagram.</span>

**Corrected Claude twice? Write it down once, in CLAUDE.md.**

Next episode: skills, the longer instructions Claude reads only when a task needs them.

---

# 11. Sources

- Anthropic. [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices#:~:text=Keep%20CLAUDE.md%20short), section "Keep CLAUDE.md short". Read 26 December 2026.
- Our own runs, 29 December 2026: Claude Code 2.1.352 with Claude Haiku 5.5 and Claude Sonnet 5.5, on made-up data, with our own global settings switched off so only the folder's CLAUDE.md was read.

<span style="color:grey">For learning only, not a tool for patient care. Reel voice: Chatterbox (open-source TTS). Music: "Pamgaea" by Kevin MacLeod (incompetech.com), CC BY 4.0. End photo: Free-Photos, Wikimedia Commons, CC0.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
