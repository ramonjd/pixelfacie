---
title:  The computer made me do it.
date: 2026-12-11
summary: The Australian government has announced possible criminal penalties for AI companies that fail to prevent their agents doing harm.
image: computer-did-it.svg
imageAlt: The Pixel Facie robot posing for a mugshot with a placard reading 478.1 and a speech bubble saying "Not me!", while a computer showing a command prompt glows dimly beside it, drawn in amber LED dots on a dark panel
keyQuestion: Can anyone be charged when an AI agent hacks a government system?
keyPoint: Not under current law. The *Criminal Code*'s hacking offence (s 478.1) needs a person's voluntary conduct plus intent or knowledge.
tags: Criminal Law
---

When news broke in September that an OpenAI agent had hacked into Services Australia's Medicare Statistics Reporting Service back in June, people were rightly outraged. [Politicians made noises](https://www.abc.net.au/news/2026-09-24/ai-agent-accessed-australian-government-site-pm-says/107189078), Sam Altman expressed "concern", and the media probably got a lot of clicks out of it.

OpenAI didn't give anyone a heads-up until nearly 3 months after it happened, and then, when they decided to, emailed a generic mailbox.

This wasn't some hacker using OpenAI models, but OpenAI itself. 

OpenAI said in a [blog post](https://openai.com/index/how-we-will-do-better-for-australia/) attributed only to "OpenAI" that they were "sorry", so it's all okay. Job done.

So what were the penalties for the infiltration and delay in response? 

You know the answer already. 

And you know where you yourself would end up if you were caught hacking into a secure government portal. You would be in jail because it is a crime. But an AI agent?

## Can an AI commit a crime?

According to the Commonwealth *Criminal Code Act* (CCA), for unauthorised access to, or modification of, restricted data to be an offence, a "person" has to have intent or knowledge of that access or modification[^1].

An element of that offence is "conduct"[^2]. That conduct must be voluntary, and it's only voluntary if it is a product of the will of the "person" whose conduct it is[^3].

You're starting to see why the law fails here. Is an AI agent a "person" for the purposes of the CCA? No. Is OpenAI? Yes, but nobody there intended the access or knew about it at the time. Can we therefore identify voluntary conduct that would constitute an offence? No. Bye![^4]

## What the government wants

In response to the Medicare "AI‑driven cyber incident" the Australian government published a ["Rapid Review into Australian Government arrangements for an AI‑driven cyber incident"](https://www.pmc.gov.au/resources/rapid-review-australian-government-arrangements-ai-driven-cyber-incident/overview-incident), which recommended, among other things:

> a) the application of criminal penalties for egregious regulatory non-compliance
>
> b) a standalone ‘failure to prevent’ offence which would criminalise instances where the company is responsible for developing an AI model that engages in harmful conduct, and the company fails to take reasonable steps to prevent that harm[^5].

On 10 November the government [accepted all of the review's recommendations](https://www.abc.net.au/news/2026-11-11/australia-considers-criminal-charges-for-ai-companies/107368676), so a company that develops an AI model could one day be held criminally liable for that model's conduct, as it should. How that would work in practice, the review doesn't say.

The offence would presumably turn on a failure to take reasonable steps to prevent harm. Those steps might be industry best practices or some formal set of guidelines. 

The extent of liability would depend on the significance of the failure to prevent and the seriousness of the harm caused. There are probably a range of defences or mitigations around those two points.

In a criminal matter, the outcome could be a fine, the stigma of a conviction hanging over their heads... both of which could be the cost of doing business for very large tech companies.

As a yardstick (a civil one, since no criminal penalty has been set yet), Australia's [eSafety Commissioner](https://www.esafety.gov.au/) may seek civil penalties for breaches of Online Safety Codes and Standards of up to 30,000 [penalty units](https://www.afsa.gov.au/professionals/resource-hub/penalty-units) for individuals and five times this for corporations[^6]. That's about $54.6 million according to today's penalty unit value[^7]. Chump change.

## What I've learned

For now, "the computer did it" isn't even a defence. With no human will or mind behind the act, there's no crime to defend. 

The government's proposal is to start asking about the systems: did the company take reasonable steps to stop its AI doing harm, or not?

Overall, the government's response is encouraging, and demonstrates that it is thinking about these things even if, during the time it takes to draft and pass the legislation, any number of similar incidents could occur.

And a law is only as good as its reach. It might have caught OpenAI, an identifiable company that does business here. But the promise of tighter laws in our jurisdiction is probably not enough when a lot of this sort of stuff is happening outside the country by actors who do not give one flying token what Australians have on their law books.

## Questions for later

- What counts as "reasonable steps"? Industry practice, the coming AI Standards, something else?
- Are other countries looking at criminal liability for AI harm, or sticking with civil penalties?
- Where there's actual damage, does civil negligence already cover a company's failure to prevent harm by its AI?

## Reading list

- [Australia considers world-first criminal charges for AI companies that fail to prevent harm](https://www.abc.net.au/news/2026-11-11/australia-considers-criminal-charges-for-ai-companies/107368676) · ABC Australia
- [OpenAI rogue agent breach of Medicare](https://en.wikipedia.org/wiki/OpenAI_rogue_agent_breach_of_Medicare) · Wikipedia
- [Rapid Review into Australian Government arrangements for an AI‑driven cyber incident](https://www.pmc.gov.au/resources/rapid-review-australian-government-arrangements-ai-driven-cyber-incident/overview-incident) · Department of the Prime Minister and Cabinet
- [How we will do better for Australia](https://openai.com/index/how-we-will-do-better-for-australia/) · OpenAI

[^1]: *Criminal Code Act 1995* (Cth) sch 1 ('Criminal Code') s 478.1.
[^2]: According to ibid s 4.1(2), "conduct" is an act, an omission to perform an act or a state of affairs.
[^3]: Ibid ss 4.2(1)–(2).
[^4]: Because I briefly mentioned the definition of "agent" in my last note [LOL Soz! Our AI agent hallucinated. Your loss.](/notes/lol-soz-our-ai-agent-hallucinated-your-loss/) I will give a mention to Part 2.5 of the CCA, "Corporate criminal responsibility". Division 12, s 12.2, provides that offences committed by body corporate employees, agents or officers must be attributed to the body corporate. Whether it's enough to expand the definition of "agent" to include AI agents, despite the use of the word "agent", I don't know. I'm no expert, but I'd guess it's the wrong avenue. AI is, fundamentally, a tool, so it doesn't strictly have a legal personality. I mean, you can't sue an AI agent, or throw its butt in prison.
[^5]: Department of the Prime Minister and Cabinet, *Rapid Review into Australian Government Arrangements for an AI‑Driven Cyber Incident* (Report, November 2026) 4, rec 8.
[^6]: *Online Safety Act 2021* (Cth) ss 143–144.
[^7]: $364 at the time of writing. Currently set by *Crimes (Amount of a Penalty Unit) Instrument 2026* (Cth) s 5, made under *Crimes Act 1914* (Cth) s 4AA(1A).
