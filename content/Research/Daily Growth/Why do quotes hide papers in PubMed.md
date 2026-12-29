---
title: "Why do quotes hide papers in PubMed?"
date: 2026-12-29
tags: [research, literature-search, pubmed, mesh, daily-growth]
category: Research
area: Literature search
topic: Phrase searching and Automatic Term Mapping in PubMed
cover: 291226-cover-res.png
description: "Heart attack finds about 335,000 PubMed records. In quotes, about 6,000. Quotes switch off PubMed's help, so add the doctors' term yourself."
reel: 291226-res.mp4
ig: https://www.instagram.com/reel/DhhKQTpsJXJ/
---

![[291226-res.mp4]]

**Short answer: quotes tell PubMed to search those exact words and nothing else. That switches off the help that adds the doctors' term, so keep the quotes and add the doctors' term yourself.**

- **The surprise.** Heart attack with no quotes found 334,907 records on 29 December 2026. In quotes, 6,256.
- **Why.** Without quotes, PubMed quietly adds *myocardial infarction* and its subject heading. Quotes turn that off.
- **What to type.** `"heart attack" OR "myocardial infarction"` found 317,485.

---

# 1. Same two words, two very different answers

Let's start with the two searches side by side.
Same words, same day, same database.
The only change is two quote marks.

![[attachments/291226-res-hook.png|560]]

<span style="color:grey">PubMed searches for heart attack, without and with quotes, 29 December 2026. Screenshots from [PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=heart+attack).</span>

So where did more than 300,000 records go?

---

# 2. What PubMed is

PubMed is the free search engine for medical research, run by the US National Library of Medicine.
Before you start a study, or write a review, you search it to find what has already been written on your question.

![[attachments/291226-res-nlm1.jpg|560]]

<span style="color:grey">The National Library of Medicine, Bethesda, Maryland. Photo: Chris Spielmann, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NIH_national_library_of_medicine_(1).jpg), public domain.</span>

Most of us learned one trick early: put a phrase in quotes and the search gets more exact.
Fewer results, but better ones.
That sounds right, so why does it lose so much?

![[attachments/291226-res-pubmed-quoted.jpg|560]]

<span style="color:grey">The quoted search, 29 December 2026. Screenshot from [PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=%22heart+attack%22).</span>

---

# 3. The helper you switch off

When you type words with no quotes, PubMed does not search them as typed.
It first checks them against its own lists, and the first list is MeSH, the subject headings the library uses to file every paper.
PubMed calls this Automatic Term Mapping.

> [!quote]- 📄 PubMed User Guide
> "Untagged terms that are entered in the search box are matched (in this order) against a Subject translation table (including MeSH (Medical Subject Headings) ), a Journals translation table, the Author index, and an Investigator (Collaborator) index." ([PubMed User Guide](https://pubmed.ncbi.nlm.nih.gov/help/#:~:text=Untagged%20terms%20that%20are%20entered%20in%20the%20search%20box))

For heart attack, this is what PubMed actually searched (its own "Search details"):

`"myocardial infarction"[MeSH Terms] OR ("myocardial"[All Fields] AND "infarction"[All Fields]) OR "myocardial infarction"[All Fields] OR ("heart"[All Fields] AND "attack"[All Fields]) OR "heart attack"[All Fields]`

Put the words in quotes, and all of that is gone.
Only `"heart attack"[All Fields]` is left.

![[attachments/291226-res-d-atm.png|620]]

<span style="color:grey">What PubMed adds without quotes, and what quotes switch off. Our own diagram.</span>

The guide says so in two sentences.

[PubMed User Guide, Searching for a phrase](https://pubmed.ncbi.nlm.nih.gov/help/#:~:text=You%20can%20bypass%20ATM%20and%20search%20for%20a%20specific%20phrase)![[attachments/291226-res-guide-bypass.png|420]]

[PubMed User Guide, Searching for a phrase](https://pubmed.ncbi.nlm.nih.gov/help/#:~:text=When%20you%20enter%20search%20terms%20as%20a%20phrase)![[attachments/291226-res-guide-mesh.png|420]]

> [!quote]- 📄 PubMed User Guide
> "You can bypass ATM and search for a specific phrase using the following formats: Enclose the phrase in double quotes"
> "When you enter search terms as a phrase, PubMed will not perform automatic term mapping that includes the MeSH term and any specific terms indented under that term in the MeSH hierarchy."

So who gets left out?

---

# 4. The top result uses the doctors' term

Look at the first result for heart attack without quotes.
Its title says *myocardial infarction*, the term doctors write in papers.

![[attachments/291226-res-d-top.png|620]]

<span style="color:grey">Top result for heart attack, 29 December 2026: Salari N et al., BMC Cardiovascular Disorders 2023, [PMID 37087452](https://pubmed.ncbi.nlm.nih.gov/37087452/). Screenshot from PubMed.</span>

Papers are mostly written in the doctors' term.
An exact search for the everyday words reaches only the papers that happen to use them.

---

# 5. Get them back

You do not have to give up quotes.
Keep them, and add the doctors' term yourself with OR.

![[attachments/291226-res-d-counts.png|620]]

<span style="color:grey">PubMed record counts, 29 December 2026, from our notebook. Our own chart.</span>

| Search | Records, 29 Dec 2026 |
|---|---|
| heart attack | 334,907 |
| "heart attack" | 6,256 |
| "heart attack" OR "myocardial infarction" | 317,485 |

The last search is smaller than the first because it drops loose matches such as *heart* and *attack* anywhere in a record, and the narrower headings filed under myocardial infarction.
For a full review, the usual next step is to add the MeSH heading itself, `"Myocardial Infarction"[Mesh]`, beside your text words.

One more trap from the same guide: if your quoted phrase is not in PubMed's phrase index, the quotes are ignored, and the message "Quoted phrase not found in phrase index" appears at the top of the results.

---

# 6. Check the numbers yourself

Counts grow every day, so yours will be a little higher.
This is the code we ran, using PubMed's free E-utilities.

```python
import json
import time
import urllib.parse
import urllib.request

# NCBI E-utilities search endpoint
ESEARCH = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi"

SEARCHES = [
    'heart attack',
    '"heart attack"',
    '"heart attack" OR "myocardial infarction"',
]

for term in SEARCHES:
    # Ask PubMed for the count and its own translation of the search
    query = urllib.parse.urlencode(
        {'db': 'pubmed', 'term': term, 'retmode': 'json', 'retmax': 0}
    )
    with urllib.request.urlopen(f'{ESEARCH}?{query}') as reply:
        result = json.load(reply)['esearchresult']
    print(term, result['count'], result.get('querytranslation', ''))
    # NCBI allows at most 3 requests a second without a key
    time.sleep(0.5)
```

---

# 7. The one thing to keep

![[attachments/291226-res-d-take.png|620]]

<span style="color:grey">Our own diagram.</span>

**Quotes mean exact words only. Add the doctors' term yourself.**

![[attachments/291226-res-nlm7.jpg|560]]

<span style="color:grey">The National Library of Medicine. Photo: Chris Spielmann, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NIH_national_library_of_medicine_(7).jpg), public domain.</span>

---

# 8. Sources

- National Library of Medicine. [PubMed User Guide](https://pubmed.ncbi.nlm.nih.gov/help/), sections Automatic Term Mapping and Searching for a phrase. Last updated 30 September 2026.
- PubMed searches run on 29 December 2026: [heart attack](https://pubmed.ncbi.nlm.nih.gov/?term=heart+attack), ["heart attack"](https://pubmed.ncbi.nlm.nih.gov/?term=%22heart+attack%22), ["heart attack" OR "myocardial infarction"](https://pubmed.ncbi.nlm.nih.gov/?term=%22heart+attack%22+OR+%22myocardial+infarction%22).
- Salari N, et al. [The global prevalence of myocardial infarction: a systematic review and meta-analysis](https://pubmed.ncbi.nlm.nih.gov/37087452/). BMC Cardiovascular Disorders 2023.

<span style="color:grey">Reel voice: Chatterbox (open-source TTS). Music: "Carefree" by Kevin MacLeod (incompetech.com), CC BY 4.0.</span>

<iframe src="https://hhealthaidaily.substack.com/embed" width="100%" height="320" style="border:1px solid #EEE; background:white;" frameborder="0" scrolling="no"></iframe>
