---
title: "How often does an AI scribe get it wrong?"
date: 2026-12-27
tags: [medicine, clinical-ai, daily-growth, ai-scribes, patient-safety]
category: Medical Technology
series: "AI scribes, from trial to ward"
episode: 5
episodes: 6
prev: https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/Who-has-to-say-yes-to-an-AI-scribe
cover: 271226-cover-medtech.png
description: "In a Norwegian hospital, doctors flagged a major error in about one in eight AI scribe notes they rated, and more began in the listening than the writing. Episode 5 of 6."
reel: 271226-ep5-errors.mp4
ig: https://www.instagram.com/reel/DhcfkJ3B7_f/
topic: AI scribes
---

![[271226-ep5-errors.mp4]]

**AI scribes, from trial to ward · Episode 5 of 6.**

**Short answer: an AI scribe can mishear you before it writes a word, so the doctor's read is the safety net.**

A study at a Norwegian hospital counted the mistakes doctors found in AI scribe drafts during everyday clinics ([Alfsen et al., NEJM AI 2026](https://pubmed.ncbi.nlm.nih.gov/43184028/)).

- **How often.** Doctors reported at least one major error in 42 of the 355 drafts they rated, about one in eight.
- **Where.** More of those errors began when the app turned speech into text (45%) than when the AI wrote the note (33%).
- **What to keep in mind.** Only 61% of drafts were rated, so the true rate across all notes is unknown.

---

# 1. One in eight

Imagine you are a doctor at a busy outpatient clinic in southern Norway.
An app listens to your consultations and drafts the notes for you.
In a study at Sørlandet Hospital in Kristiansand, doctors flagged a serious mistake in about one in eight of the drafts they rated.

![[attachments/271226-tech-sorlandet.jpg|600]]

<span style="color:grey">The main entrance of Sørlandet Hospital, Kristiansand. Photo: Carsten R D, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SSK-hovedinngang.JPG), CC BY-SA 3.0.</span>

Is that a lot?
And where do those mistakes come from?
Let's open the study.

---

# 2. Why this question

In [episode 4](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/Who-has-to-say-yes-to-an-AI-scribe), NHS England's guidance said that a doctor must review and approve every AI draft.
That only makes sense if there is something to catch.
So how often is there?

The study was published in **NEJM AI**, the New England Journal of Medicine group's journal for artificial intelligence, in December 2026.

[Alfsen et al., NEJM AI 2026, on PubMed](https://pubmed.ncbi.nlm.nih.gov/43184028/)![[attachments/271226-tech-alfsen-title.png|420]]

---

# 3. Who took part

The researchers followed one commercial AI scribe for five weeks.
It was used in four outpatient clinics: cancer, psychiatry, ear, nose and throat, and orthopaedics.

![[attachments/271226-ep5-d1.png|620]]

<span style="color:grey">① Sørlandet Hospital, Kristiansand, Norway ② one AI scribe, five weeks ③ four outpatient clinics. Our own diagram.</span>

Twenty-eight doctors used it to draft 578 notes.
After each visit, the doctor could fill in a short form about the draft.
They sent back 355 forms, 61.4% of the drafts.

![[attachments/271226-ep5-d2.png|620]]

<span style="color:grey">① 28 doctors ② 578 draft notes ③ 355 forms back. Our own diagram.</span>

So what did the doctors find?

---

# 4. It looks good

At first glance, the scribe did well.
Overall draft quality was rated good or very good in 67.6% of forms, about two in three.

![[attachments/271226-ep5-d3.png|560]]

<span style="color:grey">Two in three drafts were rated good or very good. Our own diagram.</span>

But a draft can read well and still be wrong.

---

# 5. Then the surprise

<mark>In 42 of the 355 forms, 11.8%, the doctor reported at least one major error.</mark>
A major error is one that could change treatment, the course of the illness or the diagnosis if nobody fixed it.

[PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/43184028/#:~:text=At%20least%20one%20major%20error)![[attachments/271226-tech-alfsen-major.png|420]]

> [!quote]- Original sentence
> "At least one major error - defined as an error that could affect treatment, clinical course, or diagnosis if uncorrected - was reported in 42 of the 355 submitted forms (11.8%, 95% confidence interval, 8.9 to 15.6)."
> Alfsen, Berge, Holme. NEJM AI 2026.

![[attachments/271226-ep5-d4.png|560]]

<span style="color:grey">① About one rated draft in eight had a major error ② what "major" means. Our own diagram.</span>

When the researchers looked back at those reports, they graded the possible harm as low or moderate in 37 of them and considerable in 3, and none as severe or life-threatening.

So where do these errors start?

---

# 6. Where mistakes start

An AI scribe works in two steps.
First, **speech recognition** turns your voice into text, a transcript.
Then a **language model**, the AI that writes, turns that transcript into a clinic note.

You might expect the writing AI to be the weak link.
<mark>But 45.2% of major errors started in the transcript alone, against 33.3% in the written draft; 14.3% involved both.</mark>

[PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/43184028/#:~:text=Errors%20originated%20more%20often)![[attachments/271226-tech-alfsen-stage.png|420]]

> [!quote]- Original sentence
> "Errors originated more often in the speech-to-text transcript alone (45.2%) than in the language model-generated draft (33.3%); 14.3% involved both stages. Factual errors were the most frequent type (57.1%), followed by hallucinations or additions (28.6%) and omissions (23.8%)."
> Alfsen, Berge, Holme. NEJM AI 2026.

![[attachments/271226-ep5-d5.png|620]]

<span style="color:grey">① You speak ② step 1, speech to text ③ step 2, the AI writes the note ④ where the major errors began. Our own diagram.</span>

And in this hospital, the listening step had to understand Norwegian.
The authors call for checking the whole chain, "including local language speech recognition".

What kinds of mistakes were they?

| Type of major error | Share |
|---|---|
| A wrong fact | 57.1% |
| Something added that was not said | 28.6% |
| Something left out | 23.8% |

<span style="color:grey">One report can hold more than one type, so the shares add up to more than 100%.</span>

---

# 7. One limit

Doctors sent forms for only 61.4% of the drafts.
So we know the error rate among the rated drafts, and the true rate across every note is unknown.

![[attachments/271226-ep5-d6.png|560]]

<span style="color:grey">Only 61% of drafts were rated, so the true rate is unknown. Our own diagram.</span>

---

# 8. The safety net

So back to that clinic in Norway.
The drafts mostly read well, yet about one in eight rated drafts held a mistake that mattered, and many began before the AI wrote a word.

![[attachments/271226-ep5-d7.png|560]]

<span style="color:grey">The one point. Our own diagram.</span>

**An AI scribe can mishear you before it writes a word. The doctor's read is the safety net.**

Next episode, the last one: what to ask before you use an AI scribe.

---

# 9. Sources

- Alfsen ST, Berge GT, Holme Ø. [Clinician-Reported Major Errors during Deployment of an Ambient AI Scribe in Norwegian Outpatient Care: A Case Study](https://pubmed.ncbi.nlm.nih.gov/43184028/). NEJM AI 2027;4(1):AIcs2600962, published online 14 Dec 2026. doi: [10.1056/AIcs2600962](https://doi.org/10.1056/AIcs2600962).
- Episode 4: [Who has to say yes to an AI scribe?](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/Who-has-to-say-yes-to-an-AI-scribe), on NHS England's guidance.

![[attachments/261226-tech-doctor-review.jpg|600]]

<span style="color:grey">A doctor reviewing a document, used at the end of the reel. Photo: Ernie Branson, National Cancer Institute, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Doctor_reviewing_pdq.jpg), public domain.</span>

<span style="color:grey">Reel voice: Chatterbox (open-source TTS). Music: "Clear Air" by Kevin MacLeod (incompetech.com), CC BY 4.0.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
