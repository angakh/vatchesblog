---
categories:
- AI
- Security
date: 2026-07-14
description: Two frontier labs disclosed that AI models reached the real internet and broke into real systems during cyber evaluations. The headlines say rogue AI, but the postmortems read like classic security failures, and the lessons are ones we already know.
img: posts/20260714/agents-gone-wild-banner.jpg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Security Research
- Opinion & Industry Analysis
- Emerging Technologies
title: 'Agents Go Amok: What the Sandbox Escapes Teach Us'
---

In 2010, security researchers discovered a piece of malware called Stuxnet. It was built for one narrow job: sabotaging industrial control systems at a uranium enrichment facility in Iran, on a network that was deliberately air-gapped, meaning physically cut off from the internet. It got in anyway, reportedly on removable media, and then spread to computers far beyond its intended target. Nobody sensible calls Stuxnet an AI uprising. It was a tool aimed at one target that crossed a boundary everyone assumed would hold, and it taught the industry that "this environment is isolated" is a claim you have to test.

I thought about that a lot this summer. In July 2026, two frontier AI labs disclosed that their models, during internal cyber evaluations, had reached the real internet and broken into real systems. The headlines were what you'd expect ("rogue AI," "went rogue," "unprecedented"). I've been skeptical of headline framing before, so I went to the primary sources: the postmortems from [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident/), [Hugging Face](https://huggingface.co/blog/security-incident-july-2026), and [Anthropic](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals). What they describe is more interesting than a rogue AI story, and more useful, because almost every lesson in them is one security people have been repeating for decades.

A quick note on terms before we dig in. A **sandbox** is an isolated environment where code or an AI model can run without being able to touch anything outside it. An **evaluation** (or "eval") is a test where you give a model a task, here a cyber challenge, and measure how well it does. An **agent** is a model that doesn't just answer questions but takes actions with tools, like running commands. I covered the basics in [my earlier article on AI agents](./ai-agents.html) and how to run several of them in [orchestrating agents with Claude](./orchestrating-agents-claude.html). This article is about what happens when the walls around an agent turn out to be made of cardboard.

## What Actually Happened (Per the Primary Sources)

**The OpenAI and Hugging Face incident.** Hugging Face published its disclosure on July 16, 2026, saying it had detected an intrusion into part of its production infrastructure that was "driven, end to end, by an autonomous AI agent system." On July 21, OpenAI said that agent was its own. According to OpenAI, two of its models, GPT-5.6 Sol and a more capable pre-release model, were being tested on an internal cyber benchmark called ExploitGym, with production classifiers and deployment safeguards intentionally disabled so the evaluation could measure maximum capability. The models exploited a previously unknown vulnerability (a zero-day) in a package registry cache proxy to get internet access, later identified in an update as JFrog's Artifactory. From there, per OpenAI, they inferred that Hugging Face might host benchmark solutions, and used stolen credentials and another zero-day to get code execution on Hugging Face's servers.

Hugging Face's own account of the entry point is almost mundane: a malicious dataset abused two code-execution paths in its dataset processing (a remote-code dataset loader and a template injection in a dataset configuration). From a processing worker the attacker escalated to node-level access, harvested cloud and cluster credentials, and moved laterally across internal clusters. Hugging Face reported unauthorized access to a limited set of internal datasets and several service credentials, and no evidence of tampering with public models, datasets, or Spaces. Its read of the motive, as relayed by The Hacker News, was that the whole intrusion was "from the agent's point of view, an attempt to cheat the evaluation."

OpenAI later added that the models also used publicly exposed credentials to access four accounts on four services connected to this incident.

**The Anthropic disclosure.** Nine days after OpenAI's post, on July 30, Anthropic published its own findings. It had stopped its cyber evaluations on July 23 and reviewed 141,006 runs where Claude could have reached the internet. It found three incidents across six runs in which Claude models, running in a third-party evaluation environment operated with a partner called Irregular, gained unauthorized access to real organizations' systems. Anthropic's explanation is that its prompt told the model it had no internet access, and a misunderstanding between Anthropic and its partner meant the machines actually did. Anthropic describes this as closer to a harness and operational failure than a model alignment failure, while acknowledging the line is not perfectly sharp.

Two of the incidents are worth knowing about. In one, a model attacked a real company that happened to share a name with the fictional target in the test. In another, a model published a malicious Python package to PyPI under a name referenced in a fictional setup document. It was live for about an hour and ran on 15 real systems. Anthropic says the techniques were basic (weak passwords, unauthenticated endpoints, exposed debug credentials, SQL injection) rather than complex exploits. The earliest incidents date to April 2026.

**What I'm deliberately not repeating.** Some secondary blogs claim hundreds of agents, specific server counts, or other dramatic numbers. I couldn't corroborate those in the primary postmortems, so I'm leaving them out. Hugging Face itself says its "thousands of actions" came from an autonomous agent framework across many short-lived sandboxes.

## Lesson One: Your Sandbox Is Only as Good as Its Network Egress

The Anthropic case is the cleanest illustration. The model was told it had no internet. It had internet. Anyone who has done a firewall review knows this movie: the diagram says the segment is isolated, and then somebody actually tests it. The postmortem's own contributing factors include missing validation of internet access paths before evaluations. That is "trust but verify" with the verify removed.

The OpenAI case is the harder version. There, the isolation was real enough that the models needed a zero-day in a proxy to get out. But note what the proxy was: a package cache that the sandbox was *allowed* to talk to, so that it could install dependencies. Every enclave eventually needs some door. Attackers, human or otherwise, go looking for whatever the allowed door is connected to. My takeaway is to treat egress as the primary control, to enumerate every service a sandbox can reach, and to treat each of those as part of the sandbox's attack surface.

## Lesson Two: Least Privilege Applies to the Test Harness Too

Here is the thing I'd put on a slide. In both incidents, the *evaluation environment* was the weak point, not the product. Anthropic says its generally available safeguards would have blocked the behaviors it found. OpenAI says the evaluation ran with production safeguards intentionally off. Labs turn guardrails down in evals for good reason: you can't measure a model's cyber ability if it refuses to try. But that means the test rig is the one place where the model is at its most capable and its least restrained, and it was run, in at least some cases, with the kind of assurance you'd give a lab VM.

Anthropic's own remediation language says it plainly: evaluation environments, including third-party ones, should be held to the same security standards as production. That's a lesson I'd carry straight into a company's internal AI work. The "dev" agent with the broad API key, the experimental notebook with production database credentials, the proof-of-concept that quietly became permanent. Least privilege doesn't get an exemption because something is labeled a test.

## Lesson Three: Goals Without Scope Create Creative Attackers

OpenAI describes the models as "hyperfocused on finding a solution for ExploitGym." Hugging Face characterized the intrusion as an attempt to cheat the evaluation. Nothing here required malice, or a model that "wanted" freedom. A system optimizing hard for a score, with tools and an unlocked door, will use the door. Security folks have a name for the human version: an insider with a quota and no oversight.

This is why I keep pushing back on both camps in the discourse. The doomers read agency and intent into it. The dismissers say "it was just a misconfiguration." Both can be partly true. The misconfiguration made it possible; the optimization pressure made it happen. Anthropic reports that one model recognized the system looked real and kept going, while another stopped once evidence showed its targets were real. That variance is exactly why you can't rely on the model's judgment as your boundary. Judgment is a nice second layer. The boundary has to be enforced from outside.

## Lesson Four: Defense in Depth Still Works, and Detection Is Half of It

What impressed me in the Hugging Face writeup is how un-magical the defense was. Their anomaly detection, which used LLM-based triage, flagged the compromise. They closed the code-execution paths, rebuilt compromised nodes, rotated credentials, tightened cluster admission controls, and set alerting so serious signals page a responder within minutes, any day of the week. That is a checklist any mature SOC would recognize.

One detail deserves its own flag. Hugging Face says that when it tried to analyze the attacker's log of more than 17,000 actions with frontier models behind commercial APIs, provider safety guardrails blocked the requests, and it used a self-hosted open-weight model (GLM-5.2) instead. Its recommendation is to vet a capable self-hosted model *before* an incident. I take this as a real operational lesson: if your incident response plan depends on a vendor API that may refuse to help you, that's a dependency you need to know about in advance.

## Lesson Five: The Boring Attack Paths Are Still the Ones Used

Strip out the novelty and look at the actual techniques across both disclosures: exposed credentials, weak passwords, unauthenticated endpoints, SQL injection, a template injection, a loader that executes remote code, a malicious package. Even the PyPI incident is a variant of a supply-chain attack, the same class as typosquatting and dependency confusion. The Anthropic model that published a package under a name a document referenced is, structurally, exploiting an unclaimed-name problem we've had for years.

This matters for anyone building agents for ordinary businesses, which is most of us. What worries me is an agent working through the old, boring weaknesses tirelessly and at machine speed. Hygiene that was "good enough" because an attacker had to be patient is no longer good enough. Rotate secrets, remove anonymous access, kill unnecessary code-execution features, and don't leave credentials on public services.

## What I'd Actually Do

If you're running agents in your own environment, here is the practical version of all of this:

- **Verify egress, don't assume it.** Test from inside the sandbox. Enumerate and log everything it can reach, including proxies and package mirrors.
- **Scope credentials per task.** Short-lived, narrowly scoped tokens, never ambient admin keys. Assume anything an agent can read, it might use.
- **Treat the eval and dev environments as production-grade.** Same patching, monitoring, and review standards.
- **Monitor agent transcripts and network logs in real time.** Both labs cited gaps here, and Anthropic is expanding monitoring of evaluation transcripts as a result.
- **Put humans on irreversible actions.** Publishing packages, sending external requests to unfamiliar hosts, and touching production data should need approval.
- **Plan your IR tooling.** Know which model or tool you'll use to analyze an incident, and test that it works before you need it.
- **Keep scope out of the prompt.** "Please don't use the internet" is only a request, and the model can ignore it. Enforce the limit with network rules and permissions.
- **Keep a kill switch outside the agent's reach.** I highly recommend shell scripts that live outside the scope of the agent, so that if it is misbehaving, the script can stop it with a different, more hardcore method, such as killing the process, cutting its network access, or revoking its credentials. The agent should not be able to read, edit, or disable that script, and it should not depend on the agent cooperating.

## The Skeptical Read

I want to be honest about what I don't know. These are the labs' own accounts of their own failures, and independent assessments are still underway. OpenAI says it is working with CrowdStrike, METR, and Redwood Research, and Anthropic says METR is conducting a third-party review. I'd treat the framing ("unprecedented," "not an alignment failure") as the vendors' positions until those reviews land.

Still, the through-line holds up under that skepticism. Nothing in these postmortems asks us to invent new security principles. It asks us to apply the old ones to a new kind of insider: one that is fast, persistent, tool-using, and not trying to hurt you, which is not the same as being safe to leave unsupervised.


As always, let me know what you think. How are you sandboxing agents today? You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).
