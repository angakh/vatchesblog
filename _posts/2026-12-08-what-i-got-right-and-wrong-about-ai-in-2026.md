---
categories:
- Opinion
- AI
date: 2026-12-08
description: A year-end scorecard. I reread what I wrote about AI coding, agents, MCP,
  and AI hype between February 2025 and February 2026, then checked each claim against
  what actually happened in 2026.
img: posts/20261208/year-in-review-banner.jpg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Opinion & Industry Analysis
- Emerging Technologies
title: What I Got Right and Wrong About AI in 2026
---

Every December I tell myself I'm going to look back at what I said about AI and grade it honestly. Most years I skip it, because it's a lot more fun to write about the next thing than to reread the last thing. This year I did it. I went back through my posts from February 2025 through February 2026, pulled out the claims I actually made, and checked them against what happened.

The one year later review of vibe coding was well received, so I decided to do a retrospective of 2026. I like to see whether my thoughts were correct, and if they weren't, why. And if I was correct, I want to know whether it was for the right reasons, or whether I was thinking something else and just happened to be lucky with my prediction.

A note on method before we start. I only list claims I really wrote, and I link to the post so you can check me. For the 2026 side I used primary sources where I could (the company's own announcement, the regulator's own page, the researcher's own writeup) because roundups of AI news disagree with each other constantly. Where I couldn't confirm something, I've said so.

## Claim 1: "AI is the worst it will be, today"

**What I said.** In [Are Coding Skills Following the Typist's Path?](./are-coding-skills-following-the-typists-path.html) (May 2025), I wrote that when people dismissed AI for small context windows or security gaps, one quote always came to mind: "AI is the worst it will be, today." I added that models, platforms, agents, and MCPs were being iterated "at speeds we have never seen before."

**What happened.** On the pace question, I was right. Anthropic released Claude Opus 4.6 on [February 5, 2026](https://www.anthropic.com/news/claude-opus-4-6), and Claude Opus 4.7 on [April 16](https://www.anthropic.com/news/claude-opus-4-7), about ten weeks apart. OpenAI released [GPT-5.5 on April 23](https://openai.com/index/introducing-gpt-5-5/), after GPT-5.2 in December 2025 (the date is from [CNBC's coverage](https://www.cnbc.com/2025/12/11/openai-intros-new-ai-model-gpt-5point2-says-better-at-professional-tasks.html)). Opus 4.6 was Anthropic's first Opus-class model with a 1 million token context window, in beta. That's the "context windows are too small" objection I was arguing against, getting weaker in real time.

**Where I'd mark myself down.** Vendor benchmark scores are vendor-reported, and I've complained about headline statistics on this blog enough to know a leaderboard isn't a verdict.

The release pace is crazy fast now, and it worries me. There are times when I got something to work but did not fully understand how it was built, because of time. A few instances of saying "I'll learn what we did later" add up to not knowing what is going on at all.

## Claim 2: Context limits and quality will improve enough to ease the vibe coding worries

**What I said.** In [Vibe coding: the good, the bad, the inevitable](./vibe-coding-the-good-the-bad-the-inevitable.html) (February 2025), I wrote that "token input and output numbers are always increasing and I think some of these concerns will be alleviated," and that systems like agents, MCP, RAG, and LLMs would get "much better at taking conversation and creating proper applications."

**What happened.** The capacity part came true. Opus 4.6's 1M token window (beta) was a first for that model class, and OpenAI lists a 1M context window for GPT-5.5 in the API. The "creating proper applications" part is harder to grade, and I don't think I can grade it from public vendor claims alone. Anthropic describes Opus 4.7 as a notable improvement on the hardest software engineering tasks, and it says the model checks its own outputs before reporting back. Those are the vendor's words about its own product.

**Where I was too soft.** In that same February 2025 post I wrote that vibe coding "may struggle with more complex projects" and that a 30-file app could take "a turn for the worse." I framed that as a limit that would fade with bigger windows. Looking back, window size was never the whole story. In my May 2025 review of [vibe coding platforms](./vibe-coding-reviews.html) the weak spots were iterative development, complex feature additions, and maintainability, and those are about judgment and structure as much as memory. I'd now say I treated a capacity problem and a quality problem as one problem.

Context windows and the ability of models to handle complex tasks improved by a lot. What worries me is that context switching and the understanding of your codebase have shifted away from us. When we need to ask the LLM to help us understand what is going on, we have a problem.

## Claim 3: The skill that matters is spotting when the AI is wrong

**What I said.** In the vibe coding post I put it this way: "The real skill in vibe coding isn't writing prompts, it's knowing enough to spot when the AI gets it wrong." In January 2026, in [Design Thinking and Software Development](./design-thinking-and-development.html), I cited a case where Lovable-generated apps had security vulnerabilities (170 out of 1,645 in a May 2025 finding by Replit employees Matt Palmer and Kody Low, first reported by Semafor and later assigned CVE-2025-48757) as an example of code that "looked fine, it ran fine, but it was fundamentally broken."

**What happened.** The clearest 2026 evidence for this isn't about vibe coding at all. It's about what happens when you stop reviewing what an AI system installs or runs on your behalf. In late January 2026, attackers published hundreds of malicious "skills" to ClawHub, the marketplace for the OpenClaw agent. The OWASP Agentic Skills Top 10 project page, which attributes the numbers to Koi Security and Antiy CERT, cites 341 malicious skills in the first three days and a final tally of 1,184 across 12 publisher accounts. These are different measurements, so don't read the 341 and the 1,184 as one trend line. Snyk's own [ToxicSkills study](https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/) scanned 3,984 skills in early February and found 76 confirmed malicious ones. It also reported that 36.82% had at least one security flaw of any severity, and 13.4% had a critical-level issue. (Some secondary coverage calls the 1,467 flawed skills "malicious payloads." That isn't what Snyk said.)

I wrote a [guide to Claude Code skills](./claude-code-skills-guide.html) in December 2025, so to be clear: ClawHub is OpenClaw's registry, not Claude Code's. But the lesson carries over. A skill is instructions, sometimes scripts, that an agent follows with your permissions. Install one you haven't read and you're running someone else's code.

**Verdict.** Right in principle, but I undersold it. I was talking about reviewing generated code. In 2026 the more urgent version was reviewing the instructions and extensions you hand your agent.

## Claim 4: Security would be the thing people dismiss, and it would matter

**What I said.** In the typist post, I noted that people dismissed AI because "there are too many security implications." In the RAG Triad post I wrote that "you can't fix what you can't measure," and compared good evaluation to good security practice.

**What happened.** The strongest security story of the year came from the other direction: AI as an attacker's tool, or a defender's. On April 7, 2026, Anthropic announced [Project Glasswing](https://www.anthropic.com/glasswing), built around a model it chose not to release. Anthropic said Claude Mythos Preview had found thousands of zero-day vulnerabilities across every major operating system and browser, and wrote that it does "not plan to make Claude Mythos Preview generally available" until it has safeguards that block the model's most dangerous outputs. Access went to launch partners and others, with up to $100 million in usage credits committed.

The follow-up is the part I think people skipped. In its [May 22 update](https://www.anthropic.com/news/glasswing-initial-update), Anthropic reported that about 50 partners found more than 10,000 high- or critical-severity vulnerabilities in a month. But of 530 bugs disclosed to maintainers, 75 (roughly 14%) had been patched, and some maintainers asked Anthropic to slow down. Anthropic also noted that severity figures were largely the model's own estimates. This is the measurement problem I keep writing about. Finding bugs is now cheap. Triaging, validating, and fixing them is still human work, and that's the bottleneck. By November, independent researcher Patrick Garrity's analysis of Anthropic's own public disclosure dashboard found that patch rates were still lagging badly behind discovery. Those numbers count different things than the May ratio, so I wouldn't compare them directly, but the pattern held.

**Verdict.** I was right that security would be the dismissed objection that came back. I did not predict that the headline would be an unreleased model.

## Claim 5: MCP would become infrastructure, not a fad

**What I said.** I mentioned MCP in the February 2025 vibe coding post, again in May 2025 ("MCPs to my knowledge were not even around when AI was first released to the general public"), and in July 2025 I praised Kiro for shipping with Agent Hooks, Agent Steering, and MCP servers available out of the box. In January 2026 I wrote about how Claude Code uses MCP to connect to Slack and other tools.

**What happened.** The governance picture changed before 2026 even started. On December 9, 2025, Anthropic [donated MCP to the Agentic AI Foundation](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/), a directed fund under the Linux Foundation. According to the [Linux Foundation's announcement](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), it was co-founded by Anthropic, Block, and OpenAI, with MCP, goose, and AGENTS.md as founding projects. In plain terms, no single vendor owns the standard anymore. That's what usually separates a protocol that sticks from one that fades.

I'd flag one thing I did not do: I never said anything about how MCP servers should be secured, and I should have. Trend Micro's July 2025 report, "MCP Security: Network-Exposed Servers Are Backdoors to Your Private Data," found 492 MCP servers with no client authentication or traffic encryption, and a later scan found 1,467 exposed servers, nearly three times as many.

**Verdict.** Mostly right, with a blind spot on security.

## Claim 6: The "95% of AI pilots fail" headline was misleading

**What I said.** In [The '95% AI Failure' Headlines](./nada.html) (August 2025), I argued that MIT NANDA's study used a narrow definition of failure (no "rapid revenue acceleration"), a small sample (52 interviews and 153 survey responses by my count), and that the headline was lazy journalism. I closed with: "If someone tells you 'it's just plug 'n play', run."

**What happened.** I can't give a fair verdict on this from public evidence, and I'd rather say so than pretend. The methodology criticism was about the 2025 study and it stands on its own: a small sample is a small sample. But whether enterprise AI projects delivered measurable returns in 2026 is a separate question, and I haven't found a primary source this year that settles it.

My own experience is on the other side of that headline. AI has fundamentally changed how I work, and I have seen great success in every project that has leveraged it, bar none. I'm not sure what the metrics or implementations behind the 95% figure were, but I have a feeling that either the reporting is wrong or the gap between the implementation and the expectation was wide.

## Two things I never predicted: regulation and open weights

I didn't write about either, so there's nothing to grade, but a scorecard of only wins is a bad scorecard.

**EU AI Act timing.** The EU delayed its own rules. According to the European Parliament's [legislative tracker](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai), the Digital Omnibus on AI (Regulation (EU) 2026/1744) reached provisional agreement on May 7, 2026, passed Parliament on June 16, was adopted by the Council on June 29, and was published in the Official Journal on July 24. Stand-alone high-risk AI systems now apply from December 2, 2027, and high-risk AI embedded in products from August 2, 2028. It entered into force on July 27, 2026, three days after publication.

**Open weights.** The source I trust is [Epoch AI's May 29, 2026 analysis](https://epoch.ai/data-insights/open-closed-eci-gap): since January 2026 the best open-weight models have trailed frontier closed models by about four months on average on its capability index. Epoch's own table has many low-confidence entries and overlapping error bars, so read that as a rough range. Roundups I found gave conflicting model names, dates, and gap numbers, so I'm repeating none of them.

## The scorecard

Here is the scorecard.

| Claim | Verdict |
|---|---|
| 1. AI is the worst it will be, today | **Right.** Pace of progress held. |
| 2. Bigger windows would ease the vibe coding worries | **Right on capacity, too soft on quality.** |
| 3. The key skill is spotting when the AI is wrong | **Right, but I underplayed the agent and extension side.** |
| 4. Security would be the dismissed objection that mattered | **Right, but I missed the shape of the story.** |
| 5. MCP would become infrastructure | **Mostly right, with a security blind spot.** |
| 6. The "95% of AI pilots fail" headline was misleading | **Methodology critique stands. 2026 ROI is unscored.** |

The pattern I see is that I was better at predicting direction than shape. I said the tools would get better, and they did. I said security would matter, and it did, but I didn't see an unreleased model or a malicious marketplace coming.

## What I'm watching in 2027 (opinion)

Everything above was checked against sources. This section is not. It's opinion.

**AI in control.** What I'm watching most is AI being used to control things in the physical and financial world: autonomous drones, cars, weapons, and financial tooling. Almost everything in this post is about software that suggests or writes. These are systems where an AI's output turns directly into an action.

**Agent permissions.** My bet is that the next big problems come from agents with too much access and too little review, not from models being too weak. I give my own agents a lot of access, so I'm part of that bet, which is why I keep a kill switch outside the agent's reach.

**Open weights vs. closed.** Does a four-month gap matter for the work you do? For mine, fit matters more than the gap. A small model tuned for a specific job can beat a frontier model on speed, quality, and cost, and my goal is for my harness to know which model is best for what each subagent is being asked to do.

**The developer role.** In May 2025 I wrote that the question isn't whether you'll have a job as a developer but "what kind of developer will you become when coding is no longer the primary source of your value?" A year and a half later, here is what I believe now. The value has moved from writing code to specifying, delegating, and verifying it, which is how I work today. At the same time, employers are cutting many junior-level jobs.

## The bottom line

The useful habit isn't being right. It's writing the claim down where someone can check it, then checking. If you take one thing from this post, make your own list: three claims you've made about AI this year, and the evidence for and against each. You'll learn more from the ones you got wrong.

<!-- VATCHE: closing line or call to action in your voice. -->

---

*Sources I leaned on for the 2026 facts: Anthropic's announcements for [Claude Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6), [Claude Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7), [Project Glasswing](https://www.anthropic.com/glasswing), and its [May 22 update](https://www.anthropic.com/news/glasswing-initial-update); OpenAI's [GPT-5.5 announcement](https://openai.com/index/introducing-gpt-5-5/); the [Linux Foundation's AAIF announcement](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation); the [European Parliament Digital Omnibus tracker](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai); [Epoch AI's open vs. closed analysis](https://epoch.ai/data-insights/open-closed-eci-gap); [Snyk's ToxicSkills study](https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/); and the [OWASP Agentic Skills Top 10](https://owasp.github.io/www-project-agentic-skills-top-10/) project page.*
