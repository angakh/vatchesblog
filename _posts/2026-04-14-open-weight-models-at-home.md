---
categories:
- AI
- Opinion
- Privacy & Ethics
date: 2026-04-14
description: Two years after my first local LLM posts, the open-weight landscape looks
  very different. Here is what changed, what the licenses actually allow, what the
  hardware math looks like, and when running models at home still doesn't make sense.
img: posts/stock/abstract_5.jpeg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Privacy & Ethics
- Tools & Productivity
- Technical Tutorials
title: 'Running Open-Weight Models at Home, Revisited'
---

In November 2023 I wrote [a post on setting up your own local AI chatbot](./setup-your-own-local-ai-chatbot.html) using Koboldcpp, LocalAI, and Flowise. It was a weekend project with a lot of duct tape. Then in October 2024 I found Ollama and wrote the post that begins with me being (a little embarrassingly) as excited as a kid on Christmas morning: [Ollama: the open-source solution for your local LLM dreams](./ollama-the-open-source-solution-for-your-local-llm-dreams.html). In that one, the model I ran was Llama 3.2 and the response took about a minute.

Both of those posts have aged. Not because they were wrong, but because the ground moved underneath them. So this is the follow-up: what changed, what is worth running, what the hardware reality is, and where I think "just run it locally" is bad advice.

*Updated August 2026.* Here is what I am running today: an AMD 9070 XT with 16GB of VRAM and 32GB of system RAM, driven by my own harness and orchestrator, which you can download at [batchismo.ai](https://batchismo.ai). We also have a Discord channel if you want to join us. <!-- VATCHE: add the Discord invite link here, and say which models you run day to day if you want to. -->

## Open-weight is not open-source (and the difference matters)

First, some vocabulary, because the marketing here is sloppy. An **open-weight** model is one where the trained parameters (the "weights," basically the giant file of numbers that *is* the model) are published for you to download and run. That is different from **open source**. The Open Source Initiative's [Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition) (version 1.0) says a system should come with enough information about the training data to recreate a comparable system, the training and inference code, and the parameters, all under OSI-approved terms.

Most of what gets called "open source AI" doesn't clear that bar. Think of it like a compiled binary you are allowed to run versus the source code you are allowed to audit. Useful, but not the same thing, and anyone who spent time in security knows why that gap matters. You can run the weights; you can't fully inspect how they were made.

The license is where it gets interesting, and where you should ask who wrote the terms and why:

- **MIT / Apache 2.0:** Permissive. [GLM-5's model card](https://huggingface.co/zai-org/GLM-5) lists MIT, [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B) lists Apache-2.0, and OpenAI's [gpt-oss announcement](https://openai.com/index/introducing-gpt-oss/) says it is "available under the flexible Apache 2.0 license."
- **Modified MIT:** [Kimi K2.5's card](https://huggingface.co/moonshotai/Kimi-K2.5) says both code and weights are "released under the Modified MIT License." The card doesn't reproduce the modifications, so read the LICENSE file before building anything commercial on it. <!-- VERIFY: I could not confirm the exact modification clauses (some secondary sources mention an attribution requirement for very large deployments). Open the LICENSE file on the Kimi repo and either quote it or leave this sentence as is. -->
- **Custom licenses:** Meta's [Llama 4 license](https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE) requires you to request a license from Meta if your products exceed 700 million monthly active users, requires "Built with Llama" branding when you distribute, and incorporates an Acceptable Use Policy by reference. For most of us that is fine. It is still a company deciding the terms, which is not the same as MIT.

Another thing worth knowing: licenses can change between versions of the same model family. Check the card for the exact version you download, every time.

## What is actually worth looking at in 2026

I'm going to stick to models whose cards I read myself, and I'll say up front that this list will be stale quickly. At the time of writing, the ones I would look at:

**GLM-5 (Z.ai).** Released in February 2026 under MIT. The card says 744B total parameters with 40B active, up from GLM-4.5's 355B total. It is a **mixture-of-experts (MoE)** model, which means only a fraction of the parameters (the "active" ones) do work on any given token. Big on paper, cheaper to run per token than a dense model of the same size, but you still have to store all of it. More on that below.

**Qwen3.5 (Alibaba).** Also February 2026, Apache-2.0, and the family spans a huge range of sizes. The small ones (the card for the 9B lists a 262,144-token native context) are the ones that matter for home use. <!-- VERIFY: secondary write-ups (Simon Willison, DeepLearning.AI, VentureBeat) list a 397B-A17B flagship plus 122B-A10B, 35B-A3B, 27B dense, and 9B/4B/2B/0.8B small models. I confirmed the 9B card directly but not the full size list. Check the Qwen3.5 collection on Hugging Face before publishing the list. -->

**Kimi K2.5 (Moonshot AI).** The card lists 1T total parameters, 32B activated, 256K context, and a Modified MIT license. A trillion parameters is not a home model for almost anyone. It is open-weight in the sense that you *can* download it, the same way you *can* buy a cargo ship.

**gpt-oss (OpenAI).** Released August 5, 2025 under Apache 2.0, in two sizes: gpt-oss-120b (117B total, 5.1B active) and gpt-oss-20b (21B total, 3.6B active). OpenAI says the 120b runs "efficiently on a single 80 GB GPU" and the 20b "can run on edge devices with just 16 GB of memory." The weights ship "natively quantized in MXFP4" (a 4-bit format, explained next). Yes, the company that spent years telling us how dangerous releasing weights could be put out Apache-licensed weights. I have my own theories about the agenda there (competitive pressure from Chinese labs is the obvious one), but I'm not going to present theory as fact.

**Llama (Meta).** Still around, still widely supported, with the custom license described above.

Notice what is not in this list: benchmark numbers. Every one of these vendors publishes benchmark charts showing their model beating the competition. Vendors choose the benchmarks, the settings, and the comparison models. I treat those charts the way I treat a vendor's own security whitepaper: informative, but not independent.

I don't have a head-to-head numbers table to share here, but there is one thing I think is important to note. Sometimes a small language model that is tuned for the work you want to do will outperform a frontier model in speed, quality, and cost. A general-purpose giant is built to be decent at everything. A small model tuned on your task only has to be good at one thing.

## Quantization, explained plainly

This is the concept that makes home use possible, and it's simple once you strip the jargon.

A model is billions of numbers. Stored at full precision, each number takes 16 bits (2 bytes). **Quantization** means storing each number with fewer bits, say 4 or 5, by rounding. It's lossy compression, like going from a lossless audio file to an MP3. You lose a little fidelity, and in exchange the file gets dramatically smaller.

The Hugging Face [GGUF documentation](https://huggingface.co/docs/hub/gguf) describes GGUF as a binary format optimized for fast loading, created by the developer of llama.cpp, and lists the quantization types. A Q4_K quantization works out to 4.5 bits per weight, Q5_K to 5.5, and Q6_K to about 6.56, according to that table. Names like "Q4_K" show up on download pages, and now you know what they mean: roughly 4 bits per number.

The back-of-envelope math (my arithmetic, not a vendor claim): file size is roughly parameters times bits-per-weight divided by 8. A 9B model at about 4.5 bits is around 5 GB. That is why a small model runs on an ordinary laptop. The same math is why the big ones don't:

- [Unsloth's GLM-5 guide](https://unsloth.ai/docs/models/glm-5) lists the unquantized model at 1.65 TB, a dynamic 2-bit quant at 241 GB (they say it fits a 256 GB unified-memory Mac), and a 1-bit quant at 176 GB.
- Unsloth also says total memory (VRAM plus system RAM) should exceed the size of the quantized file, otherwise llama.cpp falls back to SSD offloading and inference slows down.

Two things I'd emphasize. First, **VRAM** is the memory on your graphics card, and it is the number that governs what you can run fast. If the model doesn't fit, part of it moves into system RAM or disk and the speed drops sharply. Second, quantization trades quality for size. A giant model pushed down to 1 or 2 bits so it fits is a different thing than the model the vendor benchmarked.

## The tooling got better

Back in 2023 I was compiling things and editing config files. Now there are three main paths, and they overlap more than you'd think.

**llama.cpp** is the engine underneath much of this. Its repo says the main goal is "to enable LLM (and MLLM) inference with minimal setup," it is MIT licensed, and it created the GGUF format. If you like control, you can use it directly.

**Ollama** is what I used in 2024, and it is still the easy button. It is MIT licensed, lists llama.cpp as a supported backend, and its repo description names GLM, Kimi, gpt-oss, Qwen, DeepSeek, and others. One thing to watch: Ollama also offers [cloud models](https://docs.ollama.com/cloud), where inference runs on Ollama's servers. Their docs say they "do not use them to train models," but also that the service "processes cloud prompts and responses." That is a perfectly reasonable product, and it is also *not local*. If privacy is your reason for being here, check which kind of model you actually launched. A security person would call that a trust boundary you didn't know you crossed.

**LM Studio** is the graphical option. Its site says it runs on the "LM Studio runtime, with MLX and llama.cpp under the hood."

So under the hood it is mostly the same engine wearing different clothes. Pick the interface you like.

## When local makes sense

**Privacy and data control.** If you are working with material that shouldn't leave your machine (client documents, internal code, anything regulated), local removes a third party from the data path. That is the strongest argument, and it's the same logic as keeping secrets off systems you don't control. The caveat is that "local" only helps if the rest of your setup is sane: the model can't phone home, but your chat UI plugins, extensions, and sync tools can.

**Offline use.** Planes, bad hotel Wi-Fi, air-gapped environments. This one is simple and real.

**Cost at steady volume, maybe.** No metered usage is attractive, and it's the reason I wrote the original post. You are still paying with hardware, electricity, and your own time. In my case the GPU cost $750 at the time, and that cost was earned back within four months compared to an Anthropic Max subscription. The savings are bigger if you are doing $2-4k worth of compute every few weeks, as I was.

**Learning.** Nothing teaches you how these systems behave like running one yourself and watching it fail. Context limits, quantization effects, and prompt sensitivity all become concrete.

## When it doesn't

**You need the best model, not a good one.** Home hardware tends to mean the smaller models or heavily quantized big ones. For hard reasoning and coding tasks, the hosted frontier models may still be the better tool. I'd want you to test that on your own work rather than take my word, or a vendor's. 

**Hosted still wins for APIs, products, and small teams.** When we are talking about APIs, AI systems that are built into your product, or smaller teams that need quick wins, hosted is the better fit. The cost of infrastructure and maintenance quickly eats the savings if your users just need AI to help with Jira boards and rudimentary tasks.

**You'd have to buy a lot of hardware.** Look at the GLM-5 numbers again. Running a 744B model well is a data-center problem. Unsloth's FP8 deployment figure is 860 GB of VRAM or more. If your plan involves buying hardware to avoid a subscription, do the math before the purchase, not after.

**You'd be responsible for security.** Downloading weights from random repositories is a supply-chain question. Stick to the vendor's own repos or well-known quantizers, check file formats, and keep the inference server off the open network. An Ollama or LM Studio instance bound to your whole LAN with no authentication lets anyone on that network use your model, and anything it can reach.

**Your team needs uptime and support.** A hosted API has an SLA. Your desktop has a cat that walks across the power strip.

## My take

In 2024 the pitch was "free and private." In 2026 I'd put it differently: local is a good choice when you have a specific reason (privacy, offline, learning, steady predictable workloads) and a model small enough to run well on hardware you already own. It is a poor choice as a reflex, and it is only private if you know where your inference is happening.

Also, treat every claim here, including mine, with a bit of suspicion. Names, sizes, and licenses in this space change month to month. I read the model cards and docs linked above, but the first thing I'd do before relying on any of it is open the card for the exact model and version you plan to download.

I will continue to test open-weight models, fine tuning, and building processes into how models are fine tuned. My goal is to plug and play with different models to the point where my harness knows which model is best for what a subagent is being tasked to do.

As always, let me know what you think. If you're running models at home, I'd love to hear what you chose and why. You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).

---

Sources I read for this post:

- [GLM-5 model card (Z.ai)](https://huggingface.co/zai-org/GLM-5)
- [Qwen3.5-9B model card](https://huggingface.co/Qwen/Qwen3.5-9B)
- [Kimi K2.5 model card](https://huggingface.co/moonshotai/Kimi-K2.5)
- [Introducing gpt-oss (OpenAI)](https://openai.com/index/introducing-gpt-oss/)
- [Llama 4 license](https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE)
- [Open Source AI Definition 1.0 (OSI)](https://opensource.org/ai/open-source-ai-definition)
- [llama.cpp](https://github.com/ggml-org/llama.cpp), [Ollama](https://github.com/ollama/ollama), [Ollama cloud docs](https://docs.ollama.com/cloud), [LM Studio](https://lmstudio.ai/)
- [Hugging Face GGUF docs](https://huggingface.co/docs/hub/gguf)
- [Unsloth GLM-5 guide](https://unsloth.ai/docs/models/glm-5)
