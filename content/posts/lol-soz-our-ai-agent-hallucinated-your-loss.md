---
title: LOL Soz! Our AI agent hallucinated. Your loss.
date: 2026-12-08
summary: If a company's AI agent misleads a customer, is the company liable?
image: ai-agent-soz.svg
imageAlt: A robot with crossed-out eyes and a wobbly mouth says "LOL SOZ!" in a speech bubble while a customer's bubble asks "??", drawn in amber LED dots on a dark panel
keyQuestion: Can a company be liable for representations made by its AI agents?
keyPoint: Probably yes. At least under section 18 of the Australian Consumer Law, even though it refers to a "person" and not "AI".
tags: Consumer Law
---

The answer seems obvious. When you ask a company that is providing you with a service for advice, and you later rely on that advice, and it turns out the advice was wrong and you incur loss or damage, then it's the fault of the company, right? The same applies for statements or representations the company makes, not just when you explicitly ask.

After all, the tort of negligent misstatement was explained early on[^1], and the Australian Consumer Law (<abbr title="Australian Consumer Law">ACL</abbr>)[^2] spells it out unambiguously in section 18(1), "Misleading or deceptive conduct":

> A person must not, in trade or commerce, engage in conduct that is misleading or deceptive or is likely to mislead or deceive. 

So the question I'm asking is, what if it was an AI agent that gave you the dud advice or made a misleading statement? You'd expect the answer to be the same: "hell yeah".

## When chatbots screw up

The case that's often cited is *Moffatt v Air Canada*[^3], in which Moffatt tried to apply for a bereavement fare based on advice from the AI chatbot on Air Canada's website. You can read all about it on [Wikipedia](https://en.wikipedia.org/wiki/Moffatt_v._Air_Canada) if you like. 

Sure enough, Air Canada denied the request. Its chatbot got it wrong. Soz!

Air Canada tried to convince British Columbia's Civil Resolution Tribunal that its AI chatbot was "a separate legal entity that is responsible for its own actions", and that the company shouldn't be held liable for what the chatbot said. 

The Tribunal was having none of this. Moffatt relied on the information, he acted on it, and shouldn't have had to know which policy applied when and for what, and which part of Air Canada's website was more trustworthy than the other.[^4]

While it didn't deal with the question of AI chatbot output, the Australian Competition and Consumer Commission's (<abbr title="Australian Competition and Consumer Commission">ACCC</abbr>) case[^5] against JustAnswer shows that the ACL does cover garbage coming out of website chat windows.

In that case, a chat "widget" lied to customers via a pre-scripted statement, saying customers could access its services for a one-off fee of $2, when really, use of the service required an ongoing monthly subscription fee **on top** of the two bucks. For misleading conduct and price representations, JustAnswer "just" had to pay $10 million (AUD) in penalties[^6][^7].

## Who's the "person"?

As far as I can see, the specific question as to whether an AI agent's conduct is covered by s 18, which stipulates a "person", isn't expressly settled. From the case against JustAnswer, I wouldn't imagine that it matters: the fact that the misrepresentation itself was made by something the company put on its website should be enough.

Insofar as section 18 of the ACL applies, maybe it's enough that a "person" engages in misleading conduct by virtue of just being in charge. That is, it's their website, their company, and therefore their AI making statements on their behalf. It would be hard to argue that they could divorce themselves from the output of an agent that was knowingly deployed on a customer-facing medium. 

It appears to be the implication drawn by the [Australian Government's AI guidance](https://www.ai.gov.au/staying-safe-and-responsible/ai-and-australian-law#producing-misleading-outputs) website at least.

What's interesting is that the *Competition and Consumer Act 2010* (Cth)[^8] makes the company liable for actions taken by directors, employees, agents, and people acting on its behalf. I'm not sure if the definition of "agent" has been extended to AI agents. "AI agent" is rather a business label, not a legal status. In the common law, "agency" is a word used

> in the law to connote an authority or capacity in one person to create legal relations between a person occupying the position of principal and third parties[^9].

My question is: does the law need to widen the definition of "person" or extend it to apply to AI agents? I'm not so sure. AI can't be made liable. There has to be a human somewhere to take responsibility. Perhaps I'm asking the wrong question. Perhaps the law needs to strengthen the attribution, that is, the link between the conduct of the AI that screwed up and the person or company. 

Even as AI takes over the roles that people once did, and represents the actions and positions of companies and other organisations, I think we'll still need humans to take the fall.

## Questions for later

Where it can be proven that a contract was formed, I should look into the provisions of the *Electronic Transactions Act 1999* (Cth), especially section 15C. It states that a contract formed by the interaction of an "automated message system" and a "natural person" isn't invalid just because no natural person reviewed or intervened in what the automated system did.


## Reading list

- [JustAnswer to pay $10m in penalties for misleading pricing representations and misleading affiliation claims](https://www.accc.gov.au/media-release/justanswer-to-pay-10m-in-penalties-for-misleading-pricing-representations-and-misleading-affiliation-claims) · ACCC
- [Moffatt v Air Canada](https://en.wikipedia.org/wiki/Moffatt_v._Air_Canada) · Wikipedia article
- [AI and Australian law: Producing misleading outputs](https://www.ai.gov.au/staying-safe-and-responsible/ai-and-australian-law#producing-misleading-outputs) · Australian Government

[^1]: *Mutual Life & Citizens' Assurance Co Ltd v Evatt* (1968) 122 CLR 556. Barwick CJ said that whenever a person "gives information or advice", whether "actively sought or merely accepted" in a serious matter, and particularly a matter of business, and the person ought to realise that they are being trusted, they have a duty of care to "utilize with reasonable care the information and sources of information at [their] disposal".
[^2]: *Competition and Consumer Act 2010* (Cth) sch 2 ('Australian Consumer Law').
[^3]: *Moffatt v Air Canada*, 2024 BCCRT 149.
[^4]: The Tribunal's decision might be persuasive in future cases, but it was non-binding. You can read an analysis in Isabelle St-Hilaire, 'Lying Chatbot Makes Airline Liable: Negligent Misrepresentation in *Moffatt v Air Canada*' (2025) 58(2) *UBC Law Review* art 8 <https://commons.allard.ubc.ca/ubclawreview/vol58/iss2/8>.
[^5]: *Australian Competition and Consumer Commission v JustAnswer LLC* [2026] FCA 871.
[^6]: The penalty was for contraventions of ACL ss 29(1)(g), 29(1)(h), 29(1)(i) and 34. Section 29(1)(i) prohibits false or misleading representations with respect to the price of goods or services.
[^7]: In the US it's now facing [an action taken by the Federal Trade Commission](https://www.ftc.gov/news-events/news/press-releases/2026/01/ftc-sues-justanswer-deceiving-consumers-enrolling-costly-recurring-monthly-subscription) for the same behaviour. Whoops! There the relevant laws are Section 5(a) of the Federal Trade Commission Act (15 U.S.C. § 45(a)), which prohibits "unfair or deceptive acts or practices in or affecting commerce", and the Restore Online Shoppers' Confidence Act (ROSCA).
[^8]: *Competition and Consumer Act 2010* (Cth) s 139B(2).
[^9]: *International Harvester Co of Australia Pty Ltd v Carrigan's Hazeldene Pastoral Co* (1958) 100 CLR 644, 652.
