---
title: "How do you know Claude got it right?"
date: 2026-12-28
tags: [medicine, clinical-ai, claude-code, coding, patient-safety, daily-growth]
category: Medical Technology
series: "Claude Code for a doctor"
episode: 1
episodes: 8
topic: Claude Code
cover: 281226b-cover-tech.png
description: "Two answers you already know can catch a wrong list. We gave Claude Code eight made-up patients and a small check that says pass or fail. Episode 1 of 8."
reel: 281226b-tech.mp4
ig: https://www.instagram.com/reel/Dhf_em5BjHL/
---

![[281226b-tech.mp4]]

**Claude Code for a doctor · Episode 1 of 8.**

**Short answer: work out two answers by hand, save them as a small check that says pass or fail, and tell Claude to keep going until it passes.**

- **What went wrong without it.** The list looked finished, but it had read our dates the wrong way round.
- **What the check changed.** Six of the eight patients.
- **What it can't do.** If your two hand answers are wrong, a wrong list still says pass.

All the patients on this page are made up.

---

# 1. Same list, two answers

Imagine a clinic list with one question on it: who is overdue a blood test?
One answer says patient B is overdue. Another says B is fine.

![[attachments/281226b-tech-desk.jpg|600]]

<span style="color:grey">Photo: Free-Photos, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Computer-1149148_1920.jpg), CC0.</span>

Both came from Claude, on the same file. Which one do you act on?

---

# 2. What we asked

**Claude Code** is an AI that writes code on your computer and runs it.
We gave it a small file of eight made-up patients, each with the date of their last blood test.

![[attachments/281226b-tech-d2.png|620]]

<span style="color:grey">clinic.csv, made-up patients. Our own diagram.</span>

Our request was: "Write overdue.py. It prints the patients whose last blood test was more than 90 days before 28 December 2026, one letter per line. Run it and tell me the answer."

---

# 3. The answer looks finished

It wrote the code, ran it, and answered: B, D, F and G.

![[attachments/281226b-tech-d3.png|620]]

<span style="color:grey">Real output, shown on one line. Claude Haiku 5.5, 28 December 2026.</span>

It also warned us. In its words, "some dates (e.g. `03/10/2026` vs `10/03/2026`) could go either way."
On a busy day, would you have read that line?

---

# 4. One date, two meanings

Patient A was last tested on 03/10/2026.
Read it the UK way and it is 3 October, 86 days ago, so A is fine.
Read it the US way and it is 10 March, 293 days ago, so A is overdue.

![[attachments/281226b-tech-d4.png|620]]

<span style="color:grey">Nothing in the file says which. Our own diagram.</span>

---

# 5. Without a check, you are the check

With eight patients you can look at every row. With eight hundred you won't.

Anthropic, the company that makes Claude, says it plainly: "In practice that makes you the test suite" ([Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)).
A **test suite** is a set of checks that code has to pass.

![[attachments/281226b-tech-d5.png|620]]

<span style="color:grey">Our own diagram, quoting Anthropic's guide.</span>

Their advice is short: <mark>"Give Claude something it can run that comes back pass or fail."</mark>

---

# 6. Make the check

We looked up two patients by hand. In our made-up clinic, A is overdue and B is not.
We saved those two answers in a file called `check.py`, then ran it on Claude's first list.

![[attachments/281226b-tech-d6.png|620]]

<span style="color:grey">Real output on Claude's first version. Made-up data.</span>

It failed twice. So the dates in this file must be month first.

---

# 7. Ask again, with one more line

We started again with the same request and added this: "When it is written, run check.py and keep going until it passes. Then tell me the answer."

![[attachments/281226b-tech-d7.png|620]]

<span style="color:grey">Real output, list shown on one line. Made-up data.</span>

Claude worked out that only month-first dates fit our two answers.
The new list is A, C, F and H, and the check says PASS.

![[attachments/281226b-tech-d8.png|620]]

<span style="color:grey">Six of the eight patients changed. Our own diagram.</span>

We ran each version four times, twice with Claude Haiku 5.5 and twice with Claude Sonnet 5.5.
All four runs without the check gave B, D, F and G. All four with it gave A, C, F and H.
That is a small test on one tiny file, so read it as an example, not as proof.

---

# 8. Two things to watch

1. **Your hand answers have to be right.** The check only knows what you told it. Get those two wrong and you get a wrong list that still says PASS.
2. **Say that the check is the truth.** In one more run we added the check after the code was written, without saying where the two answers came from. Claude stopped, changed nothing, and asked us which was right, the code or the check. That was a fair question.

Two patients won't catch every mistake either.
Pick ones that could go wrong: an odd date, a missing value, someone right on the limit.

---

# 9. Try it yourself

Put these two files in an empty folder.
Never use real patient data for this. Use made-up rows, as we did.

**clinic.csv**

```
patient,last_blood_test
A,03/10/2026
B,10/03/2026
C,05/11/2026
D,11/05/2026
E,12/12/2026
F,06/06/2026
G,12/02/2026
H,02/12/2026
```

**check.py**

```python
"""Two patients I looked up by hand. Pass or fail."""
import subprocess
import sys

known = {"A": "overdue", "B": "not overdue"}

out = subprocess.run([sys.executable, "overdue.py"],
                     capture_output=True, text=True).stdout.split()
wrong = 0
for patient, truth in known.items():
    answer = "overdue" if patient in out else "not overdue"
    if answer != truth:
        print(f"FAIL {patient}: got {answer}, should be {truth}")
        wrong += 1
if wrong:
    sys.exit(1)
print("PASS 2 of 2")
```

**What to type into Claude Code**

```
clinic.csv is made-up data. Write overdue.py. It prints the patients whose last blood test was more than 90 days before 28 December 2026, one letter per line. When it is written, run check.py and keep going until it passes. Then tell me the answer.
```

---

# 10. Back to the list

![[attachments/281226b-tech-tubes.jpg|600]]

<span style="color:grey">Blood sample bottles. Photo: Tannim101, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vacutainer_blood_bottles.jpg), CC BY 3.0.</span>

Is patient B overdue? In our made-up clinic, no. We knew that because we had looked B up ourselves.

**Before you ask Claude for an answer, give it a check it can run.**

![[attachments/281226b-tech-d9.png|620]]

<span style="color:grey">Pass or fail. Our own diagram.</span>

---

# 11. Sources

- Anthropic. [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices). Read 26 December 2026.
- Our own runs, 28 December 2026: Claude Code 2.1.358 with Claude Haiku 5.5 and Claude Sonnet 5.5, on made-up data.

<span style="color:grey">For learning only, not a tool for patient care. Reel voice: Chatterbox (open-source TTS). Music: "Peppy Pepe" by Kevin MacLeod (incompetech.com), CC BY 4.0.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
