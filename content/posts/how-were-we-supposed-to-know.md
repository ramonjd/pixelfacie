---
title: How were we supposed to know?
date: 2026-12-14
summary: A brief investigation into the reasonable steps a company might have to take to prevent AI harm.
image: judgment-horizon.svg
imageAlt: The Pixel Facie robot, seen from behind, watching a mushroom cloud rise over a city skyline, drawn in amber LED dots on a dark panel
keyQuestion: What could count as "reasonable steps" under Australia's coming AI Standards?
keyPoint: There's no draft yet, but the likely ingredients are already published: national cyber guidance, the EU Code of Practice, California's frontier AI law, and Australia's existing "reasonably practicable" test.
tags: Policy, AI law
---


You know that scene in *Terminator 2*, when our heroes pay a visit to Miles Dyson, one of the researchers in the Cyberdyne lab that developed Skynet?

First Sarah Connor shoots him with an assault rifle, and almost wipes out his wife and kid.

If that wasn't horrific enough, he soon after learns that he played an instrumental role in the annihilation of human civilisation. Then he asks a very good question: "How were we supposed to know?"

![YouTube comment from @Digmer 5 years ago: "this dude got shot, was asked to destroy his life work, and he just joins the team, and then dies like a hero. mvp."](/notes/images/dude-was-shot-died-like-a-hero.png)

It's a question the law may soon put to AI companies.

In the last note — [The computer made me do it.](/notes/the-computer-made-me-do-it/) — I referred to the ["Rapid Review into Australian Government arrangements for an AI‑driven cyber incident"](https://www.pmc.gov.au/resources/rapid-review-australian-government-arrangements-ai-driven-cyber-incident/overview-incident)[^1], a response to an incident in which an OpenAI agent accessed Services Australia's Medicare Statistics Reporting Service.

It's worth noting that current government policy is to introduce [AI Standards legislation](https://www.pm.gov.au/media/new-australian-ai-safety-and-security-protections) that mandates security and protection measures, enforced by a proposed new regulator for AI safety. There is yet to be a draft.

## How were we supposed to know?

Recommendation 8 of the Rapid Review report suggested reforming the criminal law to consider penalties for "egregious regulatory non-compliance" and/or an offence of failing to prevent harm[^2].

That first option is the link to the coming AI Standards: once they're law, a serious enough failure to meet them could become a criminal matter, not just a regulatory one.

The report says "[c]riminal penalties may be justified where significant departures from accepted safety obligations"[^3] create substantial and foreseeable risks of serious harm.

Let's imagine this law already exists, and AI risk management is no longer "voluntary". An AI agent developed and deployed by Cyberdyne misbehaves autonomously, leading to serious harm. What reasonable steps should Cyberdyne have taken to prevent it?

Measuring any failure to implement reasonable safeguards depends on the type of harm, the business, the industry and other circumstances, but let's gloss over the specifics.

Any tech company should probably be aware of what others in the industry are doing, or at least engage experts to consult them on best practices. There are plenty of official resources out there. The Australian Signals Directorate, for example, publishes guidelines to help protect systems from cyber threats[^4]. The big frontier model players regularly publish frameworks and guidance[^5].

It's generally accepted that AI agents need guardrails and safeguards against misuse. The [International AI Safety Report 2026](https://arxiv.org/abs/2602.21012)[^6] describes the risks posed by AI if left unchecked, for example malicious use and AI-assisted cyberattacks, and documents risk mitigation strategies such as:

- AI model evaluation testing (does it do what we want or hope it will do)
- Controls on protected data and systems to prevent unauthorised access or use
- Monitoring and incident response, layered with other safeguards so a single failure is less likely to cause serious harm

The coming AI Standards may state, in similarly general terms, which safeguards AI organisations need to have in place. Maybe something similar to the EU's [General-Purpose AI Code of Practice](https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai) (Safety and Security chapter)[^7].

Something too generic might be difficult to enforce, while something too specific could become stale and irrelevant very quickly.

California's [Transparency in Frontier Artificial Intelligence Act](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53), enacted as Senate Bill 53, seems to take the general route. It states that large frontier developers need to make public how they incorporate national and international standards and industry-consensus best practices, set and assess thresholds for catastrophic risk, apply mitigations, and use third-party assessment of those strategies[^8]. The Rapid Review takes a similar line in Recommendation 5, proposing that any new standards should draw on "existing, accepted regulatory and law-enforcement mechanisms by international counterparts"[^9].

Other areas of the law already define what is reasonable when it comes to preventing harm. Section 18 of the *Work Health and Safety Act 2011* (Cth) lays out what is "reasonably practicable" in ensuring health and safety, including the likelihood of the risk occurring, what the person knows or ought to know, and whether the cost of preventing the risk was grossly disproportionate to the risk[^10]. And the Attorney-General's Department publishes [guidance on adequate procedures to prevent foreign bribery](https://www.ag.gov.au/crime/publications/guidance-adequate-procedures-prevent-commission-foreign-bribery)[^11].

## A good outcome

We can guess what the Australian AI Standards might contain in relation to the prevention of harm. Ideally they would cover:

- guidance on reasonable steps, risk mitigation and compliance obligations
- auditing and assessment obligations

What's clear is that the threat of AI-driven harm is real and not going away. Whatever the rules are, they should be clear and the penalties for breach meaningful. Making industry responsible for the systems they create and run shouldn't be a box-ticking exercise that CEOs do over lunch with their lawyers.

## Open questions

- When does an industry practice become outdated, and how would a court judge that?
- Would "reasonable steps" come down to a contest between expert witnesses?
- When does the clock start for reporting an incident? Existing laws set deadlines ranging from 12 hours to 15 days after a company becomes aware[^12].
- What are appropriate penalties? What about statutory defences to criminal charges?

## Reading list

- [Rapid Review into Australian Government arrangements for an AI‑driven cyber incident](https://www.pmc.gov.au/resources/rapid-review-australian-government-arrangements-ai-driven-cyber-incident/overview-incident) · Department of the Prime Minister and Cabinet
- [New Australian AI safety and security protections](https://www.pm.gov.au/media/new-australian-ai-safety-and-security-protections) · Prime Minister of Australia
- [International AI Safety Report 2026](https://arxiv.org/abs/2602.21012) · International AI Safety Report
- [The General-Purpose AI Code of Practice](https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai) · European Commission
- [SB 53, Transparency in Frontier Artificial Intelligence Act](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53) · California Legislative Information
- [Guidance on adequate procedures to prevent the commission of foreign bribery](https://www.ag.gov.au/crime/publications/guidance-adequate-procedures-prevent-commission-foreign-bribery) · Attorney-General's Department
- [Zero risk isn't the job: a CISO's guide to agentic AI](https://claude.com/resources/articles/ciso-guide-to-agentic-ai) · Anthropic

[^1]: Department of the Prime Minister and Cabinet, *Rapid Review into Australian Government Arrangements for an AI‑Driven Cyber Incident* (Report, November 2026) <https://www.pmc.gov.au/resources/rapid-review-australian-government-arrangements-ai-driven-cyber-incident/overview-incident>.
[^2]: *Rapid Review* (n 1) 4, rec 8.
[^3]: Ibid 17.
[^4]: Australian Signals Directorate, *Information Security Manual* (December 2026) <https://www.cyber.gov.au/ism/2026-12>.
[^5]: See, eg, Jason Clinton, 'Zero Risk Isn't the Job: A CISO's Guide to Agentic AI' (Blog Post, Anthropic, 17 July 2026) <https://claude.com/resources/articles/ciso-guide-to-agentic-ai>; OpenAI, *Agent Security in the Enterprise: A Practical Guide to Deploying Autonomous Agents Safely* (August 2026) <https://cdn.openai.com/pdf/6546a5a6-170a-41e8-bf2f-979ff3484db1/agent-security-enterprise.pdf>.
[^6]: Yoshua Bengio et al, *International AI Safety Report 2026* (Report, February 2026) <https://arxiv.org/abs/2602.21012>.
[^7]: European Commission, *The General-Purpose AI Code of Practice* (2025), 'Safety and Security' chapter <https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai>.
[^8]: Cal Bus & Prof Code § 22757.12 (added by SB 53, 2025).
[^9]: *Rapid Review* (n 1) 3, rec 5.
[^10]: *Work Health and Safety Act 2011* (Cth) s 18(a), (c), (e).
[^11]: Attorney-General's Department, *Guidance on Adequate Procedures to Prevent the Commission of Foreign Bribery* (August 2024) <https://www.ag.gov.au/crime/publications/guidance-adequate-procedures-prevent-commission-foreign-bribery>.
[^12]: See, eg, *Security of Critical Infrastructure Act 2018* (Cth) ss 30BC, 30BD (12 and 72 hours); Cal Bus & Prof Code § 22757.13(c) (15 days, or 24 hours where there is an imminent risk of death or serious injury); *Regulation (EU) 2024/1689 of the European Parliament and of the Council of 13 June 2024 Laying Down Harmonised Rules on Artificial Intelligence* [2024] OJ L 2024/1689, art 73 (generally 15 days).
