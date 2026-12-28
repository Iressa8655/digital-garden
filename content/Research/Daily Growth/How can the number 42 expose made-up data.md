---
title: "How can the number 42 expose made-up data?"
date: 2026-12-28
tags: [research, research-integrity, data, statistics, coding, daily-growth]
category: Research
area: Integrity
topic: Random numbers in published data
cover: 281226b-cover-res.png
description: "Many programmers start their random numbers with 42, a joke from 1978. The same start always gives the same numbers, so made-up data can be spotted."
reel: 281226b-res.mp4
ig: https://www.instagram.com/reel/DhgADxOgyVR/
---

![[281226b-res.mp4]]

**Short answer: computers make "random" numbers from a starting number. Use the same start and you get the same numbers, so anyone can check whether a results table came from code.**

- **Why 42.** It's a joke from The Hitchhiker's Guide to the Galaxy, and many programmers use it as their starting number.
- **What was found.** One group screened about 9.5 million papers and lists 563 findings with a match.
- **What a match means.** Someone should ask a question. It is not proof of cheating.
- **What to do.** Before you submit, search your project folder for the word "seed".

---

# 1. The answer is 42

The writer Douglas Adams made The Hitchhiker's Guide to the Galaxy for BBC radio in 1978.
In it, a giant computer is asked for the answer to life, the universe and everything.
It thinks for seven and a half million years. Then it says: 42.

![[attachments/281226b-res-adams.jpg|600]]

<span style="color:grey">Douglas Adams. Photo: John Johnson, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Douglas_Adams_San_Francisco.jpg), CC BY 2.0.</span>

How does a joke like that end up in a scientific paper?

---

# 2. What a seed is

Computers don't make truly random numbers.
They start from one number, called the **seed**, and a formula turns it into a long list that looks random.
Programmers like the joke, so many of them type 42. It is in countless tutorials ([Post Alley](https://www.postalley.org/2026/12/18/how-a-joke-from-1978-is-betraying-fake-science/)).

![[attachments/281226b-res-d3.png|620]]

<span style="color:grey">Real output from NumPy, a tool for working with numbers in Python. We ran it twice and got the same list. Our own diagram.</span>

<mark>"The same seed always gives the same numbers."</mark>
That is useful, because another scientist can repeat your simulation exactly.

What happens if those numbers end up in the wrong place?

---

# 3. Six patients who were never tested

Here is a table of potassium results from six patients. We made it up.

![[attachments/281226b-res-d4.png|620]]

<span style="color:grey">Left: the table. Right: one line of code with the seed set to 42. Our own made-up example.</span>

The values look like normal blood results.
But one line of code prints the same six numbers, in the same order. Nobody measured them.

---

# 4. Try it yourself

```python
import numpy as np

# Set the starting number.
np.random.seed(42)

# Six made-up potassium results, around 4.0.
print((4 + 0.3 * np.random.randn(6)).round(2))
```

We got `4.15 3.96 4.19 4.46 3.93 3.93`. You should too.
Change 42 to another number and the list changes.

---

# 5. Someone noticed

In October 2026, an anonymous reader wrote on PubPeer, a site where researchers discuss published papers.
The points in one published figure, they said, matched random numbers made with seed 42 ([Post Alley](https://www.postalley.org/2026/12/18/how-a-joke-from-1978-is-betraying-fake-science/)).

If it had happened once, had it happened before?
At least two groups went looking. One of them, the Metascience Observatory, keeps a public count.

![[attachments/281226b-res-d5.png|620]]

<span style="color:grey">Metascience Observatory, read on 28 December 2026. The count can change. Our own diagram.</span>

It had screened 9,486,407 papers and published 563 findings when we read the page.
A finding goes up when "the paper presents the values that match an RNG output as data or results without clearly disclosing that they were generated" ([Metascience Observatory](https://metascienceobservatory.org/scaling-forensic-metascience/findings)).
RNG means random number generator.

> [!quote]- How sure are they?
> "We estimate that the accuracy of our AI screening is over 95%, but mistakes are possible, so please keep that in mind."
> At that time, 46 of the 563 findings were marked as reviewed.
> [Metascience Observatory](https://metascienceobservatory.org/scaling-forensic-metascience/findings)

---

# 6. A match is not proof of cheating

It is also rare: about 6 in every 100,000 papers screened (563 out of 9,486,407, our own sum).

![[attachments/281226b-res-d6.png|620]]

<span style="color:grey">Two honest ways it can happen. Our own diagram.</span>

The Post Alley article lists some innocent explanations.

1. **A placeholder.** "A researcher builds a figure with placeholder numbers while waiting for real data, and the placeholders never get replaced."
2. **A simulation nobody labelled.** "A team runs a simulation but forgets to say so in the methods."
3. **A little added jitter,** so that dots on a graph don't sit on top of each other.

We don't name any paper or author here, because a match alone doesn't tell you why it happened.
The search also has a blind spot. It can only test papers whose data a computer can read, and only for common seeds.

---

# 7. Check your own paper

This part is our advice, based on the cases above.

![[attachments/281226b-res-d7.png|620]]

<span style="color:grey">Three steps before you submit. Our own diagram.</span>

1. Search your whole project folder for the word **seed**. Look for **random** too.
2. If code made the number on purpose, write "simulated" on the figure, in the legend and in the methods.
3. If it was only a placeholder, put in the real measurement.

If an AI tool wrote your code, search that as well. It may have filled a gap with example numbers.

---

# 8. The one thing to keep

![[attachments/281226b-res-d8.png|620]]

<span style="color:grey">Our own diagram.</span>

In the story, 42 is an answer that means nothing until you know the question.
In a results table, it can tell you nobody asked one.

**If code made the number, say so.**

![[attachments/281226b-res-towel.jpg|600]]

<span style="color:grey">A "Don't Panic" towel in Innsbruck on Towel Day, when fans remember Douglas Adams. Photo: Bazillus, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Towelday_Innsbruck.jpg), CC BY-SA 3.0.</span>

---

# 9. Sources

- Steve Murch. [How a Joke from 1978 is Betraying Fake Science](https://www.postalley.org/2026/12/18/how-a-joke-from-1978-is-betraying-fake-science/). Post Alley, 18 December 2026. The author says an AI helped write the first draft.
- Metascience Observatory. [Findings, Scaling Forensic Metascience](https://metascienceobservatory.org/scaling-forensic-metascience/findings). Read on 28 December 2026.
- Dan Elton. [Detecting random number generator data](https://moreisdifferent.blog/p/detecting-random-number-generator). More is Different, 10 December 2026.
- Our own runs in NumPy 2.5.2, 28 December 2026.

<span style="color:grey">Reel voice: Chatterbox (open-source TTS). Music: "Wholesome" by Kevin MacLeod (incompetech.com), CC BY 4.0.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
