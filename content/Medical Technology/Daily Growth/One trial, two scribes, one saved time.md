---
title: "Does AI scribing really save time?"
date: 2026-12-23
tags: [medicine, clinical-ai, daily-growth, ai-scribes, randomised-trials]
category: Medical Technology
series: "AI scribes, from trial to ward"
episode: 2
episodes: 6
prev: https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/AI-scribes-save-a-little-time-and-make-some-errors
next: https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/Two-studies,-two-clocks
cover: 231226-cover-medtech.png
description: "An AI scribe made doctors 41 seconds faster per note. But doctors with no AI got faster too. What was the real saving? Episode 2 of 6."
reel: 231226-one-trial-two-scribes.mp4
ig: https://www.instagram.com/reel/DhXfuDOQ9fi/
topic: AI scribes
---

![[231226-one-trial-two-scribes.mp4]]

**<span style="color:#0B4FA8">AI scribes, from trial to ward · Episode 2 of 6.</span>**

**<span style="color:#1A6FDB">Short answer: UCLA ran a trial that split 238 doctors into three groups by chance.</span>**

- <span style="color:#1A6FDB">The **DAX** group, given Microsoft's AI scribe, showed no clear effect.</span>
- <span style="color:#1A6FDB">The **Nabla** group, given a rival AI scribe, did save time, but only a little.</span>
- <span style="color:#1A6FDB">The **traditional** group, with no AI at all, got faster too.</span>

**<span style="color:#1A6FDB">So we have to ask: compared with whom? And is there something we haven't thought of, like the time doctors spend editing the text inside the app?</span>**

---

# <span style="color:#0B4FA8">1. A number that sells itself</span>

<span style="color:#0B4FA8">Imagine you run a clinic.</span>
<span style="color:#0B4FA8">It is seven in the evening, and your doctors are still typing up the day's notes.</span>

![[attachments/231226-photo-doctor-typing-notes.jpg|600]]
<span style="color:grey">Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons ([source](https://commons.wikimedia.org/wiki/File:Doctor_working_in_her_office_while_using_a_computer_and_taking_notes_during_a_consultation_with_a_patient.jpg)).</span>

<span style="color:#3F8AE8">A salesperson offers you an AI scribe, an app that listens to the visit and drafts the note.</span>
<span style="color:#3F8AE8">They have one number for you: doctors who were given it became 41 seconds faster on every note.</span>

<span style="color:#0B4FA8">The number is real, and it comes from a proper trial.</span>
<span style="color:#0B4FA8">Would you buy it?</span>

<span style="color:#1A6FDB">Before you sign, there is another group of doctors you should meet.</span>

---

# <span style="color:#9A4700">2. The doctors who got nothing</span>

<span style="color:#9A4700">In late 2024, 238 doctors at UCLA joined an experiment (</span>[Lukac et al. 2025](https://pubmed.ncbi.nlm.nih.gov/41497288/#:~:text=In%20this%20parallel%20three%2Dgroup%20pragmatic%20randomized%20clinical%20trial)<span style="color:#9A4700">).</span>
<span style="color:#9A4700">Chance split them into three groups.</span>

<span style="color:#C65D00">One group was given DAX Copilot, Microsoft's scribe app.</span>
<span style="color:#C65D00">One was given Nabla, a rival app.</span>
<span style="color:#C65D00">The third group was given nothing, and went on writing notes the way they always had.</span>

![[attachments/231226-Ep2-d1-step6.png|620]]
<span style="color:grey">① 238 doctors, split by chance. ② Blue has DAX, green has Nabla, grey has no scribe. ③ Month 1 was for practice, month 2 was measured. Our own diagram, from the numbers in Lukac et al. 2025.</span>

<span style="color:#9A4700">It is tempting to skip past that third group, because nothing happened to them.</span>
<span style="color:#9A4700">They turn out to be the most important people in the story.</span>

<span style="color:#C65D00">For two months, the hospital's record system, called Epic, timed how long everyone spent writing each note.</span>
<span style="color:#C65D00">Then the researchers compared the second month with each doctor's own past.</span>

---

# <span style="color:#4A1F7A">3. The surprise</span>

<span style="color:#4A1F7A">The Nabla doctors were 41 seconds faster per note, just as the salesperson said.</span>

<span style="color:#7B3FB5">Now look at the doctors with no AI.</span>
<mark>They got faster too, by 18 seconds a note</mark> ([Results](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=time%2Din%2Dnote%20declined%20by%20an%20estimated%2018%20seconds)).

<span style="color:#A066D3">Nobody had given them anything.</span>
<span style="color:#A066D3">Whatever sped them up, no scribe can take the credit for it.</span>

<span style="color:#4A1F7A">And because chance made the groups, the same thing was probably speeding up the scribe doctors as well.</span>
<span style="color:#4A1F7A">So those 18 seconds have to come off every scribe's score.</span>

![[attachments/231226-Ep2-d3-step5.png|620]]
<span style="color:grey">① The grey bar is what happened with no scribe. ② DAX reaches only a little further. ③ Nabla goes clearly past it. Our own diagram, from the numbers in Lukac et al. 2025.</span>

---

# <span style="color:#14693A">4. What is left when you subtract</span>

| Scribe | Faster than before | With no scribe at all | What is left |
|---|---|---|---|
| <span style="color:#14693A">Nabla</span> | <span style="color:#14693A">41 seconds</span> | <span style="color:#14693A">18 seconds</span> | **<span style="color:#14693A">23 seconds</span>** |
| <span style="color:#1E8E4E">DAX</span> | <span style="color:#1E8E4E">23 seconds</span> | <span style="color:#1E8E4E">18 seconds</span> | **<span style="color:#1E8E4E">5 seconds</span>** |

<span style="color:#14693A">This is our simple subtraction, to show the idea.</span>
<span style="color:#14693A">The paper's own estimates tell the same story.</span>

**<span style="color:#1E8E4E">Nabla still saved time.</span>**
<span style="color:#1E8E4E">Its doctors spent 9.5% less time per note than the doctors with no scribe, a gap that chance alone would rarely produce.</span>
<span style="color:#1E8E4E">But nearly half of the impressive 41 seconds would probably have been there without it.</span>

**<span style="color:#3BAA6A">DAX's saving almost disappeared.</span>**
<span style="color:#3BAA6A">"23 seconds faster" is true, and it sounds like a success.</span>
<span style="color:#3BAA6A">Next to the doctors with no scribe, it was 1.7%, too small for the trial to tell apart from no difference (</span>[abstract](https://pubmed.ncbi.nlm.nih.gov/41497288/#:~:text=Nabla%20users%20experienced%20a%209.5%25)<span style="color:#3BAA6A">).</span>

> [!quote]- Original sentences
> "time-in-note declined by an estimated 18 seconds (from 4 minutes 22 seconds to 4 minutes 4 seconds) in the control group, 23 seconds (from 4 minutes 29 seconds to 4 minutes 6 seconds) in the DAX group, and 41 seconds (from 4 minutes 30 seconds to 3 minutes 49 seconds) in the Nabla group." ([Lukac et al. 2025, Results](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/))
> "Nabla users experienced a 9.5% (95% confidence interval [CI], -17.2% to -1.8%; P=0.02) decrease in time-in-note versus the control group, whereas DAX users exhibited no significant change versus the control group (-1.7%; 95% CI, -9.4% to +5.9%; P=0.66)." ([abstract](https://pubmed.ncbi.nlm.nih.gov/41497288/))

<span style="color:#14693A">Without the third group, both apps would have looked like winners.</span>

---

# <span style="color:#0A5E63">5. Back to the salesperson</span>

<span style="color:#0A5E63">So the salesperson returns, and says it again: 41 seconds faster.</span>

<span style="color:#0E8A8F">This time you know what to ask.</span>
**<span style="color:#0E8A8F">Faster than whom?</span>**

<span style="color:#2BA9AE">If the answer is "faster than before", you have heard only half the story.</span>
<span style="color:#2BA9AE">You still need the doctors who got nothing.</span>

<span style="color:#0A5E63">So, does AI scribing really save time?</span>
<span style="color:#0A5E63">In this trial, one app did, by about 23 seconds a note once you compare fairly.</span>
<span style="color:#0A5E63">The other showed no clear saving.</span>

<span style="color:#0A5E63">Even this fair comparison has three limits worth knowing.</span>

## <span style="color:#8E1B5E">5.1 Some of the work was never timed</span>

<span style="color:#8E1B5E">Picture a doctor checking the note her scribe has drafted.</span>
<span style="color:#8E1B5E">She spends two minutes fixing mistakes in the scribe app.</span>
<span style="color:#8E1B5E">Then she opens Epic, the hospital's record system, and spends one more minute finishing the note there.</span>

<span style="color:#C2338A">She worked for three minutes.</span>
<span style="color:#C2338A">The trial wrote down one, because its clock only ran inside Epic.</span>

![[attachments/231226-Ep2-d4-step2.png|620]]
<span style="color:grey">① Time spent typing in Epic was counted. ② Time spent fixing the draft in the scribe app was not. Our own diagram; the minutes in the example are made up to show the idea.</span>

<span style="color:#8E1B5E">So doctors with a scribe may look faster than they really were, and the true saving may be smaller than the trial reports.</span>
<span style="color:#8E1B5E">The authors say so themselves: the saving "may represent an overestimation" (</span>[Limitations](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Epic%E2%80%99s%20Signal%20metrics%20do%20not%20account%20for%20platform%20time)<span style="color:#8E1B5E">).</span>

## <span style="color:#7A5C00">5.2 Most visits happened without the scribe</span>

<span style="color:#7A5C00">Think of a gym that gives 100 people a free membership, then checks how much fitter they are.</span>
<span style="color:#7A5C00">Some go every day, some go once a week, and some never go at all.</span>
<span style="color:#7A5C00">If you measure all 100, you learn what handing out memberships does.</span>
<span style="color:#7A5C00">You do not learn what going to the gym every day does.</span>

<span style="color:#A67C00">This trial was the same.</span>
<span style="color:#A67C00">Doctors who had a scribe switched it on in only about one visit in three, and about 15% of them never used it once (</span>[Participants](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=DAX%20was%20used%20at%208271%20of%2024%2C696)<span style="color:#A67C00">).</span>
<span style="color:#A67C00">All of them were still counted.</span>

<span style="color:#C99700">That is fair, because a hospital that buys a scribe will also have doctors who never open it.</span>
<span style="color:#C99700">So the trial tells you what happens when you give doctors a scribe.</span>
<span style="color:#C99700">It does not tell you what would happen if they used it with every patient.</span>

## <span style="color:#0B4FA8">5.3 It does not tell you which app is better</span>

<span style="color:#0B4FA8">Each app was compared with having no scribe.</span>
<span style="color:#0B4FA8">The two apps were never compared directly with each other.</span>
<span style="color:#0B4FA8">It was also one hospital system, for two months, so other hospitals may see something different.</span>

---

# <span style="color:#9A4700">6. Next episode</span>

<span style="color:#9A4700">Episode 3 takes the same question to London, where Great Ormond Street Hospital led a study of an AI scribe across nine NHS sites (</span>[GOSH news](https://www.gosh.nhs.uk/news/researchgosh-led-trial-of-ai-scribe-technology-shows-transformative-benefits-for-patients-and-clinicians-across-london/#:~:text=conducted%20across%20nine%20NHS%20sites%20in%20London)<span style="color:#9A4700">).</span>
<span style="color:#9A4700">The headline there is "transformative".</span>
<span style="color:#9A4700">You already know what to ask.</span>

![[attachments/231226-photo-Great-Ormond-Street.jpg|600]]
<span style="color:grey">Great Ormond Street Hospital. Photo: David Hawgood, geograph.org.uk, CC BY-SA 2.0, via Wikimedia Commons ([source](https://commons.wikimedia.org/wiki/File:Great_Ormond_Street_hospital_-_geograph.org.uk_-_1839059.jpg)).</span>

<span style="color:#E07B1A">Missed the start?</span> [Episode 1: AI scribes save a little time, and make some errors](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/AI-scribes-save-a-little-time-and-make-some-errors)<span style="color:#E07B1A">.</span>

---

# <span style="color:#4A1F7A">7. Source</span>

- <span style="color:#4A1F7A">Lukac PJ, Turner W, Vangala S, et al. Ambient AI Scribes in Clinical Practice: A Randomized Trial. *NEJM AI* 2025;2(12).</span> [doi 10.1056/AIoa2501000](https://doi.org/10.1056/AIoa2501000) <span style="color:#4A1F7A">· open author manuscript</span> [PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/) <span style="color:#4A1F7A">· trial registration NCT06792890. Funded by the UCLA Department of Medicine and others, as stated in the abstract.</span>

---

# <span style="color:#14693A">8. Get the next episode by email</span>

<span style="color:#14693A">One short guided reading like this, every day, across medical technology, business, research, sport and personal development.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>

<span style="color:grey">Reel voice: Chatterbox (open-source TTS). Music: "Clear Air" by Kevin MacLeod (incompetech.com), CC BY 4.0. Quotations from Lukac et al. 2025 are used for commentary with credit; the diagrams are our own, drawn from the paper's numbers.</span>
