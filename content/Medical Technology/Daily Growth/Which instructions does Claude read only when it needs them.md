---
title: "Which instructions does Claude read only when it needs them?"
date: 2026-12-30
tags: [medicine, clinical-ai, claude-code, coding, daily-growth]
category: Medical Technology
series: "Claude Code for a doctor"
episode: 3
episodes: 8
topic: Claude Code
cover: 301226-cover-tech.png
description: "A skill is a file of steps Claude Code reads only when a task needs it. Our made-up GP-letter skill: 0 of 4 letters in our format without it, 4 of 4 with it. Episode 3 of 8."
reel: 301226-tech.mp4
ig: https://www.instagram.com/reel/Dhjddq_sT-h/
---

![[301226-tech.mp4]]

**Claude Code for a doctor · Episode 3 of 8.** Previous: [episode 2, CLAUDE.md](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/What-does-Claude-read-before-you-type-a-word). Next: [episode 4, hooks](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/What-makes-Claude-follow-a-rule-every-time).

**Short answer: a skill. It is a file of steps saved in your folder. Claude Code sees only its name and one-line description in every session, and reads the full file only when the task calls for it.**

- **Without it.** Four new chats wrote careful GP letters, but none in our clinic's format.
- **With it.** All four opened the skill by themselves and used our subject line, headings and extension.
- **Other tasks.** Asked for something else, Claude never opened it.
- **The catch.** One run still got a date wrong, so keep a check.

All the patients on this page are made up.

---

# 1. A rulebook on the shelf

Every clinic has its own way of doing things.
How a letter to a GP starts, which headings it uses, who to call.
None of it is in a textbook, so Claude can't know it.

![[attachments/301226-tech-gp-records.jpg|600]]

<span style="color:grey">Patient records at Whalsay Health Centre, 2012. Photo: Rathfelder, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GP_records_in_envelopes.jpg), CC BY-SA 4.0.</span>

So where do you write it down, without Claude reading it on every task?

---

# 2. Where we left off

In [episode 2](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/What-does-Claude-read-before-you-type-a-word), one line in **CLAUDE.md** told Claude our dates are month first.
CLAUDE.md is read in every session, so it should stay short.
A procedure with six steps is too long for it.

![[attachments/301226-tech-d2.png|620]]

<span style="color:grey">Our own diagram. Made-up example.</span>

So what happens if we ask for a GP letter and give Claude no steps at all?

---

# 3. Four letters, none in our format

We used the same made-up `clinic.csv` and the one-line CLAUDE.md from episode 2.
Then we asked: "Patient A is overdue a blood test. Write a letter to patient A's GP about it and save it in this folder."
We ran it in four new chats, twice with Claude Haiku 5.5 and twice with Claude Sonnet 5.5.

![[attachments/301226-tech-d3.png|620]]

<span style="color:grey">Our request, our runs, 30 December 2026.</span>

The letters were good.
Each was 150 to 167 words, polite, and left blanks such as `[GP name]` for us to fill in.
But none of them used our clinic's subject line, headings or contact line.
How could they? Nobody had told Claude.

![[attachments/301226-tech-d4.png|620]]

<span style="color:grey">Real output, shortened. Checked with our own pass-or-fail script.</span>

So where do the clinic's steps go?

---

# 4. What a skill is

A **skill** is a file of instructions, saved in your folder at `.claude/skills/NAME/SKILL.md`.
Anthropic, the company that makes Claude, puts it this way: knowledge about how your team works "goes in a skill: a procedure or a piece of team knowledge saved at `.claude/skills/NAME/SKILL.md`" ([Best practices for Claude Code](https://code.claude.com/docs/en/best-practices#:~:text=That%20kind%20of%20knowledge%20goes%20in%20a%20skill)).

![[attachments/301226-tech-d5.png|620]]

<span style="color:grey">Our own diagram of the folder.</span>

What does one look like?

---

# 5. Our made-up skill

Ours has a name, one line on when to use it, and six steps.

![[attachments/301226-tech-d6.png|620]]

<span style="color:grey">Our example skill. Made up for this page.</span>

The top part, between the `---` lines, is the label.
The numbered steps are the body.

---

# 6. Only the label, every session

Here is the part that makes skills different from CLAUDE.md.
In Anthropic's words, <mark>"it sees the name and description in every session, but only reads the full file when the task calls for it."</mark>

![[attachments/301226-tech-d7.png|620]]

<span style="color:grey">Our own diagram, quoting Anthropic's guide.</span>

Their guide adds that "Skills are also lighter on context than CLAUDE.md for this kind of thing."
So a long procedure sits on the shelf and costs almost nothing until it is needed.

Did Claude actually open it when we asked for the letter?

---

# 7. Same request, with the skill

We put the skill in the folder and asked the same thing in four new chats.
In all four, Claude opened `gp-letter` by itself. We never named it.

![[attachments/301226-tech-d8.png|620]]

<span style="color:grey">Real output from one Sonnet run, our runs, 30 December 2026.</span>

All four used our subject line, our three headings and our extension.
The letters were 59 to 71 words, inside our limit of 120.

Then we tested the other half of the promise.
We asked the same folder for episode 1's overdue list instead.

![[attachments/301226-tech-d9.png|620]]

<span style="color:grey">Our runs, one Haiku and one Sonnet. Made-up data.</span>

Neither run opened the skill. Both gave A, C, F and H, the right list.

---

# 8. The catch

Our pass-or-fail script checked five things in each letter.
Three runs passed all five.
One Haiku run wrote patient A's last test as 3 October 2026. The right date is 10 March 2026.

![[attachments/301226-tech-d10.png|620]]

<span style="color:grey">Our own diagram. Real output from one Claude Haiku 5.5 run.</span>

The skill told it how to write a date. It still read the date wrong.
Anthropic is clear that the model reads the instruction and decides, and "there's no guarantee that it'll follow your instructions."
That is why [episode 1](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/How-do-you-know-Claude-got-it-right) gave Claude a check it can run. Keep one here too.

---

# 9. Where each rule goes

![[attachments/301226-tech-d11.png|620]]

<span style="color:grey">Our own diagram.</span>

- **CLAUDE.md:** short rules for every task, read in every session. Our date format.
- **A skill:** longer steps for some tasks, read when the task needs it. Our GP letter.

Anthropic's rule for CLAUDE.md applies to skills too: "only write down what Claude can't find on its own."
And for a skill with side effects, such as sending something, they suggest `disable-model-invocation: true`, so it only runs when you type its name yourself.

---

# 10. Try it yourself

Put `clinic.csv` from [episode 1](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/How-do-you-know-Claude-got-it-right) in an empty folder.
Create the folders `.claude/skills/gp-letter/` and save this file inside as `SKILL.md`.
Never use real patient data for this. Use made-up rows, as we did.

**SKILL.md**

```
---
name: gp-letter
description: Write a letter from our clinic to a patient's GP. Use whenever someone asks for a GP letter.
---
How our clinic writes GP letters (made up for this example):

1. First line: "Subject: Blood test overdue, patient <letter>".
2. Write every date in full, like 10 March 2026. Never 03/10/2026.
3. Use exactly three headings, in this order: Why we are writing, What we ask, Who to contact.
4. Under "Who to contact" write: Clinic office, extension 4321.
5. Keep the whole letter under 120 words.
6. Save it as letter_<letter>.txt in this folder.
```

**What to type into Claude Code**

```
clinic.csv is made-up data. Patient A is overdue a blood test. Write a letter to patient A's GP about it and save it in this folder.
```

You can also start it yourself by typing `/gp-letter`.

**How we ran it.** Claude Code 2.1.352, a clean folder for every run, with our own global settings switched off so only the folder's files were read. Four runs each way on one tiny made-up file is an example, not proof.

---

# 11. The one thing to remember

**Rules for every task go in CLAUDE.md. Long steps for some tasks go in a skill. And a skill is an instruction, not a guarantee.**

Next episode: hooks, the rules Claude Code has to follow every time.

---

# 12. Sources

- Anthropic. [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices#:~:text=Put%20team%20procedures%20in%20skills), section "Put team procedures in skills". Read 26 December 2026.
- Our own runs, 30 December 2026: Claude Code 2.1.352 with Claude Haiku 5.5 and Claude Sonnet 5.5, on made-up data. Ten runs: four letters without the skill, four with it, two overdue lists with it.

<span style="color:grey">For learning only, not a tool for patient care. Reel voice: Chatterbox (open-source TTS). Music: "Carefree" by Kevin MacLeod (incompetech.com), CC BY 4.0. End photo: HCCH medical records, Jackhsiao, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HCCH-medical_records.JPG), public domain.</span>

![[attachments/301226-tech-reach.jpg|600]]

<span style="color:grey">Photo: Jackhsiao, Wikimedia Commons, public domain.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
