---
title: "How to read a CONSORT flow diagram"
date: 2026-12-21
tags: [research, methods, randomised-trials, consort, daily-growth]
category: Research
cover: 211226-cover-res.png
description: "Walk down the boxes of a real trial's CONSORT diagram, from 313 interested doctors to 238 randomised, and learn where missing people hide."
topic: Randomised trials
---

<div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start">
<iframe src="https://www.instagram.com/reel/DhNq2T-gZbF/embed" title="Reel on Instagram" width="320" height="620" style="width:320px; max-width:100%; height:620px; border:0; border-radius:12px; background:white" scrolling="no" allow="autoplay; encrypted-media; fullscreen" loading="lazy"></iframe>
<div style="flex:1; min-width:240px">

<span style="color:#0B4FA8">📄</span> **<span style="color:#0B4FA8">Today's research skill</span>**

<span style="color:#1A6FDB">Reading the participant flow diagram of a randomised trial, box by box.</span>

<span style="color:#3F8AE8">Worked example: Lukac PJ, Turner W, Vangala S, et al. *Ambient AI Scribes in Clinical Practice: A Randomized Trial.* NEJM AI, 2025.</span> [Open access on PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/)

<span style="color:#0B4FA8">Template: Hopewell S, et al. *CONSORT 2025 statement.* BMJ, 2025.</span> [Open access on PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11995449/)

<span style="color:#1A6FDB">This is the same trial as today's Medical Technology post,</span> [AI scribes save a little time and make some errors](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/AI-scribes-save-a-little-time-and-make-some-errors)<span style="color:#1A6FDB">.</span>

<span style="color:#3F8AE8">📱 The 60-second reel is on the left.</span>

</div>
</div>

---

# 1. Why there is a diagram at all

<span style="color:#0B4FA8">Let's open the CONSORT 2025 statement in the *BMJ* at its summary.</span>
<span style="color:#0B4FA8">CONSORT is the reporting guideline that most medical journals ask trial authors to follow.</span>

![[attachments/211226-res-consort-30items.png|560]]  
<span style="color:grey">Source: Hopewell et al. 2025, CONSORT 2025 statement, BMJ ([PMC11995449](https://pmc.ncbi.nlm.nih.gov/articles/PMC11995449/#:~:text=The%20CONSORT%202025%20statement%20consists%20of%20a%2030%2Ditem%20checklist)).</span>

> [!quote]- Original sentence
> "The CONSORT 2025 statement consists of a 30-item checklist of essential items that should be included when reporting the results of a randomised trial and a diagram for documenting the flow of participants through the trial."

<span style="color:#3F8AE8">So the guideline has two parts.</span>
<mark>A checklist of 30 items, and one diagram that follows the people.</mark>
<span style="color:#0B4FA8">The checklist is long.</span>
<span style="color:#0B4FA8">The diagram fits on one page and tells you, at a glance, who started and who finished.</span>
<span style="color:#0B4FA8">What does the empty template look like?</span>

---

---

# 2. The empty template

## 2.1 Four stages, top to bottom

<span style="color:#4A1F7A">Look at Figure 1 of the statement.</span>
<span style="color:#4A1F7A">Every "????" is a number the authors must fill in.</span>

![[attachments/211226-res-consort-fig1.jpg|560]]  
<span style="color:grey">Source: Hopewell et al. 2025, CONSORT 2025 statement, BMJ, Fig 1 ([PMC11995449](https://pmc.ncbi.nlm.nih.gov/articles/PMC11995449/#:~:text=Flow%20diagram%20of%20the%20progress%20through%20the%20phases)), CC BY.</span>

![[attachments/211226-res-consort-phases.png|560]]  
<span style="color:grey">Source: Hopewell et al. 2025, Fig 1 legend ([PMC11995449](https://pmc.ncbi.nlm.nih.gov/articles/PMC11995449/#:~:text=Flow%20diagram%20of%20the%20progress%20through%20the%20phases)).</span>

> [!quote]- Original sentence
> "Flow diagram of the progress through the phases of a randomised trial of two groups (ie, enrolment, intervention allocation, follow-up, and data analysis)."

<span style="color:#4A1F7A">Read the grey labels on the left edge, from top to bottom.</span>

- **<span style="color:#7B3FB5">Enrolment.</span>** <span style="color:#7B3FB5">How many people were checked, and how many were left out before the coin was tossed.</span>
- **<span style="color:#A066D3">Allocation.</span>** <span style="color:#A066D3">How many went into each group.</span>
- **<span style="color:#4A1F7A">Follow-up.</span>** <span style="color:#4A1F7A">How many stopped the treatment or were lost.</span>
- **<span style="color:#7B3FB5">Analysis.</span>** <span style="color:#7B3FB5">How many were finally counted in the result.</span>

## 2.2 What the numbers are for

<span style="color:#14693A">Now look at the checklist item that goes with the diagram.</span>

![[attachments/211226-res-consort-22a.png|560]]  
<span style="color:grey">Source: Hopewell et al. 2025, CONSORT 2025 checklist, items 22a and 22b ([PMC11995449](https://pmc.ncbi.nlm.nih.gov/articles/PMC11995449/#:~:text=For%20each%20group%2C%20the%20numbers%20of%20participants%20who%20were%20randomly%20assigned)).</span>

> [!quote]- Original sentence
> "For each group, the numbers of participants who were randomly assigned, received intended intervention, and were analysed for the primary outcome" (item 22a)
> "For each group, losses and exclusions after randomisation, together with reasons" (item 22b)

<mark>The diagram exists so you can compare the number who started with the number who were counted.</mark>
<span style="color:#3BAA6A">If many people drop out of one group, the groups may no longer be alike, and the result can lean one way.</span>
<span style="color:#3BAA6A">So what does a real diagram look like when we walk down it?</span>

---

---

# 3. A real diagram: the AI scribe trial

## 3.1 Start at the top box

<span style="color:#8E1B5E">Here is Figure 1 of Lukac and colleagues' trial in *NEJM AI*.</span>
<span style="color:#8E1B5E">Doctors at one health system were randomised to two AI scribes or to usual care.</span>

![[attachments/211226-res-lukac-fig1.jpg|560]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, Figure 1, CONSORT-AI flow diagram ([PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Flow%20diagram%20illustrating%20the%20recruitment)).</span>

> [!quote]- Original sentence
> "CONSORT-AI Flow Diagram. Flow diagram illustrating the recruitment, randomization, and allocation of study participants. CONSORT-AI denotes Consolidated Standards of Reporting Trials–Artificial Intelligence."

<span style="color:#DA5FA8">Start at the top box.</span>
<span style="color:#DA5FA8">313 doctors expressed interest.</span>
<span style="color:#DA5FA8">That is the pool the trial began with.</span>
<span style="color:#DA5FA8">Where did some of them go before randomisation?</span>

## 3.2 Follow the arrow to the right

<span style="color:#7A5C00">Now look at the arrow that leaves the main line.</span>

![[attachments/211226-res-lukac-enrolment.png|560]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, Figure 1, enrolment section ([PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Flow%20diagram%20illustrating%20the%20recruitment)).</span>

> [!quote]- Original sentence (text in the figure boxes)
> "Providers expressing interest (N=313)" · "Providers excluded from the study (N=75)" · "Decision-makers (N=20)" · "Did not complete survey (N=33)" · "Declined (N=17)" · "Ineligible (N=5)"

<span style="color:#C99700">75 doctors were excluded, and the four small boxes give the reasons.</span>

- <span style="color:#7A5C00">20 were decision-makers.</span>
- <span style="color:#A67C00">33 did not complete the survey.</span>
- <span style="color:#C99700">17 declined.</span>
- <span style="color:#7A5C00">5 were ineligible.</span>

<span style="color:#A67C00">Add them up and you get 75.</span>
<span style="color:#A67C00">Take 75 from 313 and you get 238, the number in the next box down.</span>
<mark>The first habit is simple: check that the boxes add up.</mark>
<span style="color:#C99700">These exclusions happened before randomisation, so they affect who the result applies to, not the fairness between groups.</span>
<span style="color:#C99700">So how were the 238 split?</span>

## 3.3 Allocation: one line becomes three

<span style="color:#0B4FA8">Follow the main line down to "Random assignment".</span>

![[attachments/211226-res-lukac-allocation.png|560]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, Figure 1, allocation section ([PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Flow%20diagram%20illustrating%20the%20recruitment)).</span>

![[attachments/211226-res-lukac-238.png|560]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, Methods ([PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Enrolled%20physicians%20%28N%3D238%29)).</span>

> [!quote]- Original sentence
> "Enrolled physicians (N=238) were randomly assigned 1:1:1 to either of two intervention groups, one provisioned with Microsoft DAX Copilot (N=79) and one provisioned with Nabla (N=79), or to a contemporaneous control group (N=80)."

<span style="color:#0B4FA8">79 got DAX, 79 got Nabla, and 80 were controls.</span>
<span style="color:#0B4FA8">79 plus 79 plus 80 is 238, so nobody vanished at this step.</span>
<span style="color:#0B4FA8">The groups are almost equal in size, which is what "1:1:1" means.</span>
<span style="color:#0B4FA8">What happened to these 238 doctors over the next two months?</span>

## 3.4 Follow-up and analysis: the box with no numbers

<span style="color:#9A4700">Look at the purple box at the bottom.</span>

![[attachments/211226-res-lukac-followup.png|560]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, Figure 1, follow-up section ([PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Flow%20diagram%20illustrating%20the%20recruitment)).</span>

> [!quote]- Original sentence (text in the figure box)
> "Follow-Up and Analysis: Monitor drop-out counts: discontinued intervention, insufficient data available"

<span style="color:#E07B1A">This is where the template asks for a number in each group.</span>
<span style="color:#E07B1A">Here the box names the kinds of drop-out but gives no counts.</span>
<span style="color:#E07B1A">So where do we find them?</span>

---

---

# 4. Where the missing numbers are

<span style="color:#4A1F7A">The counts are in the Results text.</span>

![[attachments/211226-res-lukac-61of80.png|560]]  
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, Results ([PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=The%20poststudy%20survey%20was%20completed%20by%2061%20of%2080)).</span>

> [!quote]- Original sentence
> "The poststudy survey was completed by 61 of 80 (76%) control-group physicians and 65 of 79 (82%) physicians in each intervention group."

<mark>For the survey outcomes, 19 of 80 controls and 14 of 79 in each scribe group did not answer.</mark>
<span style="color:#A066D3">That matters for the burnout and workload results, which come from the survey.</span>

<span style="color:#4A1F7A">The main outcome, time spent writing notes, came from the health record, and the authors analysed it by intention to treat.</span>

> [!quote]- Original sentence
> "The primary analyses — comparing DAX versus the control and Nabla versus the control — were conducted according to the intention-to-treat principle." ([Lukac et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=were%20conducted%20according%20to%20the%20intention%2Dto%2Dtreat%20principle))

<span style="color:#7B3FB5">Intention to treat means each doctor is counted in the group they were randomised to, whether or not they used the scribe.</span>
<span style="color:#7B3FB5">The trial did not hide anything.</span>
<span style="color:#7B3FB5">The diagram alone just did not tell the whole story, so you had to read on.</span>
<span style="color:#7B3FB5">What should you carry into your next journal club?</span>

---

---

# 5. What to take away

- **<span style="color:#14693A">Read the diagram top to bottom in four stages.</span>** <span style="color:#14693A">Enrolment, allocation, follow-up, analysis.</span>
- **<span style="color:#1E8E4E">Check that the boxes add up.</span>** <span style="color:#1E8E4E">Here, 313 − 75 = 238, and 79 + 79 + 80 = 238.</span>
- **<span style="color:#3BAA6A">Ask who went missing after randomisation, in each group, and why.</span>** <span style="color:#3BAA6A">CONSORT items 22a and 22b ask for exactly this.</span>
- **<span style="color:#14693A">If a box has no number, look in the Results text.</span>** <span style="color:#14693A">In this trial the survey response was 76% in the control group and 82% in each scribe group.</span>

---

# 6. Sources

- <span style="color:#0A5E63">Hopewell S, Chan AW, Collins GS, et al. CONSORT 2025 statement: updated guideline for reporting randomised trials. *BMJ*, 2025;389:e081123.</span> [doi:10.1136/bmj-2024-081123](https://doi.org/10.1136/bmj-2024-081123) <span style="color:#0A5E63">·</span> [PMC11995449](https://pmc.ncbi.nlm.nih.gov/articles/PMC11995449/) <span style="color:#0A5E63">· iCite RCR 731.5</span>
- <span style="color:#0E8A8F">Lukac PJ, Turner W, Vangala S, et al. Ambient AI Scribes in Clinical Practice: A Randomized Trial. *NEJM AI*, 2025.</span> [doi:10.1056/AIoa2501000](https://doi.org/10.1056/AIoa2501000) <span style="color:#0E8A8F">·</span> [PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/) <span style="color:#0E8A8F">· iCite RCR 30.8</span>
- <span style="color:#2BA9AE">Companion post:</span> [AI scribes save a little time and make some errors](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/AI-scribes-save-a-little-time-and-make-some-errors)

<span style="color:grey">RCR (Relative Citation Ratio) from NIH iCite, queried 21 December 2026; 1.0 is the field average.</span>

---

# 7. Get the next one by email

<span style="color:#8E1B5E">One short guided reading like this, every day, across medical technology, business, research, sport and personal development.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>

<span style="color:grey">Reel voice: Kokoro (bm_fable), free local text-to-speech. Music: "Carefree" by Kevin MacLeod (incompetech.com), CC BY 4.0. Figures and quotations: Hopewell et al. 2025 (CONSORT 2025, CC BY) and Lukac et al. 2025, used for commentary with credit.</span>
