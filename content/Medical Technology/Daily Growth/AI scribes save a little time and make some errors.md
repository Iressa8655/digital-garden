---
title: "AI scribes save a little time, and make some errors"
date: 2026-12-21
tags: [medicine, clinical-ai, daily-growth, ai-scribes]
category: Medical Technology
cover: 211226-cover-medtech.png
description: "An AI that listens to the visit and writes the notes. What the first randomised trial and a new Norwegian study found."
topic: AI scribes
---

<div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start">
<iframe src="https://www.instagram.com/reel/DhMvsT2lEnQ/embed" title="47-second reel on Instagram" width="300" height="540" style="width:300px; height:540px; border:0; border-radius:12px; background:white" scrolling="no" allowtransparency="true" allow="encrypted-media" loading="lazy"></iframe>
<div style="flex:1; min-width:240px">

<span style="color:#0B4FA8">📱</span> **<span style="color:#0B4FA8">The 47-second reel is on the left.</span>**

<span style="color:#1A6FDB">It walks through the trial figure below in under a minute.</span>

</div>
</div>

---

# 1. Start with what the tool does

<span style="color:#0B4FA8">Picture a GP appointment.</span>
<span style="color:#0B4FA8">The doctor talks to the patient, and a phone on the desk listens.</span>
<span style="color:#0B4FA8">When the visit ends, a draft note is already waiting in the record.</span>
<span style="color:#0B4FA8">That is an ambient AI scribe.</span>

<span style="color:#1A6FDB">Hospitals are buying these quickly, so two questions matter.</span>
<span style="color:#1A6FDB">Does it save the doctor time?</span>
<span style="color:#1A6FDB">And how often does the draft get something important wrong?</span>

<span style="color:#3F8AE8">Let's start with the promise.</span>

---

---

# 2. The promise

## 2.1 Less burnout, in a survey

<span style="color:#4A1F7A">Olson and colleagues surveyed 263 clinicians in six US health systems, before and after 30 days with one scribe.</span>
<span style="color:#4A1F7A">Burnout fell from 51.9% to 38.8%.</span>

> [!quote]- Original sentence
> "After 30 days with the ambient AI scribe, the proportion of participants experiencing burnout decreased significantly from 51.9% to 38.8% (odds ratio, 0.26; 95% CI, 0.13-0.54)." ([Olson et al. 2025, JAMA Network Open](https://pubmed.ncbi.nlm.nih.gov/41037268/#:~:text=After%2030%20days%20with%20the%20ambient%20AI%20scribe))

<span style="color:#7B3FB5">That sounds good.</span>
<span style="color:#7B3FB5">But nobody in that study was kept back as a comparison, and volunteers tend to like new tools.</span>
<span style="color:#7B3FB5">So how would we know the scribe caused the change?</span>

## 2.2 The first randomised trial

<span style="color:#14693A">Let's open the trial from UCLA.</span>
<span style="color:#14693A">Look at the box in the middle of the figure: 238 doctors, randomly split three ways.</span>

![[attachments/Lukac2025-Fig1-CONSORT.jpg|560]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, Figure 1 (author manuscript, PMC12768499).</span>

<span style="color:#3BAA6A">Follow the arrows down.</span>
<span style="color:#3BAA6A">Group A got DAX, Group B got Nabla, and Group C carried on as usual.</span>
<span style="color:#3BAA6A">Because chance decided who got what, any difference after two months is down to the tool.</span>

<span style="color:#14693A">Now look at the result.</span>

![[attachments/Lukac2025-time-in-note.png|520]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, abstract (PubMed 41497288).</span>

> [!quote]- Original sentence
> "Nabla users experienced a 9.5% (95% confidence interval [CI], -17.2% to -1.8%; P=0.02) decrease in time-in-note versus the control group, whereas DAX users exhibited no significant change versus the control group" ([Lukac et al. 2025](https://pubmed.ncbi.nlm.nih.gov/41497288/#:~:text=Nabla%20users%20experienced%20a%209.5%25))

<mark>Only one of the two products saved time, and the saving was about 9.5%.</mark>
<span style="color:#3BAA6A">The doctors also said clinically significant inaccuracies turned up "occasionally".</span>

<span style="color:#14693A">So what does "occasionally" look like when someone counts?</span>

---

---

# 3. The catch

## 3.1 How often

<span style="color:#8E1B5E">A Norwegian hospital gave a commercial scribe to 28 clinicians for five weeks.</span>
<span style="color:#8E1B5E">After each visit, the clinician filled in a form about any errors.</span>

> [!quote]- Original sentence
> "At least one major error - defined as an error that could affect treatment, clinical course, or diagnosis if uncorrected - was reported in 42 of the 355 submitted forms (11.8%, 95% confidence interval, 8.9 to 15.6)." ([Alfsen et al. 2026, NEJM AI](https://pubmed.ncbi.nlm.nih.gov/43184028/#:~:text=At%20least%20one%20major%20error))

<span style="color:#C2338A">That is about one form in eight.</span>
<span style="color:#C2338A">A major error means one that could change treatment or diagnosis if nobody fixed it.</span>
<span style="color:#C2338A">None was graded severe or life-threatening, because the doctors caught them.</span>

## 3.2 Where the errors start

<span style="color:#7A5C00">You might expect the language model to be the weak link.</span>
<span style="color:#7A5C00">Look at where the errors actually began.</span>

| Where it started | Share |
|---|---|
| <span style="color:#7A5C00">Speech-to-text only</span> | <span style="color:#7A5C00">45.2%</span> |
| <span style="color:#A67C00">Language-model draft only</span> | <span style="color:#A67C00">33.3%</span> |
| <span style="color:#C99700">Both stages</span> | <span style="color:#C99700">14.3%</span> |

> [!quote]- Original sentence
> "Errors originated more often in the speech-to-text transcript alone (45.2%) than in the language model-generated draft (33.3%); 14.3% involved both stages." ([Alfsen et al. 2026](https://pubmed.ncbi.nlm.nih.gov/43184028/))

<span style="color:#A67C00">Most errors came before the model wrote a word.</span>
<span style="color:#A67C00">Mishearing comes first.</span>

<span style="color:#C99700">One caution: only 61.4% of notes came back with a form, so the true rate across all notes is unknown.</span>
<span style="color:#C99700">The full paper sits behind the NEJM AI paywall, so this reading works from the abstract.</span>

<span style="color:#7A5C00">So where does this leave a hospital deciding whether to buy?</span>

---

---

# 4. What to take away

- **<span style="color:#0B4FA8">The time saved is modest, and it depends on the product.</span>**
- **<span style="color:#1A6FDB">The doctor's check is the safety net.</span>** <span style="color:#1A6FDB">Every error in Norway was caught because someone read the draft.</span>
- **<span style="color:#3F8AE8">Measure the whole pipeline.</span>** <span style="color:#3F8AE8">Speech recognition, especially in languages other than English, needs its own testing.</span>

---

# 5. Sources

- <span style="color:#9A4700">Olson et al. *JAMA Network Open*, 2025. Six US health systems, burnout before and after.</span> [PMC12492056](https://pmc.ncbi.nlm.nih.gov/articles/PMC12492056/)
- <span style="color:#C65D00">Lukac et al. *NEJM AI*, 2025. The first randomised trial of AI scribes.</span> [PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/)
- <span style="color:#E07B1A">Alfsen et al. *NEJM AI*, 2026. Major errors in a Norwegian hospital.</span> [PubMed 43184028](https://pubmed.ncbi.nlm.nih.gov/43184028/)

---

# 6. Get the next one by email

<span style="color:#4A1F7A">One short guided reading like this, every day, across medical technology, business, research, sport and personal development.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>

<span style="color:grey">Reel voice: Kokoro TTS. Music: "Funkorama" by Kevin MacLeod (incompetech.com), CC BY 4.0. Figures and quotations: Lukac 2025, Olson 2025 and Alfsen 2026, used for commentary with credit.</span>
