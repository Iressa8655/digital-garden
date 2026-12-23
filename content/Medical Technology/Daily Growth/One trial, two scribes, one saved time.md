---
title: "One trial, two scribes, one saved time"
date: 2026-12-23
tags: [medicine, clinical-ai, daily-growth, ai-scribes, randomised-trials]
category: Medical Technology
series: "AI scribes, from trial to ward"
episode: 2
episodes: 6
prev: https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/AI-scribes-save-a-little-time-and-make-some-errors
cover: 231226-cover-medtech.png
description: "The first randomised trial of AI scribes: 238 UCLA doctors, three groups, and only one product that saved time. Episode 2 of 6."
reel: 231226-one-trial-two-scribes.mp4
topic: AI scribes
---

<div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start">
<video src="https://iressa8655.github.io/digital-garden/attachments/231226-one-trial-two-scribes.mp4" controls preload="none" width="260"></video>
<div style="flex:1; min-width:240px">

**<span style="color:#0B4FA8">AI scribes, from trial to ward · Episode 2 of 6.</span>**

<span style="color:#1A6FDB">The reel walks through the trial design in under a minute.</span>

<span style="color:#3F8AE8">Previous episode:</span> [AI scribes save a little time, and make some errors](https://iressa8655.github.io/digital-garden/Medical-Technology/Daily-Growth/AI-scribes-save-a-little-time-and-make-some-errors)<span style="color:#3F8AE8">. Next: Great Ormond Street and the NHS trial.</span>

</div>
</div>

---

# 1. Where episode 1 left us

<span style="color:#0B4FA8">Last time we met the ambient AI scribe, a phone on the desk that listens to the visit and drafts the note.</span>
<span style="color:#0B4FA8">Hospitals are buying these quickly.</span>

<span style="color:#1A6FDB">That raises the question every new treatment faces.</span>
<span style="color:#1A6FDB">Did anyone test it the way we test a drug, by splitting doctors at random and comparing?</span>

<span style="color:#3F8AE8">Yes.</span>
<span style="color:#3F8AE8">Let's open the trial.</span>

---

# 2. The design in one picture

![[attachments/231226-Ep2-trial-design.png|620]]
<span style="color:grey">Our own diagram, drawn from the numbers in Lukac et al. 2025, NEJM AI. The journal's own Figure 1 is copyrighted, so it is not reproduced here.</span>

<span style="color:#C65D00">Start at the top box.</span>
<span style="color:#C65D00">238 outpatient doctors at UCLA, from 14 specialties, were assigned by chance into three groups: Microsoft DAX Copilot, Nabla, or usual care with no scribe (</span>[Lukac et al. 2025](https://pubmed.ncbi.nlm.nih.gov/41497288/#:~:text=In%20this%20parallel%20three%2Dgroup%20pragmatic%20randomized%20clinical%20trial)<span style="color:#C65D00">).</span>

> [!quote]- Original sentence
> "In this parallel three-group pragmatic randomized clinical trial, 238 outpatient physicians, representing 14 specialties, were assigned 1:1:1 via covariate-constrained randomization (balancing on time-in-note, baseline burnout score, and clinic days per week) to either one of two AI scribe applications — Microsoft Dragon Ambient eXperience (DAX) Copilot or Nabla — or a usual-care control group from November 4, 2024, to January 3, 2025." ([Lukac et al. 2025, NEJM AI](https://pubmed.ncbi.nlm.nih.gov/41497288/))

<span style="color:#E07B1A">Follow the three arrows down: 79 doctors got DAX, 79 got Nabla, 80 carried on as before (</span>[trial design](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Enrolled%20physicians%20%28N%3D238%29)<span style="color:#E07B1A">).</span>
<span style="color:#E07B1A">The study ran for two months, from 4 November 2024 to 3 January 2025.</span>

<span style="color:#9A4700">Because chance decided who got which tool, any difference between the groups after two months is down to the tool.</span>
<span style="color:#9A4700">So what did they measure?</span>

---

# 3. The one number they promised to report first

<span style="color:#4A1F7A">Every trial names one primary outcome before it starts.</span>
<span style="color:#4A1F7A">Here it was time-in-note: the minutes a doctor spends writing each note, read automatically from the Epic record system (</span>[Measures](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=The%20prespecified%20primary%20outcome%20was%20documentation%20time)<span style="color:#4A1F7A">).</span>

> [!quote]- Original sentence
> "The prespecified primary outcome was documentation time, specifically the amount of time spent writing each note, routinely measured by an Epic Signal EHR utilization metric (time-in-note)." ([Lukac et al. 2025, Methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/))

<span style="color:#7B3FB5">Notice one detail in the design: the first month was treated as practice, and only the second month was compared with each doctor's own six-month baseline (</span>[Measures](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=We%20allowed%201%20month%E2%80%99s%20lead%20time)<span style="color:#7B3FB5">).</span>

<span style="color:#A066D3">Now look at the result.</span>

---

# 4. Only one scribe saved time

![[attachments/231226-Lukac-abstract-primary-outcome.png|560]]
<span style="color:grey">Source: Lukac et al. 2025, NEJM AI, abstract on PubMed, the primary result highlighted.</span>

<span style="color:#1E8E4E">You would expect both scribes to win.</span>
<span style="color:#1E8E4E">Only one did.</span>

| Group | Change in note time, month 2 vs baseline | Versus control |
|---|---|---|
| <span style="color:#14693A">Nabla</span> | <span style="color:#14693A">4 min 30 s to 3 min 49 s (about 41 s less)</span> | <span style="color:#14693A"><mark>−9.5% (95% CI −17.2% to −1.8%; P = 0.02)</mark></span> |
| <span style="color:#1E8E4E">DAX</span> | <span style="color:#1E8E4E">4 min 29 s to 4 min 6 s (about 23 s less)</span> | <span style="color:#1E8E4E">−1.7% (95% CI −9.4% to +5.9%; P = 0.66), no clear change</span> |
| <span style="color:#3BAA6A">No scribe</span> | <span style="color:#3BAA6A">4 min 22 s to 4 min 4 s (about 18 s less)</span> | <span style="color:#3BAA6A">the comparison line</span> |

> [!quote]- Original sentence
> "time-in-note declined by an estimated 18 seconds (from 4 minutes 22 seconds to 4 minutes 4 seconds) in the control group, 23 seconds (from 4 minutes 29 seconds to 4 minutes 6 seconds) in the DAX group, and 41 seconds (from 4 minutes 30 seconds to 3 minutes 49 seconds) in the Nabla group." ([Lukac et al. 2025, Results](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=time%2Din%2Dnote%20declined%20by%20an%20estimated%2018%20seconds))

<span style="color:#3BAA6A">Look at the control row before you celebrate.</span>
<span style="color:#3BAA6A">Doctors with no scribe also got faster, by 18 seconds a note, which is why the trial compares against them and not against zero.</span>

<span style="color:#14693A">Burnout scores moved in a hopeful direction for both scribes, but the authors did not run hypothesis tests on those secondary outcomes and ask for larger trials before anyone leans on them (</span>[abstract](https://pubmed.ncbi.nlm.nih.gov/41497288/#:~:text=Increases%20in%20total%20Mini%2DZ)<span style="color:#14693A">).</span>

<span style="color:#1E8E4E">So is 9.5% the true saving?</span>

---

# 5. The catch

<span style="color:#0A5E63">Two things make even that number generous.</span>

<span style="color:#0E8A8F">First, the clock.</span>
<span style="color:#0E8A8F">Epic's time-in-note does not count minutes spent editing the draft inside the scribe's own app, and the authors say the saving "may represent an overestimation" (</span>[Limitations](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=Epic%E2%80%99s%20Signal%20metrics%20do%20not%20account%20for%20platform%20time)<span style="color:#0E8A8F">).</span>

> [!quote]- Original sentence
> "we learned midway through the trial that Epic's Signal metrics do not account for platform time. Hence, reported time savings for time-in-note may represent an overestimation. This underrecognized limitation affects all AI scribe studies reporting Epic's Signal metrics." ([Lukac et al. 2025, Strengths and limitations](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/))

<span style="color:#2BA9AE">Second, uptake.</span>
<span style="color:#2BA9AE">DAX was used in 33.5% of visits and Nabla in 29.5%, and about 15% of doctors never switched theirs on (</span>[Participants](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/#:~:text=DAX%20was%20used%20at%208271%20of%2024%2C696)<span style="color:#2BA9AE">).</span>
<span style="color:#2BA9AE">The analysis still counts every doctor in the group they were assigned to, which is the honest way to analyse a trial, but it means the result describes "being offered a scribe", not "using one at every visit".</span>

<span style="color:#0A5E63">Add the usual limits: one academic centre, English-only visits, two winter months.</span>

<span style="color:#0E8A8F">So does the saving hold up on a hospital ward, outside the United States?</span>

---

# 6. Next episode

<span style="color:#8E1B5E">Episode 3 opens the NHS trial led by Great Ormond Street Hospital across London sites (</span>[GOSH news](https://www.gosh.nhs.uk/news/researchgosh-led-trial-of-ai-scribe-technology-shows-transformative-benefits-for-patients-and-clinicians-across-london/)<span style="color:#8E1B5E">).</span>

---

# 7. What to take away

- **<span style="color:#7A5C00">Only one of two products saved time, about 41 seconds a note.</span>** <span style="color:#7A5C00">The result depends on the product, not on "AI scribes" as a class.</span>
- **<span style="color:#A67C00">Compare against the control, not against zero.</span>** <span style="color:#A67C00">Doctors with no scribe also got faster.</span>
- **<span style="color:#C99700">Ask what the clock measures.</span>** <span style="color:#C99700">Time inside the scribe app was invisible to this trial.</span>

---

# 8. Source

- <span style="color:#0B4FA8">Lukac PJ, Turner W, Vangala S, et al. Ambient AI Scribes in Clinical Practice: A Randomized Trial. *NEJM AI* 2025;2(12).</span> [doi 10.1056/AIoa2501000](https://doi.org/10.1056/AIoa2501000) <span style="color:#0B4FA8">· open author manuscript</span> [PMC12768499](https://pmc.ncbi.nlm.nih.gov/articles/PMC12768499/) <span style="color:#0B4FA8">· trial registration NCT06792890. Funded by the UCLA Department of Medicine and others, as stated in the abstract.</span>

---

# 9. Get the next episode by email

<span style="color:#9A4700">One short guided reading like this, every day, across medical technology, business, research, sport and personal development.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>

<span style="color:grey">Reel voice: Chatterbox (open-source TTS). Music: "Brightly Fancy" by Kevin MacLeod (incompetech.com), CC BY 4.0. Quotations from Lukac et al. 2025 are used for commentary with credit; the diagram is our own.</span>
