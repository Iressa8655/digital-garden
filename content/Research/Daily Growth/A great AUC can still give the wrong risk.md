---
title: "A great AUC can still give the wrong risk"
date: 2026-12-20
tags: [research, methods, prediction-models, calibration, daily-growth]
category: Research
cover: 201226-cover-research.png
topic: Prediction models
description: "A guided reading of Van Calster and colleagues on calibration, and why a model with a high AUC can still tell patients the wrong risk."
---

<div style="display:flex; gap:20px; flex-wrap:wrap; align-items:flex-start">
<iframe src="https://www.youtube.com/embed/DGEtWu7jLog" title="60-second reel on YouTube Shorts" width="260" height="462" style="width:260px; height:462px; border:0; border-radius:12px" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
<div style="flex:1; min-width:240px">

<span style="color:#0B4FA8">📄</span> **<span style="color:#0B4FA8">Today's paper worth reading</span>**

<span style="color:#1A6FDB">Van Calster B, McLernon DJ, van Smeden M, Wynants L, Steyerberg EW. *Calibration: the Achilles heel of predictive analytics.* BMC Medicine, 2019.</span> [Open access on PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6912996/)

<span style="color:#3F8AE8">📱 The 60-second reel is on the left.</span>

</div>
</div>

---

# 1. Start with one sentence

<span style="color:#0B4FA8">Let's open Van Calster and colleagues' paper in *BMC Medicine* at its abstract.</span>
<span style="color:#0B4FA8">One sentence there sets up everything below.</span>

![[attachments/201226-research-vancalster-harmful.png|560]]  
<span style="color:grey">Source: Van Calster et al. 2019, BMC Medicine, abstract ([PMC6912996](https://pmc.ncbi.nlm.nih.gov/articles/PMC6912996/#:~:text=poorly%20calibrated%20algorithms%20can%20be%20misleading)).</span>

> [!quote]- Original sentence
> "Herein, we argue that this needs to change immediately because poorly calibrated algorithms can be misleading and potentially harmful for clinical decision-making."

<span style="color:#3F8AE8">Two words carry the paper.</span>
**<span style="color:#3F8AE8">Discrimination</span>** <span style="color:#3F8AE8">asks whether patients with the event get higher risks than patients without it, and it is usually measured by the AUC.</span>
**<span style="color:#3F8AE8">Calibration</span>** <span style="color:#3F8AE8">asks whether the risk number itself is right, so that of all patients told "20%", about 20% really have the event.</span>
<span style="color:#3F8AE8">Most papers report the first.</span>
<span style="color:#3F8AE8">Why does the second matter, if the first looks good?</span>

---

---

# 2. Two models with the same AUC

## 2.1 The numbers that look the same

<span style="color:#4A1F7A">Look at the highlighted sentence below.</span>
<span style="color:#4A1F7A">Two UK models predict the 10-year risk of cardiovascular disease, validated in 2 million patients.</span>

![[attachments/201226-research-vancalster-auc.png|560]]  
<span style="color:grey">Source: Van Calster et al. 2019, BMC Medicine, main text ([PMC6912996](https://pmc.ncbi.nlm.nih.gov/articles/PMC6912996/#:~:text=An%20external%20validation%20study%20of%20these%20models)).</span>

> [!quote]- Original sentence
> "An external validation study of these models in 2 million patients from the United Kingdom indicated that QRISK2–2011 was well calibrated and had an AUC of 0.771, whereas NICE Framingham was overestimating risk, with an AUC of 0.776."

<span style="color:#A066D3">An AUC of 0.771 against 0.776.</span>
<span style="color:#A066D3">On discrimination alone, you could not choose between them.</span>
<span style="color:#A066D3">So what happens when a clinician uses each one to decide who gets treated?</span>

## 2.2 The decisions that are not the same

<span style="color:#14693A">Now read on to the next two sentences.</span>

![[attachments/201226-research-vancalster-206.png|560]]  
<span style="color:grey">Source: Van Calster et al. 2019, BMC Medicine, main text ([PMC6912996](https://pmc.ncbi.nlm.nih.gov/articles/PMC6912996/#:~:text=When%20using%20the%20traditional%20risk%20threshold)).</span>

> [!quote]- Original sentence
> "When using the traditional risk threshold of 20% to identify high-risk patients for intervention, QRISK2–2011 would select 110 per 1000 men aged between 35 and 74 years. On the other hand, NICE Framingham would select almost twice as many (206 per 1000 men) because a predicted risk of 20% based on this model actually corresponded to a lower event rate."

<span style="color:#3BAA6A">At the same 20% threshold, one model selects 110 men per 1000 and the other 206.</span>
<mark>The AUCs are almost equal, yet one model would send almost twice as many men for treatment.</mark>
<span style="color:#14693A">The authors' own summary is that overestimation of risk leads to overtreatment, and underestimation to undertreatment.</span>
<span style="color:#14693A">If calibration matters this much, how often do studies check it?</span>

---

---

# 3. How often calibration is checked

<span style="color:#0A5E63">Let's open a second paper by the same group, a systematic review of studies comparing logistic regression with machine learning.</span>

![[attachments/201226-research-christodoulou-79.png|560]]  
<span style="color:grey">Source: Christodoulou et al. 2019, Journal of Clinical Epidemiology, abstract ([PubMed 30763612](https://pubmed.ncbi.nlm.nih.gov/30763612/#:~:text=Calibration%20was%20not%20addressed)).</span>

> [!quote]- Original sentences
> "We included 71 of 927 studies." … "Sixty-four (90%) studies used the area under the receiver operating characteristic curve (AUC) to assess discrimination. Calibration was not addressed in 56 (79%) studies."

<span style="color:#2BA9AE">Put the two numbers side by side.</span>
<span style="color:#2BA9AE">90% of the studies reported the AUC.</span>
<mark>79% did not address calibration at all.</mark>
<span style="color:#0A5E63">So what are authors now asked to report?</span>

---

---

# 4. What the reporting guideline now asks

<span style="color:#8E1B5E">TRIPOD+AI, published in the *BMJ* in 2024, is the reporting guideline for prediction model studies that use regression or machine learning.</span>
<span style="color:#8E1B5E">Look at item 12e in its checklist.</span>

![[attachments/201226-research-tripodai-12e.png|560]]  
<span style="color:grey">Source: Collins et al. 2024, TRIPOD+AI statement, BMJ, Table 2, item 12e ([PMC11019967](https://pmc.ncbi.nlm.nih.gov/articles/PMC11019967/#:~:text=Specify%20all%20measures%20and%20plots%20used)).</span>

> [!quote]- Original sentence
> "Specify all measures and plots used (and their rationale) to evaluate model performance (eg, discrimination, calibration, clinical utility) and, if relevant, to compare multiple models"

<span style="color:#DA5FA8">Calibration sits in the same line as discrimination.</span>
<span style="color:#DA5FA8">The very next item, 12f, asks authors to describe any model updating, such as recalibration.</span>
<span style="color:#DA5FA8">What does a calibration check actually look like?</span>

---

---

# 5. What a calibration plot shows

## 5.1 The shapes of miscalibration

<span style="color:#0B4FA8">Look at Figure 1 of the paper.</span>
<span style="color:#0B4FA8">The x-axis is the predicted risk, and the y-axis is the observed proportion of events.</span>
<span style="color:#0B4FA8">A well-calibrated model sits on the diagonal.</span>

![[attachments/201226-research-vancalster-fig1.jpg|460]]  
<span style="color:grey">Source: Van Calster et al. 2019, BMC Medicine, Figure 1 (open access, CC BY 4.0).</span>

> [!quote]- Original caption
> "Illustrations of different types of miscalibration. Illustrations are based on an outcome with a 25% event rate and a model with an area under the ROC curve (AUC or c-statistic) of 0.71. Calibration intercept and slope are indicated for each illustrative curve. a General over- or underestimation of predicted risks. b Predicted risks that are too extreme or not extreme enough"

<span style="color:#3F8AE8">Notice that every curve in this figure comes from a model with the same AUC of 0.71.</span>
<span style="color:#3F8AE8">Panel a shows risks that are too high or too low across the board, which the</span> **<span style="color:#3F8AE8">calibration intercept</span>** <span style="color:#3F8AE8">captures (target 0).</span>
<span style="color:#3F8AE8">Panel b shows risks that are too extreme or too timid, which the</span> **<span style="color:#3F8AE8">calibration slope</span>** <span style="color:#3F8AE8">captures (target 1).</span>

## 5.2 A real model, before and after

<span style="color:#9A4700">Figure 2 moves from theory to a real model for obstructive coronary artery disease.</span>

![[attachments/201226-research-vancalster-fig2.jpg|420]]  
<span style="color:grey">Source: Van Calster et al. 2019, BMC Medicine, Figure 2, adapted by the authors from Edlinger et al. (CC BY-NC 4.0).</span>

> [!quote]- Original sentences
> "The algorithm had an AUC of 0.69. Calibration suggested a combination of overestimated (intercept − 1.04) and overly extreme risk predictions (slope 0.63) (Fig. 2 a). Calibration was improved by refitting the model, i.e., by re-estimating the predictor coefficients (Fig. 2 b)."

<span style="color:#E07B1A">Panel a is the model as published, applied to patients in Innsbruck.</span>
<span style="color:#E07B1A">Panel b is the same model after refitting.</span>
<span style="color:#E07B1A">So what is the one thing to carry into your next paper or journal club?</span>

---

---

# 6. What to take away

<span style="color:#4A1F7A">The authors put it in one sentence early in the paper.</span>

![[attachments/201226-research-vancalster-overlooked.png|560]]  
<span style="color:grey">Source: Van Calster et al. 2019, BMC Medicine, main text ([PMC6912996](https://pmc.ncbi.nlm.nih.gov/articles/PMC6912996/#:~:text=It%20is%20often%20overlooked%20that%20estimated%20risks)).</span>

> [!quote]- Original sentence
> "It is often overlooked that estimated risks can be unreliable even when the algorithms have good discrimination."

- **<span style="color:#A066D3">The AUC tells you who ranks higher.</span>** <span style="color:#A066D3">It does not tell you whether "20%" means 20%.</span>
- **<span style="color:#4A1F7A">Two models with the same AUC can lead to different treatment decisions.</span>** <span style="color:#4A1F7A">QRISK2 and Framingham showed it at scale.</span>
- **<span style="color:#7B3FB5">When you read or write a prediction paper, look for the calibration plot,</span>** <span style="color:#7B3FB5">with its intercept and slope, as TRIPOD+AI item 12e asks.</span>

---

# 7. Sources

- <span style="color:#14693A">Van Calster B, McLernon DJ, van Smeden M, Wynants L, Steyerberg EW. Calibration: the Achilles heel of predictive analytics. *BMC Med*, 2019;17:230.</span> [doi:10.1186/s12916-019-1466-7](https://doi.org/10.1186/s12916-019-1466-7) <span style="color:#14693A">·</span> [PMC6912996](https://pmc.ncbi.nlm.nih.gov/articles/PMC6912996/) <span style="color:#14693A">· iCite RCR 104.7</span>
- <span style="color:#1E8E4E">Christodoulou E, Ma J, Collins GS, Steyerberg EW, Verbakel JY, Van Calster B. A systematic review shows no performance benefit of machine learning over logistic regression for clinical prediction models. *J Clin Epidemiol*, 2019;110:12-22.</span> [doi:10.1016/j.jclinepi.2019.02.004](https://doi.org/10.1016/j.jclinepi.2019.02.004) <span style="color:#1E8E4E">·</span> [PubMed 30763612](https://pubmed.ncbi.nlm.nih.gov/30763612/) <span style="color:#1E8E4E">· iCite RCR 80.7</span>
- <span style="color:#3BAA6A">Collins GS, et al. TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ*, 2024.</span> [doi:10.1136/bmj-2023-078378](https://doi.org/10.1136/bmj-2023-078378) <span style="color:#3BAA6A">·</span> [PMC11019967](https://pmc.ncbi.nlm.nih.gov/articles/PMC11019967/) <span style="color:#3BAA6A">· iCite RCR 849.6</span>

<span style="color:grey">RCR (Relative Citation Ratio) from NIH iCite, queried 20 December 2026; 1.0 is the field average.</span>

---

# 8. Get the next one by email

<span style="color:#0A5E63">One short guided reading like this, every day, across medical technology, business, research, sport and personal development.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>

<span style="color:grey">Reel voice: elevenlabs.io. Music: "Ascending the Vale" by Kevin MacLeod (incompetech.com), CC BY 4.0. Figures and quotations: Van Calster et al. 2019, Christodoulou et al. 2019 and Collins et al. 2024, used for commentary with credit.</span>
