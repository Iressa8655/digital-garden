---
title: "What should you ask before using an AI scribe?"
date: 2026-12-28
tags: [medicine, clinical-ai, ai-scribes, patient-safety, nhs, daily-growth]
category: Medical Technology
series: "AI scribes, from trial to ward"
episode: 6
episodes: 6
prev: https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/How-often-does-an-AI-scribe-get-it-wrong
topic: AI scribes
cover: 271226b-cover-tech.png
description: "NHS England has a list of questions to ask before switching on an AI scribe. Three of them catch the mistakes a tidy note hides. Episode 6 of 6."
reel: 271226b-tech.mp4
ig: https://www.instagram.com/reel/DhdGQZkTXFx/
---

![[271226b-tech.mp4]]

**AI scribes, from trial to ward · Episode 6 of 6.**

**Short answer: ask what it heard, whether you can change it, and what it keeps.**

- **What it heard.** In a Norwegian hospital study, 45% of serious mistakes began in the transcript alone.
- **Whether you can change it.** A misheard word has to be fixable where it started.
- **What it keeps.** Your voice, the transcript and the note are separate records, and each can be kept for a different time.

---

# 1. The note looks perfect

Imagine you are at your GP.
A small app on the desk listens while you talk, and a neat note appears on the screen.
It reads well. Your doctor glances at it and signs.

![[attachments/261226-tech-gp-desk.jpg|600]]

<span style="color:grey">A doctor taking notes during a consultation. Photo: Shixart1985, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Doctor_working_in_her_office_while_using_a_computer_and_taking_notes_during_a_consultation_with_a_patient.jpg), CC BY 2.0.</span>

Would anyone know if it had misheard you?

---

# 2. Three steps, and we read only the last

An **AI scribe** is an app that listens to an appointment and drafts the clinical note.
It works in three steps: it listens, it turns speech into text, and it writes the note from that text.
The text in the middle is called the **transcript**.

![[attachments/271226b-tech-d2.png|620]]

<span style="color:grey">① It listens ② it writes a transcript ③ it drafts the note. Our own diagram.</span>

The note is the part everyone sees.
So where do the serious mistakes begin?

---

# 3. The mistake starts earlier

In [episode 5](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/How-often-does-an-AI-scribe-get-it-wrong) we opened a study from Sørlandet Hospital in Norway.
<mark>There, 45% of the major errors began in the transcript alone, and 33% in the written draft.</mark>

![[attachments/271226b-tech-d3.png|620]]

<span style="color:grey">Alfsen et al., NEJM AI 2026. Our own diagram.</span>

> [!quote]- Original sentence
> "Errors originated more often in the speech-to-text transcript alone (45.2%) than in the language model-generated draft (33.3%); 14.3% involved both stages."
> [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/43184028/#:~:text=Errors%20originated%20more%20often)

A tidy note can sit on top of a misheard sentence.
So the first question is about the step nobody looks at.

---

# 4. Question 1: what did it hear?

NHS England's guidance on these products has a box of questions for clinics to put to a supplier.
One of them is plain: "can the user review the transcript?" ([NHS England, Box 1](https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings/#:~:text=review%20the%20transcript)).
Another asks whether that is still possible "once processing and downstream outputs are complete", which means after the note is done.

![[attachments/271226b-tech-d4.png|620]]

<span style="color:grey">Question 1. Our own diagram.</span>

If the answer is no, a doctor who doubts a line in the note has nothing to check it against.
Suppose the answer is yes, and there is a mistake in it. What then?

---

# 5. Question 2: can I change it?

Imagine you say "fifty milligrams" and the app hears "fifteen".
Someone has to be able to correct that word.

![[attachments/271226b-tech-d5.png|620]]

<span style="color:grey">A made-up example. Our own diagram.</span>

The guidance asks whether users can "make updates to the transcript to fix errors", and whether they control the final note, "for example, through templating, direct editing, or editing via a conversational interface" ([NHS England, Box 1](https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings/#:~:text=make%20updates%20to%20the%20transcript)).

Now the note is right. What happens to the recording?

---

# 6. Question 3: what does it keep?

One appointment leaves several records: your voice, the transcript, and the note.

![[attachments/271226b-tech-d6.png|620]]

<span style="color:grey">Each record can have its own time limit. Our own diagram.</span>

The guidance asks "how long is each type of data kept", naming the audio, the transcripts and the final outputs, and "where is data being accessed from, shared and stored" ([NHS England, Box 1](https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings/#:~:text=how%20long%20is%20each%20type%20of%20data%20kept)).

A clinic that only asks "is it secure?" gets one answer for three different things.

---

# 7. If you are the patient

You can ask too.
The guidance tells clinics to explain how the information will be used "before the processing takes place, giving them the chance to object" ([NHS England](https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings/#:~:text=giving%20them%20the%20chance%20to%20object)).
That includes telling you what is being recorded, and who will use the output.

![[attachments/271226b-tech-d7.png|620]]

<span style="color:grey">What a patient can expect to be told. Our own diagram.</span>

---

# 8. Back to the GP's desk

![[attachments/261226-tech-doctor-review.jpg|600]]

<span style="color:grey">A doctor reviewing a document. Photo: Ernie Branson, National Cancer Institute, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Doctor_reviewing_pdq.jpg), public domain.</span>

The note still looks perfect.
This time your doctor opens the transcript, sees "fifteen", and changes it.

**Before you use an AI scribe, ask three things. What did it hear? Can I change it? What does it keep?**

![[attachments/271226b-tech-d8.png|620]]

<span style="color:grey">The three questions together. Our own diagram.</span>

NHS England's box holds many more questions than these.
Choosing these three is our own judgement, based on where the Norwegian errors began.

---

# 9. Sources

- NHS England. [Guidance on the use of AI-enabled ambient scribing products in health and care settings](https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings/), version 3, last updated 18 November 2026. For England only.
- Alfsen ST, Berge GT, Holme Ø. [Clinician-Reported Major Errors during Deployment of an Ambient AI Scribe in Norwegian Outpatient Care](https://pubmed.ncbi.nlm.nih.gov/43184028/). NEJM AI 2026.
- Episode 4: [Who has to say yes to an AI scribe?](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/Who-has-to-say-yes-to-an-AI-scribe)

<span style="color:grey">Reel voice: Chatterbox (open-source TTS). Music: "Brightly Fancy" by Kevin MacLeod (incompetech.com), CC BY 4.0.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
