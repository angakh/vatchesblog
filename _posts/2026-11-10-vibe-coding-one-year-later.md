---
categories:
- AI
- Development
- Claude Code
date: 2026-11-10
description: A year after my first vibe coding post, I look at what I predicted, what actually happened, and what the evidence says about productivity, code quality, security, and the skills developers need now that vibe coding has given way to agentic, spec-driven engineering.
img: posts/20261110/vibe-coding-banner.jpg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Development & DevOps
- Claude Code
- Opinion & Industry Analysis
title: 'Vibe Coding, One Year Later: What I Got Right, What the Data Says, and What Comes Next'
---

In February 2025 I wrote [Vibe coding: the good, the bad, the inevitable](/vibe-coding-the-good-the-bad-the-inevitable.html). A few months later I wrote about whether [coding skills are following the typist's path](/are-coding-skills-following-the-typists-path.html), and then I spent real money testing [vibe coding platforms](/vibe-coding-reviews.html). Since then my own work has moved into [Claude Code skills](/claude-code-skills-guide.html), [multi-agent workflows](/orchestrating-agents-claude.html), and [design thinking for software](/design-thinking-and-development.html). I wanted to go back and grade myself, because blog posts about the future are cheap and the follow-up is where you find out whether you were paying attention.

Quick terminology first, since I am going to use these terms throughout. **Vibe coding** is the style where you describe what you want in plain language, accept what the AI produces, and don't really look at the code. **Agentic engineering** (the term I will use for the more disciplined version) means you still direct AI, but you design the system, set constraints, and review what an **agent** (an AI that can plan, run commands, edit files, and iterate on its own rather than just answer one prompt) produces. **Spec-driven development** is a flavor of that: you write down a clear specification first, and the agent builds against it.

## What I Predicted

Reading the old posts back, I made four bets:

1. **The tools would get better fast.** I wrote that "token input and output numbers are always increasing" and that agents, MCP, and bigger context windows would ease the limits people complained about.
2. **Fundamentals would still matter.** My line was that "a good programmer would develop better prompts, because they know how to point out specific things."
3. **The job would shift toward architecture, problem definition, and coordination.** That was the whole point of the typist post.
4. **Quality and security would be the sore spot.** I said generated code often looks fine and has real problems underneath, and my platform review landed on the same place: great first demo, painful iteration.

Bets one and three look good to me. Bet two is where I want to look at evidence, because it is easy to say fundamentals matter when you have them. Bet four is the one I want to be most careful about.

## The Naming Changed Before the Practice Did

The first thing that happened is that the label moved. On the first anniversary of coining "vibe coding," Andrej Karpathy proposed calling the more serious version **agentic engineering**, and [SD Times](https://sdtimes.com/ai/andrej-karpathy-has-renamed-vibe-coding-heres-what-engineering-leaders-need-to-do-about-it/) summarizes the distinction as describing and accepting output versus designing the system and constraints and using AI to speed up the implementation. In a post on X in early February 2026, a year after his [original "vibe coding" post](https://x.com/karpathy/status/1886192184808149383), he wrote that "programming via LLM agents is increasingly becoming a default workflow for professionals, except with more oversight and scrutiny," and that his current favorite name is "agentic engineering": "'agentic' because the new default is that you are not writing the code directly 99% of the time, you are orchestrating agents who do and acting as oversight" (as quoted by The New Stack).

Tooling moved the same way. GitHub open-sourced [Spec Kit](https://visualstudiomagazine.com/articles/2025/09/03/github-open-sources-kit-for-spec-driven-ai-development.aspx) in early September 2025, a toolkit for spec-driven development that launched with support for GitHub Copilot, Claude Code, and Gemini CLI. In 2026 the [Stack Overflow Developer Survey](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional/) reported that 66% of respondents use coding assistants or coding agents, with 26.2% using automated agent workflows. That is a long way from "give in to the vibes."

I'm not claiming spec-driven development is a settled winner. I'm saying that the people building the tools converged on the same lesson I wrote about in my design thinking post: the quality of what you put in determines the quality of what comes out. A vague prompt gets you a demo. A clear spec gets you something you can review.

## The Productivity Evidence Is Messier Than Either Side Admits

Here is where I have to be disciplined, because both camps cherry-pick.

The study everyone cites is from [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/). In 2025 they ran a randomized controlled trial (a study where tasks are randomly assigned to "AI allowed" or "AI not allowed" so the comparison is fair) with 16 experienced open-source developers on 246 real issues in repositories they knew well. Developers expected AI to speed them up by 24%. Afterward they believed it had sped them up by 20%. Measured time said the tasks took **19% longer** with AI. The tools were mainly Cursor Pro with Claude 3.5 and 3.7 Sonnet.

That result is a year and a half old now, and METR itself says it is out of date. In February 2026 they [published a follow-up](https://metr.org/blog/2026-02-24-uplift-update/) with 57 developers, 143 repositories, and 800+ tasks using late-2025 tools. The estimates moved toward AI being faster: returning developers at an 18% reduction in task time (confidence interval from 38% faster to 9% slower) and newly recruited developers at 4% (from 15% faster to 9% slower). Notice that both intervals include zero.

More important is what METR said about its own data. It calls the signal unreliable, and the main reason is a selection problem: developers who didn't want to work without AI declined to participate, and many of those who did withheld tasks they didn't want to do without AI. METR says this likely biases the estimate *downward*, and that the data is "only very weak evidence" for how much speedup has grown. They are redesigning the experiment.

So here is the honest summary. The strongest rigorous evidence we have says the 2025-era result was a slowdown for experienced developers on familiar codebases, that developers' own sense of their speed was wrong by a wide margin, and that the 2026 data is not clean enough to tell us what changed. If you hear someone claim a precise productivity multiplier, ask how they measured it. The only thing the METR work firmly establishes is that **feeling fast is not the same as being fast.**

My own experience is different. I have been definitely faster, and I have the git and Jira receipts to prove it. Production deploys went from 30 the previous year to over 600 in less than a year, and I completed over 900 tickets in six months, versus hundreds in the years before. Those are my numbers from my own work, not a controlled study, and I track them for exactly the reason METR's result suggests: the feeling of speed is not a measurement.

DORA's [2025 report](https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/) (Google's annual DevOps research program, which surveyed nearly 5,000 technology professionals) reported AI adoption at 90%, up 14% from the year before, and linked adoption to higher delivery throughput. Its framing is that AI acts as a "mirror and a multiplier" of the organization around it. The same report found a "trust paradox": only 24% reported a great deal or a lot of trust in AI, while 30% trusted it a little or not at all. The report also found a catch. In the words of DORA lead Nathen Harvey on Google's announcement blog: "AI adoption does continue to have a negative relationship with software delivery stability." Faster, but more fragile.

Stack Overflow's numbers rhyme with that. In 2025, [46% of developers said they don't trust the accuracy of AI output](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/), up from 31% the year before, and nearly 77% said vibe coding is not part of their professional development work. In the 2026 survey, nearly half said they trust AI when they can verify its work, and only 6.6% would trust it with an important decision. Heavy use, conditional trust. That feels right to me, and it is a long way from the "inevitable" tone of my first post.

## Code Quality and Security: Bet Four Holds Up, With Caveats

I said generated code can look fine and hide problems. The evidence since then mostly agrees, but I want to flag how much of it comes from vendors who sell the fix.

- **Veracode's** [2025 GenAI Code Security Report](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/) tested over 100 models on 80 coding tasks and found security flaws in roughly 45% of cases, with newer and larger models not improving on security even as syntax got better. Veracode sells application security tooling, so read it with that in mind, and note it measured model output on defined tasks, not real projects.
- **CodeRabbit's** [December 2025 analysis](https://www.coderabbit.ai/blog/state-of-AI-vs-human-code-generation-report) of 470 open-source pull requests (320 AI co-authored, 150 human-only) found AI pull requests averaged 10.83 issues versus 6.45, about 1.7 times as many. CodeRabbit sells AI code review. They also admit they couldn't confirm authorship for every pull request, and that some "human" ones may have used AI.

Neither of these is a controlled experiment, and I wouldn't hang a policy on either number. What I would take from them is the direction, which is consistent with what I saw in my own platform testing: the first pass is impressive, and the problems show up in review. In my design thinking post I pointed at a Lovable security finding for the same reason. It is a requirements and review problem as much as it is a model problem.

So did I get anything wrong? I believe I was right, and I don't think I need to change my position. What has changed is the setting around it. In my first post I worried about how many files you can hand a model as context. Context windows have grown from 200K tokens to 400K and now 1M tokens, which takes much of the edge off that concern.

## The Skill Question: Does Using AI Make You Worse?

My second bet was that fundamentals still matter. There is now a randomized study that gets at this, from Anthropic (the company behind Claude, so weigh that accordingly). In [a trial published January 29, 2026](https://www.anthropic.com/research/AI-assistance-coding-skills), 52 mostly junior engineers learned an unfamiliar Python library, half with AI assistance and half without. On a follow-up quiz the AI group averaged 50% versus 67% for the hand-coding group, a gap of about 17 percentage points. The AI group finished about two minutes faster, which was not statistically significant.

The detail I find most useful is *how* people used the assistant. Participants who used AI to build understanding (asking conceptual questions, or generating code and then working out why it worked) scored 65% or better. Those who delegated the work, or leaned on AI to debug, scored under 40%. It is a small study with one library and a chat-style assistant rather than an agent, so I wouldn't generalize it too far. But it is a useful reminder: the same tool can build a skill or hollow it out, depending on whether you stay in the loop.

That is the pattern I keep landing on. In the typist post I worried about people who "spent all their time training to be a coder only to find that the majority of your time is doing AI code reviews." The evidence suggests that is the job, and that reviewing well requires the understanding that delegating everything wears away.

## What the Developer Role Looks Like Now

Employers are also cutting many junior-level jobs. I'm not going to print a number, because published estimates range from single-digit declines to more than half depending on who is measuring and how, and I haven't found one I'd stand behind. What I can say is what the surveys and my own workflow show: the work is shifting from typing code to specifying, delegating, and verifying. Boris Cherny's multi-agent setup that I wrote about in January is that, taken to an extreme. You are not faster because you type faster. You are faster, if you are, because you can keep several well-scoped tasks moving and you can tell quickly whether the output is right.

Here is what that looks like for me today. I run 12 agents for Scroobious, 9 for VinylHealth, and four to six on a given day for Rejoyce. I review all the pull requests for Scroobious, and depending on the task I do the QA on staging myself. I still test other harnesses to see how [mine](https://batchismo.ai) compares, and I like OpenClaw and Hermes. What I like most is being able to talk back and forth with my AI orchestrator.

## What Skills Matter

If I had to rewrite the "what this means for developers" list from the typist post with a year of evidence behind it, it would look like this.

**Writing specs a stranger could build from.** My earlier list said "prompt engineering." I'd now say prompting is the small part. The durable skill is stating requirements, constraints, and acceptance criteria clearly enough to be tested. That is product management and design thinking applied to code.

**Verification over generation.** The METR perception gap and the Stack Overflow trust numbers point at the same thing: generating code got cheap, knowing whether it is right did not. Tests, code review, static analysis, and security scanning matter more now.

**Understanding what you ship.** The Anthropic result is the clearest argument I have found for staying curious. Use the tool to explain, not only to produce.

**Systems thinking.** Architecture, data flow, failure modes, and cost. This was in my first post and it has aged well.

**Measuring instead of trusting vibes.** I wrote in my RAG post that you can't fix what you can't measure. It applies to your own productivity too. If METR's developers couldn't tell whether they were faster, I probably can't either without tracking it.

## Where I Land

The strongest version of my original claim, that AI coding is inevitable and here to stay, held up. The tools improved quickly, agents became normal, and the discipline around them has a name now. The rigorous productivity evidence is thin and contested, trust is conditional even among heavy users, and the quality and skill-formation data say the benefit depends on how you work.

"Vibe coding" was a good label for a moment of surprise. What replaced it is less exciting and, I think, more durable: write a clear spec, let the agent do the typing, and spend your own effort on judgment.

As always, let me know what you think. How has your workflow changed in the last year? You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).
