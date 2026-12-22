---
title: "Medical AI aces the exam, then fails one trick"
date: 2026-12-20
tags: [medicine, clinical-ai, daily-growth, reasoning]
category: Medical Technology
cover: 201226-cover-medtech.png
topic: Clinical reasoning
description: "Frontier AI models score highly on medical exams. A guided reading of what happens when a question changes shape, information goes missing or the case shifts."
---

<div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start">
<iframe src="https://www.instagram.com/reel/DhLk_zHHMHc/embed" title="40-second reel on Instagram" width="300" height="540" style="width:300px; height:540px; border:0; border-radius:12px; background:white" scrolling="no" allowtransparency="true" allow="encrypted-media" loading="lazy"></iframe>
<div style="flex:1; min-width:240px">

<span style="color:#0B4FA8">🎧</span> **<span style="color:#0B4FA8">The 21-minute podcast briefing</span>**

<audio controls preload="none" style="width:100%" src="https://dl.dropboxusercontent.com/scl/fo/huwgdqp1hkwpaazks5ls4/AEqXdgfWngTuOcywLi3rao8/AI%20reasoning%20under%20uncertainty%2020-12-2026.m4a?rlkey=tgw4lbl520pf6rz4z03gba0vk"></audio>

<span style="color:#1A6FDB">📱 The 40-second reel is on the left.</span>

</div>
</div>

---

# 1. Start with one sentence

<span style="color:#0B4FA8">Let's open the Stanford × Harvard ARISE report, *State of Clinical AI 2026*, at its list of top takeaways.</span>
<span style="color:#0B4FA8">The second one is short, and it sets up everything below.</span>

![[attachments/ARISE2026 crop p6 uneven.png|560]]  
<span style="color:grey">Source: ARISE, State of Clinical AI 2026, p.6.</span>

> [!quote]- Original sentence
> "Frontier LLM models show very uneven performance. They perform extremely well on complex reasoning tasks, yet break down when uncertainty, missing information, or changing context is introduced."

<span style="color:#3F8AE8">Notice the three things it names.</span>
<span style="color:#3F8AE8">Uncertainty, missing information, changing context.</span>
<span style="color:#3F8AE8">The report backs each one with a study, so let's take them in turn.</span>
<span style="color:#3F8AE8">What happens when only the *shape* of a question changes?</span>

---

---

# 2. When the answer pattern changes

## 2.1 The trick

<span style="color:#4A1F7A">Look at the exam question below.</span>
<span style="color:#4A1F7A">A newborn's foot turns inwards, and the right answer is simple reassurance.</span>
<span style="color:#4A1F7A">Now look at the right-hand box.</span>
<span style="color:#4A1F7A">The researchers swapped "Reassurance" for "None of the other answers".</span>
<span style="color:#4A1F7A">The medicine has not changed at all, so the right letter is still D.</span>

![[attachments/Bedi2025 Fig1.jpg|560]]  
<span style="color:grey">Source: Bedi et al. 2025, JAMA Network Open, Figure 1 (open access, PMC12334947).</span>

## 2.2 The result

<span style="color:#14693A">Every model tested did worse, by 9 to 38 percentage points.</span>

![[attachments/ARISE2026 crop p21 nota.png|560]]  
<span style="color:grey">Source: ARISE, State of Clinical AI 2026, p.21, summarising Bedi et al. 2025.</span>

> [!quote]- Original sentence
> "All models showed decreased accuracy on the clinician-validated NOTA questions compared with their performance on the same 68 questions in their original form." ([Bedi et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12334947/#:~:text=All%20models%20showed%20decreased%20accuracy))

<span style="color:#3BAA6A">In the paper's own table, the weakest model fell from 80.9% to 42.6%.</span>
<mark>Part of a high exam score is recognising the pattern of the question.</mark>
<span style="color:#14693A">So what if there is no right answer on the list at all?</span>

---

---

# 3. When the answer is missing

<span style="color:#0A5E63">A team in Louvain built a test called MetaMedQA, with made-up questions, broken questions and an "I don't know" option.</span>

![[attachments/ARISE2026 crop p33 unknown.png|560]]  
<span style="color:grey">Source: ARISE, State of Clinical AI 2026, p.33, summarising Griot et al. 2025.</span>

> [!quote]- Original sentence
> "Models consistently failed to recognize their knowledge limitations and provided confident answers even when correct options were absent." ([Griot et al. 2025](https://pubmed.ncbi.nlm.nih.gov/39809759/#:~:text=Models%20consistently%20failed%20to%20recognize))

<span style="color:#2BA9AE">Now look at the shape of this chart.</span>
<span style="color:#2BA9AE">Each dot is a model.</span>
<span style="color:#2BA9AE">The further right, the better it does on exams.</span>
<span style="color:#2BA9AE">The higher up, the more often it notices the right answer is missing.</span>
<span style="color:#2BA9AE">Even the top dot, GPT-4o, sits below 50%.</span>

![[attachments/Griot2025 Fig4.jpg|520]]  
<span style="color:grey">Source: Griot et al. 2025, Nature Communications, Figure 4 (open access, PMC11733150).</span>

<span style="color:#0E8A8F">Real patients rarely arrive with the full answer either.</span>
<span style="color:#0E8A8F">They give it piece by piece.</span>
<span style="color:#0E8A8F">Can the models adjust as each piece arrives?</span>

---

---

# 4. When new information arrives

## 4.1 A test built for this

<span style="color:#7A5C00">Script concordance testing gives a case, adds one new finding, and asks whether it makes a diagnosis more likely, less likely, or makes no difference, on a scale from −2 to +2.</span>

![[attachments/ARISE2026 crop p22 sct.png|560]]  
<span style="color:grey">Source: ARISE, State of Clinical AI 2026, p.22, summarising McCoy et al. 2025.</span>

<span style="color:#C99700">The best model, o3, scored 68%.</span>
<span style="color:#C99700">That is about the level of a medical student, below residents and attending physicians.</span>

## 4.2 How they got it wrong

<span style="color:#0B4FA8">Look at *how* they answered.</span>

![[attachments/ARISE2026 crop p22 overconf.png|560]]  
<span style="color:grey">Source: ARISE, State of Clinical AI 2026, p.22.</span>

> [!quote]- Original sentence
> "Response-pattern analysis showed systematic overconfidence, with reasoning-tuned models overusing extreme ratings (+2/-2) and seldom choosing 0, implying that chain-of-thought optimizations may hinder flexible clinical reasoning under uncertainty." ([McCoy et al. 2025](https://pubmed.ncbi.nlm.nih.gov/42932606/#:~:text=Response%2Dpattern%20analysis%20showed%20systematic%20overconfidence))

<mark>The models rarely said "this changes nothing".</mark>
<span style="color:#3F8AE8">Experienced clinicians say it all the time.</span>
<span style="color:#3F8AE8">One last step remains, then.</span>
<span style="color:#3F8AE8">What if nobody hands the model a neat written case?</span>

---

---

# 5. When the case becomes a conversation

<span style="color:#9A4700">Look at the left side of this figure.</span>
<span style="color:#9A4700">One AI plays the doctor, one AI plays the patient, and a third AI grades the final diagnosis, checked by medical experts.</span>
<span style="color:#9A4700">On the right is a real exchange, one question at a time.</span>

![[attachments/Johri2025 Fig1.png|560]]  
<span style="color:grey">Source: Johri et al. 2025, Nature Medicine, Figure 1 (CRAFT-MD), used for commentary with credit.</span>

![[attachments/ARISE2026 crop p34 craft.png|560]]  
<span style="color:grey">Source: ARISE, State of Clinical AI 2026, p.34, summarising Johri et al. 2025.</span>

> [!quote]- Original sentence
> "Models missed critical history details. Diagnostic accuracy dropped from 0.82 → 0.63 (GPT-4) and 0.66 → 0.47 (GPT-3.5) when shifting from static vignettes to conversational formats with multiple choice answers still presented."

<span style="color:#9A4700">Once the model had to take the history itself, accuracy fell.</span>

---

---

# 6. What to take away

<span style="color:#4A1F7A">Put the four studies side by side and one idea keeps coming back.</span>

- **<span style="color:#7B3FB5">An exam score is not a safety score.</span>**
- **<span style="color:#A066D3">Test the change, not the snapshot.</span>** <span style="color:#A066D3">Missing data, new findings and dialogue are where models slip.</span>
- **<span style="color:#4A1F7A">Ask how sure the model is, and whether it is right about that.</span>**

---

# 7. Sources

- <span style="color:#14693A">Stanford × Harvard ARISE. *State of Clinical AI 2026.*</span> [Stanford Medicine story](https://medicine.stanford.edu/news/stories/2026/01/clinical-ai-has-boomed.html)
- <span style="color:#1E8E4E">Bedi S, et al. Fidelity of medical reasoning in large language models. *JAMA Netw Open*, 2025.</span> [doi:10.1001/jamanetworkopen.2025.26021](https://doi.org/10.1001/jamanetworkopen.2025.26021)
- <span style="color:#3BAA6A">Griot M, et al. Large language models lack essential metacognition for reliable medical reasoning. *Nat Commun*, 2025.</span> [doi:10.1038/s41467-024-55628-6](https://doi.org/10.1038/s41467-024-55628-6)
- <span style="color:#14693A">McCoy LG, et al. Assessment of large language models in clinical reasoning. *NEJM AI*, 2025.</span> [doi:10.1056/AIdbp2500120](https://doi.org/10.1056/AIdbp2500120)
- <span style="color:#1E8E4E">Johri S, et al. An evaluation framework for clinical use of large language models in patient interaction tasks. *Nat Med*, 2025.</span> [doi:10.1038/s41591-024-03328-5](https://doi.org/10.1038/s41591-024-03328-5)

---

# 8. Get the next one by email

<span style="color:#0A5E63">One short guided reading like this, every day, across medical technology, business, research, sport and personal development.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>

<span style="color:grey">Reel voice: elevenlabs.io. Music: "Wholesome" by Kevin MacLeod (incompetech.com), CC BY 4.0. Figures and quotations: ARISE, Bedi 2025, Griot 2025, McCoy 2025 and Johri 2025, used for commentary with credit.</span>
