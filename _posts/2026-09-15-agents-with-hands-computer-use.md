---
categories:
- AI
- Security
- Opinion
date: 2026-09-15
description: AI agents that click, type, and scroll through real software have gone
  from a research preview to a product category. Here is how computer use works,
  what it is good and bad at, why prompt injection is the core security problem,
  and how to use it without handing over the keys.
img: posts/20260915/robot-banner.jpg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Privacy & Ethics
- Emerging Technologies
- Tools & Productivity
title: 'Agents With Hands: Computer Use Goes Mainstream'
---

*Updated September 29, 2026, to include OpenAI's Agents API computer-use update.*

Early in my career, a lot of "automation" meant someone recording a macro and praying nobody moved a button. Screen scraping tools, Selenium scripts, and RPA (robotic process automation, software bots that mimic a human clicking through an app) all worked on the same principle: if there is no API, make the computer pretend to be a person. It worked, until the vendor redesigned the login page and the whole thing fell over at 2 a.m.

What has changed is that the thing doing the pretending can now *look* at the screen and decide what to do. Back in 2024 I wrote about [AI agents moving from passive tools to proactive partners](./ai-agents.html). At the time, most agents lived behind text boxes and API calls. In the last two years they have been given hands: a mouse, a keyboard, and a browser. That is the topic here, along with the part that keeps me up at night, which is that hands also mean the agent can be tricked into doing damage.

## How We Got Here (What I Could Verify)

I went back to primary sources for this, because the news cycle around "agents" is full of secondary blogs repeating each other, and some of them disagree on basic dates.

**Anthropic, October 22, 2024.** Anthropic announced computer use in public beta alongside an upgraded Claude 3.5 Sonnet, calling it "the first frontier AI model to offer computer use in public beta." Their own description of it at the time was honest: "At this stage, it is still experimental—at times cumbersome and error-prone." On OSWorld (a benchmark that tests whether an agent can complete tasks on a real operating system), that model scored 14.9% in the screenshot-only category and 22.0% when given more steps. They also recommended that developers "begin exploration with low-risk tasks."

**OpenAI, January 23, 2025.** OpenAI introduced Operator, powered by a model it called the Computer-Using Agent (CUA), which combines GPT-4o's vision with reinforcement-learning-trained reasoning to operate graphical interfaces. It sees the browser through screenshots and acts with mouse and keyboard. OpenAI's page says Operator was folded into ChatGPT as "ChatGPT agent" in a July 17, 2025 update, with the standalone site to be sunset.

**Google, October 7, 2025.** Google released the Gemini 2.5 Computer Use model in preview through the Gemini API, built on Gemini 2.5 Pro and, per Google, optimized primarily for web browsers and not yet for desktop OS-level control. Google's developer docs now say newer Gemini models support computer use built in, without a separate model.

**OpenAI again, September 29, 2026.** OpenAI's DevDay recap and developer changelog both say computer use was added to the Agents API, with agents completing tasks in an OpenAI-hosted browser, and the developer's application handling website access approvals and sign-in. Note that the Agents API itself entered public beta on September 10 according to that same changelog, and OpenAI's models had listed computer use as a capability since at least early September. So "DevDay added computer use" is accurate for the Agents API, but it was not the first time OpenAI shipped the idea. I would be wary of any article that frames it as a debut.

**Meta, September 8, 2026.** Meta announced Muse, a personal agent, and its own newsroom post says it "runs on Muse Secure VM, a dedicated secure computer with its own browser." A separate Sentinel agent on the same machine, "kept apart from Muse at the system level," has to approve anything before it reaches the internet. Meta says Muse "has no visibility into people's passwords or payment methods." That is the design claim; whether it holds up is something only independent testing can tell us.

**Apple, September 14, 2026.** This is where I want to be careful. Apple did release Siri AI in beta with iOS 27 on that date. But Apple's announcement describes "systemwide app actions" and onscreen awareness, and says nothing about driving app interfaces by looking at screenshots the way a computer-use agent does. I could not verify that Siri AI is a computer-use agent, so I am not going to call it one. Reports that Apple will make Siri more agent-like in 2027 come from secondhand summaries of Bloomberg reporting, and Apple has not announced anything of the kind.

## How Computer Use Actually Works

Strip away the branding and it is a loop. Anthropic's documentation lays it out plainly: the model returns an action, your application executes it in an environment you control, and you send back the result. Repeat until the model stops asking for actions.

The actions are exactly what you would expect: take a screenshot, move the mouse, click, double-click, drag, scroll, type, press a key. The model never touches your machine directly. Your code is the middleman. A screenshot goes in, the model reads the pixels (a button labeled "Submit," a text field, an error banner), and it replies with something like "click at these coordinates."

It is a bit like talking someone through a task over the phone while they describe their screen to you. You do not need access to the machine; you just need good descriptions and patience.

That is very different from the other way agents get work done, which is through **APIs** (structured, documented interfaces that let software talk to software) or **MCP** (Model Context Protocol, an open standard for giving AI models a consistent way to call tools and fetch data). An API call says "create invoice 1042 for $300." There is no ambiguity and no pixels. A computer-use agent says "I see a button that looks like 'New Invoice,' I will click it." One is a phone call to the department that handles it, the other is walking into the building and finding the right desk.

I use agents to do things all the time: writing code, working in Jira, Customer.io, Stripe, and whatever third-party tool we use that has an MCP server. I have also used agents to navigate and do things on websites, and I've watched them do it. Watching is worth doing. You see exactly where an agent hesitates, retries, or clicks the wrong thing, and that tells you more about what it can be trusted with than any benchmark does.

## What It Is Good At (and Where It Falls Down)

**Good: software with no API.** Legacy internal tools, vendor portals, old government sites, anything where the only interface is a screen. That is the strongest case, and honestly the same niche RPA has always filled.

**Good: one-off, tolerant tasks.** Research across a handful of sites, filling in a form, exploring a UI. If a mistake is cheap and you are watching, the economics make sense.

**Bad: speed and cost.** Every step needs a fresh screenshot sent to the model. Anthropic's docs estimate roughly 1,000 to 1,800 input tokens per screenshot, and the loop runs many times per task. It is slow compared to a single API call and it adds up.

**Bad: precision.** Anthropic's own documentation says small or distorted targets can be missed, and suggests workarounds like zooming or using keyboard shortcuts for dropdowns and scrollbars. Their 2024 announcement flagged scrolling, dragging, and zooming as challenges. Benchmarks have improved a lot since 14.9%, and then it gets silly. Depending on which leaderboard, which version of OSWorld, and which month you check, the "current state of the art" runs from the low 60s to about 90%. One tracker had Claude Opus 4.6 leading the original OSWorld at 72.7%, with zero verified results and 18 self-reported ones. Another tracker had a different agent leading the OSWorld-Verified board at 90.2%, while a third had Qwen3.8 Max on top at 86.1%. Then there is OSWorld 2.0 and 2.1, harder variants that can't be compared with the original, and they have their own leaders. One news summary celebrated agents hitting 85% against a human baseline of roughly 72%, which would be more impressive if anyone agreed on which test, whose tracker, and who checked. I'm not going to print one of these as "the" number. Nearly all of it is self-reported, and the answer changes with whoever is holding the leaderboard. It's the point from my [benchmark post](./stop-chasing-benchmarks.html) again, with a leaderboard on it.

**Bad: anything where the page is the attack surface.** Which brings us to the real issue.

## The Security Problem: The Page Is Talking to Your Agent

I come from security, so this is where I slow down. The core risk is **prompt injection**: instructions hidden in content the model reads, aimed at making it do something you did not ask for. OpenAI defines it as "instructions placed in external content in an attempt to make the model do something the user did not ask for."

The classic analogy is SQL injection. Years ago we learned the hard way that when you mix trusted instructions and untrusted data in the same channel, the data can become code. An LLM reads everything as text, so a web page, an email, or a line of white-on-white text in a PDF can all look like instructions. Anthropic's computer use documentation says it directly: "In some circumstances, Claude follows commands found in content even when they conflict with your instructions."

Think of it as a phishing email, except the victim has your logged-in browser and cannot be sent to security awareness training.

The vendors are not pretending this is solved:

- Anthropic, in a November 2025 post, said "prompt injection is far from a solved problem, particularly as models take more real-world actions." Their own internal testing showed attack success rates of 1.4% for Opus 4.5 with improved safeguards, and they added: "A 1% attack success rate—while a significant improvement—still represents meaningful risk." Keep in mind that is Anthropic's number from Anthropic's attacker, with 100 attempts per environment, not an independent benchmark.
- OpenAI, in March 2026, said the most effective real-world attacks "increasingly resemble social engineering more than simple prompt overrides," and that catching them with filters alone is hard. Their answer is to design the system so "the impact of manipulation is constrained."

That last point is the one I agree with most. You will not out-filter this. You limit the blast radius, the same way we handle every other untrusted-input problem in security.

**Credential exposure** is the second half. If the agent is logged in as you, an injected instruction can ask it to do things as you. Anthropic's documentation allows passing login details in prompts, but warns that using computer use in applications that require login "increases the risk of bad outcomes as a result of prompt injection." The designs from Meta and OpenAI both try to keep secrets away from the model: Meta says credentials go into secure storage so Muse can use them without seeing them, and OpenAI's Operator asks the user to take over to enter logins and payment details instead of collecting them. Those are sensible patterns. The principle is the same one we apply to service accounts: the thing that does the work should not hold the keys.

## Practical Guidance

Anthropic's documentation lists four precautions that I think read like a good baseline for any computer-use agent, not just theirs. Paraphrasing:

1. **Isolate it.** Run it in a dedicated virtual machine or container with minimal privileges, not on your daily-driver laptop.
2. **Keep sensitive data out of reach.** No access to account logins or other data you cannot afford to lose.
3. **Allowlist the internet.** Restrict it to the domains the task actually requires.
4. **Keep a human in the loop** for real-world consequences, like payments, agreeing to terms, or sending messages.

I would add a few of my own, which are opinions rather than vendor guidance:

- **Prefer an API or MCP server when one exists.** Use screens as the fallback, since they are slower, costlier, and more exposed.
- **Use separate, low-privilege accounts** for the agent. Treat it like a new contractor and give it only the access the job needs.
- **Log what it did.** If you cannot replay the session, you cannot investigate the incident.
- **Start with tasks where being wrong is cheap**, which echoes Anthropic's 2024 advice and still holds.

For my own setup, I run agents in Docker and I give them access to a lot of things. I am not as worried as others are when it comes to testing AI agents. That is a description of what I do and the risk I'm comfortable with, and it cuts against some of the advice above, so don't take it as a recommendation. If you give an agent broad access, the limits that matter are the ones you can enforce from outside the agent.

## My Take

Computer use is a real capability and it is going to be everywhere, because the world is full of software that will never get an API. Four of the biggest AI companies now ship some version of it, and that is a meaningful shift from 2024 when it was one lab's "experimental" beta.

But I keep coming back to the same thought I had about agents in general: more capability means more attack surface. Giving a model hands is giving it the ability to act, and giving a stranger the ability to talk to it through a web page is the part we have not figured out. The vendors say so themselves. Until that changes, I treat these agents as capable, helpful, and untrusted, and I architect around that.

As always, let me know what you think. If you are running computer-use agents in a real environment, I would love to hear what guardrails you landed on. You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).

## Sources

- [Anthropic: Developing a computer use model (Oct 22, 2024)](https://www.anthropic.com/news/3-5-models-and-computer-use)
- [Anthropic: Computer use tool documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)
- [Anthropic: Mitigating the risk of prompt injections in browser use (Nov 24, 2025)](https://www.anthropic.com/research/prompt-injection-defenses)
- [OpenAI: Introducing Operator](https://openai.com/index/introducing-operator/)
- [OpenAI: Designing AI agents to resist prompt injection](https://openai.com/index/designing-agents-to-resist-prompt-injection/)
- [OpenAI: DevDay 2026 recap](https://openai.com/index/devday-2026-recap/)
- [OpenAI API changelog](https://developers.openai.com/api/docs/changelog)
- [Google: Introducing the Gemini 2.5 Computer Use model](https://blog.google/technology/google-deepmind/gemini-computer-use-model/)
- [Meta: Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)
- [Apple: Siri AI announcement](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/)
