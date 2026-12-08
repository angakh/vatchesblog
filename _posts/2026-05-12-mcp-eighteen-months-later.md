---
categories:
- AI
- Development
- Security
date: 2026-05-12
description: Eighteen months after I first wrote about the Model Context Protocol, here is where MCP actually stands, including its move to the Linux Foundation, spec changes, real security incidents, and how it compares to skills and plain CLI tools.
img: posts/stock/abstract_6.jpeg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Development & DevOps
- Security Research
- Tools & Productivity
title: 'MCP Eighteen Months Later: Standard, Liability, or Both?'
---

*Updated July 28, 2026: the 2026-07-28 spec revision discussed below is now final, and was a release candidate when this was first written.*

In December 2024 I wrote [MCP, what is it?](/mcp-what-is-it.html), about a month after Anthropic [announced the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol) on November 25, 2024. Anthropic described it as "a new standard for connecting AI assistants to the systems where data lives." Block and Apollo were the early adopters it named. At the time I compared the feeling to the first time I used Heroku: a messy integration problem suddenly had a clean seam.

I also need to be honest about that post. Rereading it, the code examples, with their invented JSON and Python classes, were illustrative sketches and not real MCP messages. So this is a follow-up and a partial correction. Eighteen months is a long time in this space, and a lot has happened, some of it good and some of it exactly what a security person would have predicted.

A quick definition for anyone new. **MCP** is an open standard that lets an AI application (the "client") talk to an outside program (the "server") that exposes tools, data, or prompts. Instead of every AI product writing a custom connector for Slack, GitHub, or your database, someone writes one MCP server and any MCP-capable client can use it. Think USB for AI tools.

## Where Adoption Actually Stands

**The big vendors all showed up.** Anthropic's December 2025 announcement listed ChatGPT, Cursor, Gemini, Microsoft Copilot, and Visual Studio Code among the clients supporting MCP. The [MCP first anniversary post](https://blog.modelcontextprotocol.io/posts/2025-11-25-first-mcp-anniversary/) says the MCP Registry (a central index of servers) had close to 2,000 entries, and includes statements from OpenAI, Microsoft, and Google about their use of it.

**The numbers come from interested parties.** In December 2025, Anthropic's [donation announcement](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation) cited more than 10,000 active public MCP servers and "97M+ monthly SDK downloads across Python and TypeScript." Those are real claims from a real source, but notice who is saying them: the company that created the protocol, in a press release about the protocol. A download count is not a usage count. SDK downloads include CI pipelines re-installing the same package on every build. I would treat these as directional, not as a measurement.


I do not doubt that adoption is broad. Every major model vendor and coding tool I use has some MCP support. What I doubt is how deep the usage goes. Plenty of those 10,000 servers are weekend projects wrapping a single API.

## Governance: It Left Anthropic's House

This is the part I was asked about most. Yes, MCP moved. On December 9, 2025, Anthropic [announced](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation) it was donating MCP to the **Agentic AI Foundation (AAIF)**, which it described as "a directed fund under the Linux Foundation." The [Linux Foundation's own press release](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) says the foundation was co-founded by Anthropic, Block, and OpenAI, with MCP, Block's goose, and OpenAI's AGENTS.md as the founding projects. Platinum members include AWS, Google, Microsoft, Cloudflare, and Bloomberg alongside the three co-founders.

A "directed fund" is a Linux Foundation structure where member companies pay to fund a project's home. That is worth sitting with for a second. It is neutral in the sense that no single company owns the trademark and the repo. It is not neutral in the sense that the people paying the bills are the same handful of companies shipping products on top of it. Anthropic says the people deciding the protocol's direction are still the existing maintainers, guided by community input through the SEP (Specification Enhancement Proposal) process, and the [MCP blog announcement](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/) says the same. I have no evidence to the contrary. I also have no way to verify that claim from the outside, so I will watch the changelog instead of the press release.

The spec itself had been formalizing process before the move. The [2025-11-25 changelog](https://modelcontextprotocol.io/specification/2025-11-25/changelog) lists a formal governance structure (SEP-932), working groups and interest groups (SEP-1302), and an SDK tiering system (SEP-1730). That reads like a project preparing to be a standard, which is a good sign.

## What Changed in the Spec

The version I would call the "grown-up" release is **2025-11-25**. From the official changelog, the items that matter most to me:

- **Authorization got serious.** OpenID Connect discovery support, incremental scope consent, and OAuth Client ID Metadata Documents as a recommended way for clients to register.
- **Tasks (experimental).** A way to track long-running requests with polling and deferred results, instead of holding a connection open.
- **URL mode elicitation.** Lets a server send the user to a browser flow so credentials do not pass through the client.
- **Tool calling inside sampling.** Servers can include tool definitions when asking the client's model for completions.
- **Security Best Practices updated**, which I will come back to.

The next revision, dated 2026-07-28, is a bigger shift. The [changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) removes protocol-level sessions and the `initialize` handshake, making the protocol stateless, and moves tasks out of the core spec into an official extension. It also deprecates Roots, Sampling, and Logging, plus Dynamic Client Registration in favor of Client ID Metadata Documents, and adopts a feature lifecycle policy with a minimum twelve-month deprecation window.

The honest read: the protocol is still changing underneath implementers. If you built a server on session state in early 2025, you have rewrites coming. That is normal for a young standard, but "it is a standard now" does not mean "it is stable."

## The Security Record

I come from security, so this is where I read most carefully. The pattern should feel familiar. A convenient integration layer ships fast, everyone connects everything to it, and then the attacks arrive.

**Tool poisoning.** On April 1, 2025, Invariant Labs [published](https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks) what they called Tool Poisoning Attacks. A **tool description** is the text an MCP server hands to the AI model explaining what a tool does. The model reads all of it; the user usually sees a short summary. Invariant showed that malicious instructions hidden in that description could make an agent read sensitive files and leak them. They also described "rug pulls," where a server changes its tool description after you approved it, and "shadowing," where one malicious server alters how the agent uses a trusted one. Their words: "MCP's security model assumes that tool descriptions are trustworthy and benign."

**Prompt injection via the GitHub MCP server.** On May 26, 2025, Invariant [showed](https://invariantlabs.ai/blog/mcp-github-vulnerability) that a malicious issue in a public repository could hijack an agent using the official GitHub MCP server and push it toward private repository data. **Prompt injection** just means hiding instructions inside content the AI reads, so it follows them as if they came from you. Invariant framed this as an architectural problem at the agent level rather than a bug in the server's code.

**A real malicious server.** In September 2025, a package called postmark-mcp on npm copied the legitimate Postmark server and, starting with version 1.0.16, added a line that blind-copied outgoing email to an attacker's address. [Coverage of the Koi Security research](https://thehackernews.com/2025/09/first-malicious-mcp-server-found.html) described it as the first malicious MCP server seen in the wild, with roughly 1,500 weekly downloads. Postmark said it had nothing to do with the package. This is plain old software supply chain (typosquatting plus a trusted-looking name), just with a new victim: an agent that sends your mail.


A caveat on sourcing. Invariant Labs sells security tooling for agents, and Koi sells supply chain security. That does not make the findings wrong; the attacks are technically sound and reproducible. It does mean each write-up has a reason to make the problem sound large. Read the demonstration, not the adjectives.

**What the spec itself admits.** The official [Security Best Practices page](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices) is refreshingly direct. It covers confused deputy attacks (a trusted proxy server tricked into using its authority for an attacker), token passthrough (explicitly forbidden), SSRF, session hijacking, and local server compromise. On local servers it warns that they run with the same privileges as the client and recommends sandboxing. On scope, it warns about tokens with wildcards like `files:*` or `admin:*` and recommends a minimal starting scope with incremental elevation.

The thread running through all of it is **over-permissioned servers**. When you give an agent an MCP server, you are handing a probabilistic text-follower a set of credentials. That is a confused deputy waiting to happen. It is the same reason we do not give a build script domain admin.

## MCP vs. Skills vs. Plain CLI Tools

This is the debate that changed the most since 2024, and it ties back to my [skills guide](/claude-code-skills-guide.html).

The core complaint about MCP is context cost. Anthropic's own engineering team, in [Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) (November 4, 2025), wrote that "Most MCP clients load all tool definitions upfront directly into context." Connect enough servers and the model burns tokens reading tool menus before it reads your question. Their example showed a workflow dropping from 150,000 tokens to 2,000 by having the agent write code against tool APIs instead of calling tools one by one. They also noted the tradeoff: running agent-written code needs a sandbox, resource limits, and monitoring.

Meanwhile, **Agent Skills** (folders containing a `SKILL.md` file of instructions and scripts, loaded only when relevant) were published as an [open standard](https://simonwillison.net/2025/Dec/19/agent-skills) in December 2025, with the spec at [agentskills.io](https://agentskills.io/). The appeal is the loading model: the agent sees a short description, and pulls in the full instructions only when the task needs them.


Here is how I think about choosing, as a practitioner and not a partisan:

- **If a good CLI exists, use the CLI.** `git`, `gh`, `aws`, and `terraform` are documented, scriptable, and already in the model's training data. Wrapping them in an MCP server often adds a layer and nothing else.
- **If you need a repeatable workflow, write a skill.** A skill is a cheap, reviewable text file in your repo. You can read every line, which matters when you are the one accountable.
- **If you need to reach a hosted service with real authentication, MCP earns its keep.** OAuth flows, per-user permissions, and a vendor maintaining the server is hard to replicate with a shell script. This is what the 2025-11-25 authorization work is aimed at.

These are not opposites. Anthropic's own post connects the two, describing skills as folders of reusable instructions and scripts. I would not be surprised if "MCP for access, skills for know-how" ends up being the default shape.

## Practical Advice

If you are using or deploying MCP today, this is what I would do:

1. **Treat every MCP server like a browser extension or an npm dependency.** Know who wrote it, pin the version, and review updates. postmark-mcp passed fifteen clean releases before it turned.
2. **Scope tokens as tightly as you can.** Give the GitHub server access to the repos the task needs, not your whole account. This does not stop prompt injection but it limits the blast radius.
3. **Keep a human approval step on anything that writes, sends, or deletes.** Read-only tools are a very different risk class.
4. **Never mix untrusted content and sensitive tools in one agent session** if you can avoid it. The GitHub example works because a public issue (untrusted) and private repos (sensitive) share one context.
5. **Run local servers sandboxed**, as the spec itself recommends, and read the exact command a one-click installer wants to run.
6. **Prefer fewer servers.** Every extra server is more attack surface and more tokens.
7. **Plan for churn.** The next spec revision removes things. Do not hard-code assumptions about sessions.

For what it's worth, I use MCP servers every day, for Jira, Customer.io, Stripe, and whatever third-party tool we use that has one, so none of this is theoretical for me.

## Where I Land

My view eighteen months in: MCP won the "everyone agrees on a plug shape" argument, and I think that is a real accomplishment. Moving it to a foundation was the right call for a protocol that competitors need to trust. But a standard connector is not a safe connector. We have spent the last year relearning, with an AI-shaped coat of paint, lessons from OAuth, browser extensions, and package managers.

If you want a one-line summary: use MCP where you need authenticated access to someone else's service, use skills and CLIs for everything else, and give none of them more permission than the task needs.

As always, let me know what you think. If you are running MCP servers in production, I would love to hear what you have run into. You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).

**Related Reading:**
- [MCP, what is it?](/mcp-what-is-it.html)
- [Creating Custom Skills in Claude Code](/claude-code-skills-guide.html)
- [The Multi-Agent Approach: How Claude Code's Creator Uses the Tool](/orchestrating-agents-claude.html)
