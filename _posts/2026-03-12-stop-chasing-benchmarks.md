---
categories:
- AI
- Opinion
- Data Science & Analytics
date: 2026-03-12
description: Anthropic and OpenAI both announced new frontier models on February 5,
  2026. Here's why teams should stop chasing every release and build a small eval set
  from their own tasks instead.
img: posts/stock/abstract_3.jpeg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Opinion & Industry Analysis
- Data Science & Analytics
- Technical Tutorials
title: 'Two Frontier Models, One Day: Stop Chasing Benchmarks'
---

From the early days of server rooms and antivirus, I remember always hearing 99.9% uptime or 99.9% accuracy. It always bothered me, because I knew no one was ever verifying this information. Were our servers up 99% of the time? Yeah... but does it matter when that 1% failure happens? If it is on a Sunday night at 11:43pm vs the morning of a huge announcement or event? Yeah, so the numbers don't always matter or mean what you think they mean.

Anyone who worked in security in the 2000s remembers the antivirus detection charts. Every vendor had one, every vendor was at the top of their own chart, and the numbers were always a little different depending on whose test lab you believed. The testing wasn't always dishonest. It was just that each vendor picked the test where they looked best, and none of those tests were run on *your* network, with *your* legacy software, and *your* users clicking on *your* particular flavor of bad email. The only way to know how a product behaved in your environment was to put it in your environment.

I thought about that a lot on February 5, 2026, because two of the biggest AI labs shipped flagship models on the same day. Anthropic published [Introducing Claude Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6) and OpenAI published [Introducing GPT-5.3-Codex](https://openai.com/index/introducing-gpt-5-3-codex/). Both pages are dated February 5, 2026. I'm saying that plainly because a few of the roundups I read while researching this had the dates muddled, and I only want to rely on what I could read on the primary pages.

By the end of that week the feeds were full of "which one wins?" takes. This post is my argument for why that's the wrong question for most teams, and what to do instead.

## What Each Company Actually Said

Before I get opinionated, here is what the announcements claim. I'm quoting where I can, because paraphrasing marketing copy is how bias sneaks into a summary.

**Anthropic on Opus 4.6.** The post says the model "achieves the highest score on the agentic coding evaluation Terminal-Bench 2.0" and "leads all other frontier models on Humanity's Last Exam, a complex multidisciplinary reasoning test." (An *agentic* evaluation tests whether a model can carry out multi-step tasks using tools, not just answer a question.) It also says Opus 4.6 outperforms OpenAI's GPT-5.2 by around 144 Elo points on GDPval-AA, a test run independently by Artificial Analysis. Pricing is listed at $5 input and $25 output per million tokens, unchanged from its predecessor, and there is a 1 million token context window in beta on the developer platform.

**OpenAI on GPT-5.3-Codex.** The post says the model "achieves state-of-the-art performance on SWE-Bench Pro" and "far exceeds the previous state-of-the-art performance on Terminal-Bench 2.0." It also says OpenAI is "now running GPT-5.3-Codex 25% faster for Codex users." The appendix lists 56.8% on SWE-Bench Pro, 77.3% on Terminal-Bench 2.0, and 64.7% on OSWorld-Verified.

Notice what happened there. Both companies claim the top spot on Terminal-Bench 2.0, in the sense that each says it leads or far exceeds the previous best. I am not going to tell you who is right, and I'm deliberately not putting two numbers side by side, because the footnotes are where the story is.

## Read the Footnotes (Who Is Saying This, and What's Their Agenda?)

I say this in most of my posts: when you read something, ask who is saying it and what they gain from you believing it. A lab announcing its own model is the oil company releasing its own climate research. That doesn't make the numbers false. It means you read them the way you'd read a vendor's penetration test of its own product.

Here is what the footnotes on those two pages told me.

Anthropic's Terminal-Bench footnote says they report "both scores reproduced on our infrastructure and published scores from other labs," and that runs used the Terminus-2 harness except for OpenAI's Codex CLI. (A **harness** is the scaffolding around the model that feeds it tasks, gives it tools, and scores the result. The same model can score differently in different harnesses.) The same footnote says experiments used a particular resource allocation and 5 to 15 samples per task.

OpenAI's footnote says "All evaluations in the blog were run on GPT-5.3-Codex with xhigh reasoning effort." "Reasoning effort" is a setting that controls how much thinking time the model spends before it answers, and xhigh sits near the top of that dial. The exact ladder varies by model and by tool, so xhigh is not always the highest tier. The tradeoff is consistent, though: the higher you go, the more latency and cost you pay, which is why practitioners tend to save the top settings for hard problems like architecture work, tough debugging and final review passes instead of running everything on them. <!-- VATCHE: feedback received on the xhigh claim; confirm you are happy with this wording. --> I'm not accusing anyone of anything. I'm pointing out that "the score" depends on settings, and the settings used for a benchmark chart may not be the ones you'd run in production.

One more detail from the Anthropic page that I appreciated: it notes a February 23, 2026 update that lowered the Opus 4.6 Humanity's Last Exam with-tools score from 53.1% to 53.0%, after an improved cheating-detection pipeline flagged three more instances. That is a small correction, and I respect that they published it. It is also a reminder that "cheating" is a real category of problem in benchmarks. Models run with web access can sometimes find the answers online, which is why that page mentions a domain blocklist used to decontaminate results. In security terms, that's an integrity problem with the test itself.

So where does that leave us? With two reasonable-looking sets of claims, run in different harnesses, on different settings, on tasks neither of us chose. Useful as a signal that both models are strong. Not useful for deciding what to put in front of your customers.

## Why Chasing Every Release Is a Trap

The pace here is the real issue. Model releases from the major labs now arrive every few months, and sometimes, as we just saw, on the same day. If your team's process is "a new model dropped, let's try it and see if it feels better," you'll spend a lot of engineer time on what amounts to vibes. I wrote about [vibe coding](./vibe-coding-the-good-the-bad-the-inevitable.html) a while back and I still like it for prototyping. But I would not make a production model decision on a vibe.

There are three problems with chasing.

**Public benchmarks measure someone else's tasks.** SWE-Bench Pro is about software engineering problems. Humanity's Last Exam is a multidisciplinary reasoning test. Those are fine proxies for general capability. They don't tell you how a model handles your support tickets, your contract language, your internal API naming conventions, or your codebase's odd patterns.

**Scores shift with the setup.** As the footnotes above show, harness, reasoning effort, sample counts, and tool access all matter. A leaderboard gap can shrink or flip when you change them.

**The labs have an incentive to pick favorable tests.** Same as the antivirus charts. Each announcement leads with the benchmarks where that model looks best, which is what you would expect from a launch post.

I covered a related failure mode in [my post on the MIT NANDA "95% failure" headlines](./nada.html): a statistic travels much further than its methodology does. Benchmark charts do the same thing, the graph gets a screenshot and the fine print or the meaning behind it is gone.

I had a client that had a lot of legal documents that needed to be ingested and later used for fine tuning, RAG, and a slew of other methods to ensure responses were grounded in law, and had the provenance to back it up. When selecting the model to work off of we went with Anthropic, but we always want to have a baseline, or at least something to compare against. We went with an older model from OpenAI. To our surprise, the model from OpenAI did better for this use case. The crazy part was that OpenAI's documentation had it scoring lower for this particular problem, so the fact that it performed better really threw us off.

## The Alternative: Build a Small Eval Set From Your Own Work

An **eval set** is just a collection of test cases with known good answers or clear grading criteria that you run every time something changes. It's the AI equivalent of a regression test suite. If you have ever written unit tests, you already understand the idea.

It doesn't need to be big. I'd rather see a team with 40 carefully chosen cases that they trust than 4,000 auto-generated ones nobody has read. Here is how I'd start.

**1. Pull real tasks.** Take actual inputs from your own system: real support questions, real documents, real pull requests, with sensitive data scrubbed. If you don't have production traffic yet, write the tasks a real user would plausibly send.

**2. Include the ugly cases.** Security people call this adversarial testing, and it applies here. Add the ambiguous question, the question with no answer in your documents, the malformed input, the prompt that tries to get the model to ignore its instructions. Those cases tell you far more than the easy ones.

**3. Decide what "good" means before you run anything.** For each case, write down what a correct answer must contain, or what it must never contain. For code tasks, the grader can be a test suite. For text tasks, it can be a checklist or a second model acting as judge, calibrated against a human reading a sample.

**4. Record cost and latency alongside quality.** A model that's slightly better but twice as slow or three times the price might be the wrong call. Public benchmarks rarely show you this tradeoff for your workload.

**5. Freeze it and version it.** Keep the eval set in source control. When a new model is released, you run the same set, compare, and decide. A new release becomes an afternoon of work instead of a month-long debate.

**6. Re-read the failures yourself.** Aggregate scores hide a lot. Reading twenty failed cases will teach you more than a dashboard will.

## This Is the Same Idea as the RAG Triad

If this sounds familiar, it's because I made the same argument in [Your RAG Pipeline is Lying to You](./rag-triad-evaluation.html). The RAG Triad (Context Relevance, Faithfulness, and Answer Relevance) is a way to break a retrieval-augmented generation system's quality into three measurable parts so you know *which part* is failing. RAG, again, means the system looks up relevant documents first and then has a model write an answer from them.

That post was about diagnosing a pipeline. This one is about choosing the model inside it. The connecting thread is that the same small, trusted set of test queries can answer both questions. If you already have a set of real questions with scored retrieval and answers, swapping in Opus 4.6, GPT-5.3-Codex, or whatever ships next month is a controlled experiment: same inputs, same grading, one variable changed. If a score drops, the triad tells you whether it's retrieval or generation that moved.

I said it in that post and I'll say it again here: you can't fix what you can't measure. In security we don't accept "it feels more secure" as evidence. We shouldn't accept "it feels smarter" either.

## A Few Cautions

An eval set is not magic, so a few honest caveats.

**It can go stale.** Your product changes, your users change, and the eval needs to change with them. Add every real failure you find in production as a new test case.

**LLM judges have their own biases.** If you use a model to grade outputs, check it against human judgment regularly, and avoid having a model grade its own family's outputs without a sanity check.

**Don't overfit.** If you tune prompts until the eval set passes perfectly, you've built a system that is good at your eval set. Keep a held-out portion you don't tune against.

**Public benchmarks still have a use.** They're a reasonable first filter for deciding which two or three models are worth putting through your own tests. I'm not saying ignore them, just don't let them make the final decision.

## The Bottom Line

Two labs shipping flagship models on the same day tells you the competition is intense, and probably that neither wants the other to own the news cycle. I can't verify the motives behind the timing, and I'm not going to pretend I can. What I can say is that both announcements are marketing documents with real engineering behind them, and neither was written about your workload.

So stop chasing. Pick a handful of tasks that matter to your business, write down what good looks like, and build a small eval set you trust. Then when the next release lands, and it will, probably before you finish reading this, you'll have an answer in an afternoon instead of an opinion.

As always, let me know what you think. If you've built an eval set for your own team, I'd love to hear what you included and what surprised you. You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).

---

Primary sources I read for this post:

- [Introducing Claude Opus 4.6 (Anthropic)](https://www.anthropic.com/news/claude-opus-4-6)
- [Introducing GPT-5.3-Codex (OpenAI)](https://openai.com/index/introducing-gpt-5-3-codex/)
