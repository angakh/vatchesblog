---
categories:
- AI
- Opinion
- Business
date: 2026-10-13
description: Data center power, not chips, is increasingly what limits how fast AI can grow. A look at grid queues, gas turbines, nuclear deals, rising utility bills, and local opposition, and what it means for cost, efficiency, small models, and local inference.
img: posts/20261013/lightning-bottle-banner.jpg
layout: post
read_time: true
show_date: true
tags:
- Artificial Intelligence
- Opinion & Industry Analysis
- Business & Innovation
- Emerging Technologies
title: 'AI''s Real Bottleneck Is Electricity'
---

In 2025, while I was working on Rejoyce, I was running multiple agents in parallel and I hit usage limits very quickly. That created real productivity problems, because so much work was getting done and then it just stopped. I kept running into messages like "you hit your limit, you can get back to work at 2pm" or "you have hit your limit for the week." I ended up coming up with methods to cut my usage down so I wouldn't see those messages. It was my first real taste of capacity being the constraint, and the limit was somebody else's capacity, not mine.

Every big infrastructure buildout runs into the same wall eventually: the thing everyone is excited about needs something boring to run on. Railroads needed coal and steel. The early web needed fiber in the ground, and the late-1990s rush to lay it ended with a lot of capacity sitting unused once the bubble popped. The lesson I take from that history is that the physical layer sets the pace, and it moves a lot slower than software does.

For AI in 2026, that physical layer is electricity. A few years ago the conversation was about GPUs: who could get them, who couldn't, and how much Nvidia could charge. Today a growing share of the conversation is about whether there is anywhere to plug them in. I touched on the infrastructure side of AI in [The Hidden Engines of AI Success](./the-hidden-engines-of-ai-success.html), where the focus was caching, DevOps, and scaling software. This post is about the layer underneath all of that.

A quick note on how I'm approaching this. A lot of the numbers floating around come from people with something to sell: utilities who want to justify building plants, chip and turbine makers who want you to believe demand is infinite, and advocacy groups on both sides. I've tried to lean on regulators, grid operators, national labs, and company filings, and I've flagged what I could not verify.

## First, the Units

Electricity numbers are easy to misread, so here are the three units that matter. A **megawatt (MW)** is a rate of power, one million watts. A **gigawatt (GW)** is a thousand megawatts, roughly the output of a large power plant. A **terawatt-hour (TWh)** is an amount of energy, a billion kilowatt-hours, which is what you get from one terawatt of power running for an hour. Capacity is measured in MW and GW. Annual consumption is measured in TWh. Mixing them up is the most common way these stories go wrong.

## How Big Is the Demand, Really?

The best U.S. baseline is the Lawrence Berkeley National Laboratory report published for the Department of Energy in December 2024. It found data centers used about **176 TWh in 2023, roughly 4.4% of U.S. electricity**, up from 58 TWh in 2014. For 2028 it projected a range of **325 to 580 TWh, or about 6.7% to 12%** of U.S. electricity. That is a wide range, and the width is the honest part: even the national lab could not pin it down.

Globally, the International Energy Agency's *Energy and AI* report puts data center demand at around **945 TWh by 2030**, which it describes as more than double today's level and just under 3% of global electricity. It also says data centers account for almost half of U.S. electricity demand growth to 2030.

Here is the part that doesn't make the headlines. The same IEA analysis says data centers are only about a tenth of global electricity demand growth to 2030, less than industrial motors, air conditioning, or electric vehicles. Globally this is a manageable story. Locally it is a very different one, because data centers cluster. A few counties in Virginia, Ohio, Texas, and Georgia are absorbing load that was not in anybody's plan five years ago.

## The Grid Is the Slow Part

You can build a data center shell in a year or two. Connecting it to the grid and finding the electrons is what takes time.

**The interconnection queue.** Power plants have to apply to connect to the transmission grid and wait in line while studies are done. Berkeley Lab's *Queued Up* report tracks that line. Its 2026 edition reports roughly 2,061 GW of generation and storage in active queues, and a median of about 61 months from interconnection request to commercial operation for projects that came online in 2025, versus 36 months in 2015. Note that a queue is not a pipeline: most projects in it never get built. But five years is a long time against an AI hardware cycle of roughly one to two years.

**The capacity market.** PJM, the grid operator covering 13 states and Washington, D.C., runs an auction to make sure there is enough generation available years ahead. Its auction for the 2028/2029 delivery year, run in July 2026, cleared at the **$325 per megawatt-day price cap** and came up **6,831 MW short** of PJM's reliability requirement. PJM's own release says the price would have been $554.72 without the cap, and only about 525 MW of new generation cleared. The previous auction, for 2027/2028, also failed to meet the reliability requirement, by a similar margin. For scale, the shortfall is about eight times the 835 MW restart of the Crane nuclear plant I discuss below. That is my arithmetic, not PJM's.

**The rules are in flux.** In October 2025 the Department of Energy directed FERC, the federal electricity regulator, to consider standard procedures for connecting very large loads like data centers. FERC responded on June 18, 2026 with orders directing each of the six regional grid operators to speed up how they connect large energy users, rather than issuing a single final rule, and the legal fight over federal versus state jurisdiction is not settled.

## Gas Turbines: Fast to Say, Slow to Get

When the grid can't deliver, the quick answer is to build generation on site, and the quick generation is natural gas. The problem is that everyone had the same idea. GE Vernova's second-quarter 2026 release (July 22, 2026) reported gas power equipment backlog plus slot reservations of **116 GW**, with about 63 GW of that being slot reservations, which are reserved manufacturing capacity and not yet firm orders. The company said it expected at least 125 GW under contract by the end of 2026 and was producing at a 20 GW annual rate, with plans for 24 GW in 2028 and 30 GW in 2030.

Read that again. Annual output is a fraction of the queue of demand. Those are one manufacturer's numbers, and the company has an obvious incentive to talk about demand, but they are in an SEC filing, which is a harder document to spin than a keynote. Third-party reports of multi-year waits for Siemens Energy and Mitsubishi turbines are consistent with this, though I have not verified those against their own filings.

## Nuclear: Real Deals, Long Timelines

Nuclear is the other headline. In January 2026 Meta announced agreements with Vistra, TerraPower, and Oklo totaling up to **6.6 GW by 2035**. Microsoft's 20-year power purchase agreement with Constellation to restart Unit 1 at Three Mile Island, now renamed the Crane Clean Energy Center, covers about 835 MW. Constellation is targeting a 2027 restart. The NRC completed its environmental review in September 2026, and NRC staff expect to issue final decisions on the licensing actions by March 4, 2027.

I like these deals. Firm, carbon-free power is what a data center actually wants. But look at the dates. Much of that Meta capacity is aimed at 2035, and the new-reactor pieces are unproven at commercial scale. A restart of an existing plant is about the fastest nuclear can move, and it is still years from the original announcement. Nuclear is a story about the 2030s. It doesn't help a data center that wants power in 2027.

## Who Pays: Your Utility Bill

This is where the abstract turns personal. Capacity costs get passed through to ratepayers. PJM's independent market monitor has estimated that forecast data center load added more than $23.1 billion to capacity-market revenues across the three auctions covering the 2025/2026, 2026/2027 and 2027/2028 delivery years. A newer estimate puts data center-driven capacity charges at $29.4 billion of $63.6 billion in total, about 46%, across PJM's last four base auctions. The monitor has an agenda too, since it has argued for pulling data center load out of the main capacity market, so treat the attribution as a contested estimate and not a settled number. PJM's own materials note that not all of the increase is attributable to data centers.

The broader picture is easier to verify. EIA's Short-Term Energy Outlook has U.S. residential electricity prices averaging about 17.3 cents per kilowatt-hour in 2025 and about 18.2 cents in 2026, roughly a 5% jump, with the biggest increases on the East Coast. Data centers are not the only reason, since aging grid equipment, extreme weather, and gas prices matter, but it is the one many voters have noticed.

## Local Opposition

That politics shows up as local pushback. Data Center Watch, which tracks this, counted at least **45 U.S. data center projects, worth about $68 billion, blocked or delayed by local opposition in the second quarter of 2026**. I'd read that as a signal and not a precise measurement. The dollar value is the announced size of the projects, and delayed projects often get built eventually. But the direction matters more than the total: the objections are about noise, water, and electric bills, and they are coming at the same time as the price increases above.

## Chips vs. Power

For a while, the honest answer was that chips were the bottleneck. Now it's more mixed. Microsoft CEO Satya Nadella said on a podcast in late 2025 that Microsoft's problem was not a lack of chips but a lack of ready-to-use data center space close to power, which he called "warm shells." I'm paraphrasing, because outlets quote his exact words slightly differently. His company also has a reason to say it: it explains slower rollout without saying demand is soft.

What I'd say is that the bottleneck moves. Chips, packaging, memory, power, permits, and skilled labor take turns being the tightest constraint. Right now power and grid connection are near the front of the line, and unlike chips they don't follow Moore's Law.

## What This Means for a Technologist

**Cost.** Electricity is not the largest line in the cost of running AI today, since hardware depreciation usually dominates. But power availability determines where you can build, how fast, and at what premium. Scarcity gets priced in. I'd expect some of that to show up in API pricing, regional availability, and rate limits, though I can't give you a number and I'm skeptical of anyone who does.

**Efficiency is real, and it is not a free lunch.** Google reported in August 2025 that the median Gemini Apps text prompt used about **0.24 watt-hours**, and that energy per prompt had fallen roughly **33x** over twelve months. That is a company-reported number based on May 2025 data, and Google noted it had not been independently verified. Still, it shows that per-query efficiency can improve dramatically. The catch is that total demand is the number of queries times the energy per query, and agents, long contexts, and reasoning models are pushing the number of tokens per task up. Efficiency lowers the cost of each use and tends to increase the number of uses. That's the old Jevons paradox, and I wouldn't bet against it.

**Small models and local inference start to look different.** If power and capacity are scarce and metered, then using the smallest model that does the job is capacity planning as well as a way to save money. A classifier, a RAG retriever (see my [RAG Triad post](./rag-triad-evaluation.html) for how to tell if it's working), or a summarizer rarely needs a frontier model. Running smaller models on hardware you already own, on a laptop or a workstation, moves some of that load off the shared grid bottleneck and onto capacity that already exists. I wouldn't oversell it. Local inference still uses electricity, and your laptop is unlikely to be more efficient per token than a well-utilized data center GPU. But for bursty personal or small-team workloads, it's a legitimate way to avoid paying for scarce capacity you don't need.

## Where the Hype Ends

There are claims on both sides I'd treat with suspicion.

On the hype side, "AI will use X% of all electricity by 2030" projections are all over the map, and the national lab's own range for 2028 is nearly a factor of two. Forecasts from companies selling turbines, chips, or power plants are sales forecasts. Developers also file for the same load at several utilities at once, which can inflate forecasts.

On the other side, "AI is destroying the grid" ignores that data centers are one part of a broader electrification trend, and the IEA's own numbers say so. Nobody has to choose between AI and keeping the lights on, but somebody has to pay to build the capacity, and who that is should be a public decision and not a surprise on a bill.

My take is this. Software moves at the speed of a deploy, and power moves at the speed of a permit, a turbine slot, and a transmission study. The AI companies that do best over the next few years may not be the ones with the best models. They may be the ones that figured out where the electrons were coming from. And for the rest of us building on top of this, the practical advice is boring: measure what your workloads actually cost, use the smallest model that works, and don't assume today's pricing is permanent.

I have seen this on the small-model side. I used Qwen to help solve a red team problem when the frontier models kept chasing red herrings to work out something that was fairly simple. The bigger models are not always the better tool for the job, and a smaller model that stays on the problem can be faster and cheaper.

As always, let me know what you think, especially if you work in infrastructure or a utility and see this differently. You can find me on [LinkedIn](https://www.linkedin.com/in/chamlian/).

---

Sources I relied on:

- [Berkeley Lab report on data center electricity demand](https://newscenter.lbl.gov/2025/01/15/berkeley-lab-report-evaluates-increase-in-electricity-demand-from-data-centers/) and the [DOE release](https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers)
- [IEA, Energy and AI: executive summary](https://www.iea.org/reports/energy-and-ai/executive-summary) and [Public Power's summary](https://www.publicpower.org/periodical/article/electricity-demand-data-centers-worldwide-set-more-double-2030-iea)
- [PJM 2028/2029 Base Residual Auction report](https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2028-2029/2028-2029-bra-results-report.pdf)
- [GE Vernova Q2 2026 results release](https://www.sec.gov/Archives/edgar/data/0001996810/000199681026000147/gevpressrelease2q26.htm)
- [Data Center Watch, Q2 2026](https://www.datacenterwatch.org/q2-2026)
- [Google, measuring the environmental impact of AI inference](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)
- [Meta's nuclear agreements, via Axios](https://www.axios.com/2026/01/09/meta-nuclear-deal-vistra-terrapower-oklo)
- [NRC finding on the Crane restart](https://www.nrc.gov/about-nrc/news-releases/2026/nrc-finds-no-significant-environmental-impact-proposed-crane-clean-energy-center-restart)
