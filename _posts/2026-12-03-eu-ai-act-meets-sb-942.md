---
categories:
- AI
- Opinion
date: 2026-12-03
description: The EU AI Act's transparency rules and California's AI Transparency Act
  (SB 942) are both live now. Here is what small and mid-sized companies actually
  need to label, disclose, and watermark, how the two regimes differ, and a short
  checklist.
img: posts/20261203/eu-california-banner.jpg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Opinion & Industry Analysis
- Privacy & Ethics
title: 'Two Labels, Two Continents: The EU AI Act Meets California''s SB 942'
---

In September 2024 I wrote about the California AI Transparency Act and asked whether anyone could actually enforce it. I also told you to mark your calendars for January 1st, 2026. Well, I got the date wrong, or more accurately, the legislature moved it on me. That is a good reminder of something I tell people about regulation: always read the amendments, because the headline date can move.

<!-- VATCHE: add a personal story about a compliance deadline or regulation that moved on you here -->

So this is the follow-up. The European Union's AI Act now has transparency obligations that apply to a lot of companies, California's law has its own version, and if you run a small or mid-sized company that builds or uses generative AI, you are probably wondering which of these actually touches you. I went through the primary sources and tried to separate what is confirmed from what is still being argued about by law firms and compliance vendors. Where I couldn't confirm something, I say so.

*Disclaimer: I am not a lawyer and this is not legal advice. Laws get amended, and the details matter. Check the actual text and talk to counsel before you make compliance decisions.*

Quick terminology before we go further. A **provider** is whoever builds or sells the AI system (think OpenAI, or a startup that ships an image generator). A **deployer** is whoever uses an AI system in their own business or publishes its output (think a marketing team that generates ads). **Provenance** means a record of where a piece of content came from and how it was made. **C2PA** (the Coalition for Content Provenance and Authenticity) is an industry standard for attaching tamper-evident provenance metadata to files, sometimes called Content Credentials. A **watermark** is a signal embedded in the content itself, often invisible to people but detectable by software, which is different from metadata that can be stripped by simply re-saving the file.

## The EU Side: Did the Omnibus Delay This?

**Short answer: the high-risk rules slipped, the transparency rules mostly did not.** The EU's "Digital Omnibus on AI" was adopted as [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng). It was adopted on 8 July 2026, published in the Official Journal on 24 July 2026, and entered into force on 27 July 2026, three days later. It pushed the date for stand-alone high-risk systems (the Annex III list, which covers things like hiring and credit scoring) to 2 December 2027, and for high-risk AI embedded in regulated products (Annex I) to 2 August 2028. I confirmed those dates in the recitals and in the amended Article 113 text.

Article 50, the transparency article, was not postponed in the way the high-risk rules were. The Commission's own page says the transparency obligations apply from 2 August 2026. There is one carve-out that matters to anyone who already had a generative product on the market: the Omnibus adds a transitional paragraph to Article 111 saying providers of systems generating synthetic audio, image, video or text that were placed on the market before 2 August 2026 "shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026." In plain language: if your generative system was already live, you got roughly four extra months to get the machine-readable marking in place. New systems got no such grace.

## What Article 50 Actually Requires

I read the summary of the article and cross-checked it against the Commission materials. It breaks into four duties that map to different roles. You can read the regulation yourself on [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng).

**Chatbots and interactive AI (Article 50(1)).** If you provide an AI system that talks directly to people, it has to be designed so they know they're dealing with an AI, unless that is obvious from context. If you deploy a support bot, check that your vendor has this covered and that your own UI doesn't dress it up as a human named "Jessica."

**Marking synthetic content (Article 50(2)).** Providers of systems that generate synthetic audio, image, video or text must make sure the output is "marked in a machine-readable format and detectable as artificially generated or manipulated." There are exceptions for assistive editing and for systems that don't substantially alter the input. This one falls on providers. If you only use someone else's model through an API, the marking is mostly your vendor's job, but you should confirm they do it and that you don't strip it.

**Deepfakes and public-interest text (Article 50(4)).** Deployers have to disclose when they publish a deepfake, meaning AI-generated or manipulated content that realistically resembles real people, places or events. For clearly artistic, satirical or fictional work, the disclosure can be lighter. Deployers also must disclose AI-generated text published to inform the public on matters of public interest, unless a human reviewed or edited it and someone holds editorial responsibility.

**Emotion recognition and biometric categorization (Article 50(3)).** Deployers have to inform the people exposed to these systems. Most small companies won't be here, but if your product touches this, it deserves its own legal review.

And the timing rule: the information must be given at the latest at the first interaction or exposure, in a clear and distinguishable way.

For penalties, Article 99(4) sets fines of up to EUR 15,000,000 or up to 3% of worldwide annual turnover, whichever is higher, for non-compliance with the listed operator obligations, and Article 99(6) says for SMEs and start-ups the fine is the lower of the two. That SME rule is real, and it is more forgiving than it sounds only if a regulator uses it as intended.

## The Code of Practice and the Guidelines

The Commission published a final [Code of Practice on marking and labelling AI-generated content](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content) on 10 June 2026. It has two sections: one for providers (marking and detection) and one for deployers (labelling deepfakes and AI-generated text). Signing it is voluntary. The Commission's page is explicit that the Article 50 obligations themselves are binding either way. Signatories can use the code to show compliance, and everyone else has to show their own measures are adequate. The page says about 190 organisations had signed by the end of July 2026, and it offers an optional set of EU icons that deployers can use for labelling.

Law-firm and regulator summaries (DLA Piper and Germany's Bundesnetzagentur, among them) describe the code as expecting providers to use at least two layers of machine-readable marking, for example metadata plus a watermark, since no single technique is robust enough. That wording comes from those summaries and is not a verbatim quote from the code text. The Commission also adopted and published its non-binding guidelines on Article 50 on 20 July 2026, so those are final now and no longer a draft.

## The California Side: When Did SB 942 Actually Start?

My original post said January 1, 2026. That changed. Multiple sources report that AB 853, signed in October 2025, delayed the operative date of the [California AI Transparency Act](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB853) to August 2, 2026, which interestingly is the same day the EU transparency rules kicked in. AB 853 also added later phases for other parts of the supply chain: large online platforms and AI model hosting sites in 2027, and capture-device makers (cameras and phones) in 2028.

It then moved again. Law-firm coverage from Kelley Drye describes California's SB 1000 as an urgency bill that "remove[s] the one million monthly visitor/user threshold from the definition of 'covered provider'," "eliminates the requirement to offer manifest (i.e., visible) disclosures," while "retaining the obligation to embed latent (i.e., machine-readable) provenance disclosures." Secondary sources say it was signed on September 30, 2026 and took effect immediately, and that it renamed the free "AI detection tool" to a "disclosure verification tool."

That is a big deal for the point I made in 2024. I complained that the million-user threshold meant the law only reached big companies, and that a private deepfake maker slipped through. If SB 1000 is as described, the size loophole is gone for providers of publicly accessible generative AI in California, and the visible label requirement is gone with it. The penalty stayed the same: $5,000 per violation, with each day of noncompliance counting as a separate violation, enforceable by the Attorney General, city attorneys and county counsel.

## How the Two Regimes Compare

Here is how I would lay them next to each other, with the caveat that the California column rests on secondary sources for the latest amendments.

**Who it targets.** The EU splits duties between providers (marking) and deployers (labelling deepfakes and certain public-interest text), and it reaches anyone placing systems on the EU market or whose output is used there. California's law, as amended, focuses on providers of generative AI systems that are publicly accessible in the state, with later phases for platforms and device makers.

**Visible vs. invisible.** This is the interesting split. The EU wants machine-readable marking from the provider *and* a human-visible disclosure from the deployer for deepfakes and certain text. California, if SB 1000 is as reported, now leans entirely on the machine-readable side and drops the visible option. A company serving both markets will not be able to treat them as one checkbox.

**Detection.** California requires a free, public tool to check whether content came from a provider's system. In the EU, Article 50(2) itself requires outputs to be "marked in a machine-readable format and detectable as artificially generated or manipulated." The specifics of making a detection means available, with human-readable results, come from the Commission's guidelines and the voluntary Code of Practice rather than the statute's own wording.

**Text.** The EU has a specific rule for AI-generated text on public-interest matters, with a human-editorial-responsibility exception. California's duties, as I understand them, are about marking content a provider's system generates, and I have not confirmed how text is handled.

**Penalties.** The EU's headline numbers are much larger (up to EUR 15M or 3% of turnover, with the lower-of rule for SMEs). California's $5,000 is small per violation, but the "per day" language and the possibility of multiple violations per output can add up quickly. I still think $5k is thin as a deterrent for large companies, and I'd bet the first enforcement actions are going to come from the EU side.

## What Small and Mid-Sized Companies Actually Need to Do

My honest read is that most of the technical burden lands on the companies building the models and tools, and that most small companies are deployers who need to avoid breaking what the provider already built in. Here is the practical checklist I would start with.

**1. Figure out your role.** Are you a provider (you build or white-label a generative system and offer it to others) or a deployer (you use one)? Plenty of companies are both, because wrapping a vendor model in your own product can make you a provider for those outputs. That is the question to take to a lawyer.

**2. Inventory where AI generates things customers or the public see.** Chatbots, generated images in marketing, synthetic voice, auto-written articles. Write them down with the vendor and model for each.

**3. Ask your vendors in writing.** Do your generative tools embed machine-readable provenance (C2PA metadata, watermarks, or both)? Do they sign the EU Code of Practice? What do they say about California? Keep the answers.

**4. Don't strip the marking.** Image compression pipelines, CDNs and CMS plugins often remove metadata. Test a generated file end to end and see whether the provenance survives. Metadata alone is fragile, which is exactly why regulators keep talking about layers.

**5. Label deepfakes and public-interest text.** If you publish realistic synthetic people or events, or AI-written text meant to inform the public, add a clear disclosure at first exposure. For text, document the human review and editorial responsibility if you plan to rely on that exception.

**6. Disclose chatbots.** A simple "You're chatting with an AI assistant" at the start of the interaction covers the basic case, unless it is obvious.

**7. If you are a provider, plan the engineering.** Embed provenance in outputs, decide on a watermark approach, and stand up a way for people to verify content. If your product was already live before 2 August 2026, the EU gives you until 2 December 2026 for the marking part. Put that date in the calendar.

**8. Keep records and watch the amendments.** Write down what you decided and why. These laws have already moved twice in a year. Set a reminder to re-check both the Commission's Article 50 guidelines and the California statute.

## My Take

I'm skeptical about how well any of this works in practice, and I said so in 2024. A watermark is only as good as the weakest link in the pipeline, metadata disappears with a screenshot, and bad actors don't sign voluntary codes. What these laws do accomplish is a floor of good behavior from the legitimate companies and a paper trail for when something goes wrong. That has some value, but it won't solve the deepfake problem.

<!-- VATCHE: add a personal story or a specific example of provenance metadata getting stripped (screenshot, social platform upload, etc.) here -->

The part I find genuinely interesting is how the two laws are drifting. The EU is leaning on a layered technical approach plus human-visible labels at the point of publication, while California appears to have moved to a purely machine-readable model that drops the visible label. If both hold, anyone shipping globally ends up building to the stricter union of the two. I'll keep an eye on how enforcement goes, and I'll update this if the facts shift again.

As always, let me know what you think. If you've been through an Article 50 or SB 942 readiness exercise, I'd love to hear how it went. You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).

If you want the original take, here is my earlier post: [The California AI Transparency Act (SB-942)](./the-california-ai-transparency-act-sb-942.html).

**Sources I relied on:**

- [Regulation (EU) 2026/1744 (Digital Omnibus on AI), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)
- [Regulation (EU) 2024/1689 (AI Act), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)
- [European Commission: Code of Practice on transparency of AI-generated content](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content)
- [Digital Omnibus on AI tracker, eudigitalpolicy.eu](https://eudigitalpolicy.eu/instruments/ai-omnibus/)
- [AI Act Article 50 text, artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/50/)
- [AI Act Article 99 text, artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/99/)
- [Kelley Drye on California's 2026 legislative session](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/californias-2026-legislative-session-wraps-a-wave-of-privacy-and-ai-bills-reaches-the-governor-with-key-child-safety-and-ai-measures-signed-into-law)
- [California AI Transparency Act explainer, ailawsbystate.com](https://www.ailawsbystate.com/blog/california-ai-transparency-act-sb-942)
- [AB 853 bill text, leginfo.legislature.ca.gov](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB853)
