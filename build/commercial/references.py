"""Rebuild the two commercial reference pages from the lesson figures and glossary."""
import collections
import html
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
COURSE = ROOT / "courses" / "commercial"
TEMPLATE = "../../build/commercial/templates/review-memo.md"

# Each entry gives the reading question, review steps, mark-up and evidence to keep.
CHAPTERS = [
    (
        "Who has promised what to whom, and when does the promise begin?",
        ["Match the legal names on the first page, order and signature blocks. Write the commercial role beside each entity and verify the signer's authority.",
         "Distinguish signature, effectiveness, delivery and expiry. For a deadline, identify its starting event, calendar, receipt rule and time zone.",
         "Mark each operative sentence with the actor, verb, condition and consequence. Recast it as an instruction a named person could carry out."],
        "The customer wants the job booked when the deposit clears; the supplier wants a signed order first. Specify both conditions, who confirms that they are met and what happens to the booking while confirmation is pending.",
        "A first-read sheet naming the parties, the exchange, the first deadline, any missing authority and the next person who must act."
    ),
    (
        "Which set of documents contains the instruction your client can enforce?",
        ["Make a register of the signed master agreement, each order, the named versions of incorporated schedules, amendments and open drafts.",
         "Trace an actual inconsistency on one issue before using the order-of-precedence clause. Two compatible duties may both apply.",
         "Check that a later instrument identifies the affected order and satisfies the amendment requirements, including who must approve it."],
        "If the parties want one acceptance test to depart from the master, identify that paragraph and the single order it changes. An unrestricted statement that the order prevails might also change payment or risk elsewhere.",
        "A controlled copy of the signed set, an exception list by clause and an owner for every missing attachment."
    ),
    (
        "What would a stranger need to see to decide whether the work is finished?",
        ["Specify the deliverable, exclusions, usable format and client dependencies. Record who supplies inputs and the relief for delay they actually cause.",
         "Attach a repeatable acceptance test with evidence, inspection period, rejection notice, cure and retest. Check what silence will do.",
         "Identify the event that turns a requested change into an authorised change, including its price and effect on the timetable."],
        "When the supplier asks for deemed acceptance, offer a short review clock after receipt of a complete test pack. Reserve a route for defects the agreed inspection could not uncover.",
        "A deliverable checklist, the person authorised to accept, a change log and a sample of the evidence that will start the clock."
    ),
    (
        "Can finance reproduce the invoice using the signed paper alone?",
        ["Attach a unit, quantity, rate, currency and charge event to each price. Separate a fixed commitment from an estimate, a minimum and a cap.",
         "Trace tax, approved expenses, index adjustments, rebates and credits. Record the base amount, date and whether a credit can be collected in cash.",
         "Read invoice delivery, dispute and due-date provisions together. Identify the undisputed amount due while the contested line is being resolved."],
        "If a buyer can dispute a batch, narrow the hold to supported disputed lines and pay the remainder on time. Require the records needed to resolve the balance and set a deadline to issue the resulting correction.",
        "An example invoice reconciled to the order, a dispute owner and the cash due on each date."
    ),
    (
        "Will the service and its remedy protect the hour when performance matters most?",
        ["Define the service, measurement window, clock and denominator. Set evidence for excluded minutes, planned maintenance and client-caused delay.",
         "Separate acknowledging the report, restoring service and removing the cause. Specify the contact that starts and stops each clock.",
         "Trace the credit formula, claim deadline, accumulation limit and chronic-failure exit against the actual business impact."],
        "A supplier may resist promising uninterrupted service. A buyer can seek stronger protection for a critical event, a tested fallback and an exit for repeated failures. Check that a future credit is usable before valuing it.",
        "An incident log with the report time, affected service, exclusion evidence, restoration time and last day to claim."
    ),
    (
        "Which person can use which material in the next setting?",
        ["Inventory the final deliverable, underlying material, editable files, customer inputs and third-party content. Find the corresponding owner or licensor.",
         "Read the licence verbs, audience, location, duration and onward permissions. Check whether payment or acceptance must happen before any right starts.",
         "Read confidentiality by purpose, permitted recipient, protection, exceptions, compulsory disclosure, survival and return or deletion."],
        "Give the buyer narrow testing rights on delivery if broader use starts only after payment. For an expanded purpose, obtain the source permission and the right to pass it to the intended user.",
        "A rights schedule matching each intended use to the grant and showing any clearance, cost or delivery still required."
    ),
    (
        "A loss has occurred. What amount could the claimant actually collect?",
        ["Connect a known event to the precise warranty, breach or indemnity trigger. Check whether a third party must first make a claim.",
         "Read notice, defence control, settlement consent and exclusive remedies. Separate repair at the supplier's cost from a right to reimbursement.",
         "Apply exclusions, prior claims against a shared cap, special caps and collectibility. Check the policy separately for a covered claimant and event."],
        "Where performance depends on a rapid repair, ask for a completion test and a fallback repair route. Starting work by day seven offers little certainty about the day the client can use the deliverable again.",
        "A recovery calculation by loss category and a list of procedural steps that could preserve or defeat it."
    ),
    (
        "Can you send a valid notice today and still operate tomorrow?",
        ["Identify expiry, renewal, suspension and termination rights separately. Read whether accepted orders continue after their master ends.",
         "Work from the effective receipt date through the cure period to any second notice. Address notices using the contract's required route.",
         "Trace outstanding charges, transition assistance, continuing rights, disputes and consent to a new contracting party."],
        "If a replacement will need more transition hours than the contract includes, secure written authority, timing and price before exit. Check whether the exiting supplier can actually transfer the permissions it promises.",
        "A notice calendar with delivery proof, a costed exit plan and an owner for surviving obligations."
    ),
    (
        "Who owns, holds and bears accidental loss of a crate at each stop?",
        ["Read the accepted quantity and delivery specification before relying on a forecast. Tie any incorporated trade rule to its named place and edition.",
         "Make three timelines for custody, title and accidental-loss risk. Trace the carrier and depot claims under their own contracts.",
         "Distinguish visible damage at receipt from later defects. Price a return after freight, restocking, limits and the form of reimbursement."],
        "If the seller booked the carrier and the buyer inspects at destination, agree who takes photographs, who lodges a timely claim and how recoveries are credited.",
        "A receiving card naming the delivery evidence, inspection deadlines and next action for damage, shortage or latent defect."
    ),
    (
        "What does the customer see, and which business can honour that promise?",
        ["Identify who sells, who lists, who collects and who can bind another party. Read the actual checkout, receipt and seller terms.",
         "Follow a return or listing complaint through takedown, investigation, decision, reserve and settlement. Record which party funded the discount.",
         "For a sponsorship, limit rights to the promised activity, category, period and territory. Identify who authorises a substitute benefit or refund."],
        "A platform may need authority to refund a verified missing order promptly. Separate that authority from charging discretionary goodwill refunds to the seller. Carry the distinction into the settlement schedule.",
        "A customer-remedy map, commission calculation and written instructions about the money and commitments each intermediary controls."
    ),
    (
        "Does the signed space grant permit this crew to do this work at that time?",
        ["Check the room, access route, entry hours, control and relocation power. Give local advisers the facts required to classify the interest.",
         "Identify the separate authority for alterations, lifting, site safety and restoration. Record the starting condition before taking possession.",
         "Distinguish staffing from a result-based service. Separate proof of attendance from approval of extra hours and acceptance of a completed job."],
        "A small reservation fee can hold the crew until the premises owner confirms the route. Release mobilisation only after evidenced access, agreed supervision and the necessary insurance material arrive.",
        "The access plan, crew lead, financial approver, condition report, insurance contact and a date for returning the undisputed deposit."
    ),
    (
        "Which balance is earned, which is withheld, and what reaches the bank?",
        ["Follow the receipt from cardholder to trading party, intermediary and settlement account. Identify who bears refunds and who can defend a chargeback.",
         "Reconcile gross captures, refunds, fees, reserve movements and bank credits. Give each held batch a release condition and owner.",
         "Test any guarantee or standby credit against its issuer, beneficiary, independent obligations, demand requirements and expiry."],
        "If a provider wants a hold for unresolved disputes, offer a documented reserve by batch and a date for releasing undisputed sums. Compare its peak cash use with the funding and fees needed for bank support.",
        "A reconciled statement, weekly cash peak, open dispute list and expiry calendar for every security instrument."
    ),
    (
        "Can the buyer explain each use of a submitted record and take it away at exit?",
        ["Identify intended users, permitted purposes and the hosted or installed product. Map each proposed use of content, personal details, feedback and outputs.",
         "Read the processing annex against the actual flow. Check subprocessors, security evidence, an initial incident report, updates and a tested recovery route.",
         "Separate producing an output from model training. Test a full export, including relationships, before agreeing the deletion and retention timetable."],
        "If the supplier wants data for product improvement, define which separate, rights-cleared material it can use, the exact purpose and the recipients. Keep an optional feature disabled until that permission and downstream controls exist.",
        "A signed permission map, current supplier list, incident contact, sample export and a dated process for return and deletion."
    ),
    (
        "Which legal instrument expresses the change the business actually wants?",
        ["Compare the signed baseline with the proposed act. A consent grants a specified permission; a waiver addresses a right; an amendment changes agreed duties.",
         "Check whether there is a new counterparty, a change to one order, or a group-wide effect. Establish who must agree and what evidence makes it effective.",
         "Reissue the changed instruction to the people running the contract. Keep the prior version, scope, date and continuing conditions visible."],
        "For a one-off move, give a dated permission for the named site, conditions and order if that is the agreed bargain. A permanent deletion of the location restriction would permit much more.",
        "A version log showing old position, approved exception, affected document, authority, effective date and operational owner."
    ),
    (
        "Why should the other side accept this particular fallback?",
        ["Define the comparison unit and filter for comparable triggers, work, remedy and final outcome. Missing or draft terms cannot supply a final observation.",
         "Use the qualifying sample's quartiles only when meaningful. State the sample size, the opening asks and which end of the range helps your client.",
         "Score independent leverage facts from the client's side, cap the total at ±2, then test the suggested landing against constraints and alternatives."],
        "With a middle range of six to ten working days and a median of eight, one point of buyer leverage favouring more time gives nine in the exercise. Check that the offer lies between the opening positions and leaves enough time to run the actual test.",
        "An issues line showing comparable outcomes, leverage evidence, predicted landing, fallback, proposed edit and authority to concede."
    ),
    (
        "Can this client afford the likely bargain and withstand the adverse event?",
        ["Use one decision horizon and a feasible alternative. Set out price, certain costs and the collectible amount after exclusions, remaining cap and credit risk.",
         "Calculate expected retained loss and the adverse retained loss separately. Test cash timing, hard stops and who can approve a departure.",
         "Give a verdict, specific condition and deadline. At signature, name who will preserve evidence, serve notices, monitor expiry and confirm completion."],
        "The illustrated order costs 49,600 in expectation against an alternative of 48,000. A separate collectible undertaking can bring the expected cost to 46,000 and adverse retained loss to 12,000. Condition signature on receiving the undertaking before the alternative expires.",
        "A one-page recommendation with a break-even figure, worst-case cash requirement, named approver and first dated action after signature."
    ),
]


def escape(value):
    return html.escape(value, quote=True)


def plain(value):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", value)).split())


def read_modules():
    modules = []
    for number, digest in enumerate(CHAPTERS, 1):
        mid = f"m{number:02d}"
        source = (COURSE / "content" / (mid + ".html")).read_text()
        title = plain(re.search(r"<h1>(.*?)</h1>", source, re.S).group(1))
        figure = re.search(r'<figure class="diagram">.*?</figure>', source, re.S).group()
        glossary = re.search(r'<dl class="terms">(.*?)</dl>', source, re.S).group(1)
        terms = [(plain(t), plain(d)) for t, d in re.findall(r"<dt>(.*?)</dt>\s*<dd>(.*?)</dd>", glossary, re.S)]
        if len(terms) != glossary.count("<dt>"):
            raise ValueError(f"{mid}: unparsed glossary entry")
        modules.append((mid, title, figure, terms, digest))
    return modules


def start(title, sheet=False):
    ref = "cheatsheet" if sheet else "handbook"
    paper = "landscape" if sheet else "portrait"
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Working the commercial contract</title><script src="../../shared/theme.js" data-storage-key="cc_theme"></script><link rel="stylesheet" href="../../shared/style.css"><link rel="stylesheet" href="reference.css"><style>@page {{size: A4 {paper}; margin: {'9mm' if sheet else '15mm'};}}</style></head>
<body><main class="reference {'sheet' if sheet else 'handbook'}" id="top-of-reference"><nav class="refnav" aria-label="Course reference navigation"><a href="./">← Course dashboard</a><a href="handbook.html">Handbook</a><a href="cheatsheet.html">Cheatsheet</a><a href="docs/">Document library</a><a href="{TEMPLATE}" download>Memo template</a><a href="{ref}.pdf">PDF</a><button class="iconbtn" data-themebtn title="Change theme"></button></nav>"""


def handbook(modules):
    out = [start("Commercial contract handbook"), '<header class="refhead"><div class="kicker">Working the commercial contract</div><h1>Commercial contract handbook</h1><p class="lede">Keep the agreement open beside this guide. Find a clause, trace the evidence needed to use it, then give its owner an instruction and a deadline.</p></header>',
           '<section class="refcontents"><h2>Find the decision in front of you</h2><ol class="ref-index">']
    for mid, title, _, _, _ in modules:
        out.append(f'<li><a href="#{mid}">{escape(title)}</a></li>')
    out += ['</ol><p><a href="#glossary">Glossary by term</a><span class="screen-only"> · <a href="docs/">Public document library</a> · <a href="cheatsheet.html">One-page review sheet</a></span></p></section>',
            '<section class="use-guide"><h2>What to mark on a first read</h2><p>Circle each party, deadline and sum. Underline the operative verb. Beside each exception, write whose obligation becomes smaller. Follow every material defined term and every referenced schedule to the actual signed document.</p><p>In the margin, distinguish a binding promise, a proposal, a missing fact and a decision reserved to someone else. A negotiation comment needs both a change to the text and an explanation the other party can answer.</p></section>']
    glossary = collections.defaultdict(list)
    for mid, title, figure, terms, digest in modules:
        question, actions, edit, proof = digest
        out.append(f'<section class="chapter" id="{mid}"><header><div class="kicker">Module {mid[1:]}</div><h2>{escape(title)}</h2><p class="chapter-question">{escape(question)}</p></header><h3>Read and mark</h3><ul>')
        out.extend(f'<li>{escape(step)}</li>' for step in actions)
        out += ['</ul>', figure, '<h3>At the negotiating table</h3><p>'+escape(edit)+'</p>', '<h3>Leave the team with</h3><p>'+escape(proof)+'</p>',
                f'<p class="chapter-links"><span class="screen-only"><a href="./#/m/{mid}">Open lesson {mid[1:]} →</a> · </span><a href="#top-of-reference">Contents</a></p></section>']
        for term, definition in terms:
            glossary[term].append((mid, definition))
    out.append('<section class="glossary" id="glossary"><div class="kicker">Reference</div><h2>Glossary</h2><p>Where a term has a different use across agreements, each lesson’s definition appears with its source.</p><dl class="terms">')
    for term in sorted(glossary, key=str.casefold):
        meanings = []
        for mid, definition in glossary[term]:
            meanings.append(escape(definition)+f' <a href="#{mid}" aria-label="Handbook chapter {mid[1:]} for {escape(term)}">§{mid[1:]}</a>')
        out.append('<div><dt>'+escape(term)+'</dt><dd>'+'<br>'.join(meanings)+'</dd></div>')
    out.append('</dl></section></main></body></html>')
    return "\n".join(out) + "\n"


def sheet(modules):
    return start("Commercial contract review sheet", sheet=True) + """
<header class="refhead"><div class="kicker">Working the commercial contract</div><h1>Commercial contract review sheet</h1><p class="deck">Take one disputed clause from the signed file through to a decision the client can act on.</p></header>
<div class="sgrid">
<section><h2>Read the operative promise</h2>
<h3>Build the signed set</h3><p>Record parties, capacity, master, order, schedules and effective amendments. Mark which draft, missing attachment or approval could change your answer.</p>
<h3>Annotate the clause</h3><p>Underline the actor and duty. Box the trigger, clock, evidence and exception. Name the remedy and the provision that could limit it. Test the cross-reference on a real date.</p>
<h3>Trace the money</h3><p>Rebuild one invoice or settlement. Separate cost, refundable hold, credit, tax and disputed amount. Put the payment and recovery dates on a cash calendar.</p>
<div class="sheet-check"><b>Write in the margin</b><p>Who does what, by when, on whose evidence? What changes if they miss?</p></div>
</section>
<section><h2>Predict and negotiate</h2>
<h3>Find a comparable outcome</h3><p>Use the same unit, starting event and remedy. Record the independent sample and exclusions. A model form explains wording; a signed term evidences an outcome.</p>
<h3>Weigh leverage</h3><p>Record each side’s opening ask. Score independent facts from the client’s view at −1, 0 or +1. Cap the sum at ±2. Time, switching options and performance constraints can outweigh drafting control.</p>
""" + modules[14][2] + """
<p>For a usable band, move the median towards the favoured quartile by |score| ÷ 2 of the distance, within the offers. With fewer than four comparable outcomes, widen carefully or state the uncertainty.</p>
</section>
<section><h2>Price and instruct</h2>
<p class="formula">Retained loss = max(0, gross loss − collectible recovery)</p>
<p>Remove excluded losses, apply the remaining cap, then check collectibility. Multiply retained loss by the event probability. Show the adverse loss and peak cash separately.</p>
<p class="formula">Break-even price = alternative cost − other certain costs − expected retained loss</p>
<h3>Sign</h3><p>Economics, operating conditions, cash needs and authority all fit. Assign the first duty and its date.</p>
<h3>Negotiate</h3><p>Give a specific edit, fallback and deadline that cure the gap. Name the person who can approve it.</p>
<h3>Walk or seek new authority</h3><p>Show which hard stop or cost gap remains, the feasible alternative and when it expires.</p>
</section></div><footer class="sheet-footer"><b>Your memo</b> Clause and version · client position · fallback · kept risk · verdict · owner, deadline and proof</footer></main></body></html>
"""


if __name__ == "__main__":
    lessons = read_modules()
    (COURSE / "handbook.html").write_text(handbook(lessons))
    (COURSE / "cheatsheet.html").write_text(sheet(lessons))
