// The documents and grading key are public. Drafts are saved only in this browser.
const workshopFiles = {
  instrument: {
    title: 'Read the regulator’s file',
    remit: 'Historical file, 20 May 2026. A fictional facilities director wants to advertise the final digital connectivity rating of an unfinished building. The team holds a design-stage certificate. Give the director a three-sentence answer.',
    documents: [
      ['February consultation', 'Annexure II of the consultation paper contains proposed wording and date placeholders. Find the proposed treatment for buildings still under construction.', 'https://trai.gov.in/sites/default/files/2026-02/CP_27022026_0.pdf#page=55'],
      ['May amendment', 'Read amending regulation 6(c), which inserts subregulation 10(3). Trace each certificate to what has been evaluated. Read amending regulation 1(2) for commencement.', 'https://trai.gov.in/sites/default/files/2026-05/Regulation_14052026.pdf'],
      ['Client record · fictional', 'The building is still under construction. The agency has reviewed approved designs. No installation evaluation has been conducted and connectivity services are not operating.']
    ],
    question: 'Which statement can the director substantiate on these facts?',
    choices: ['The design has been assessed at the design stage.', 'The final rating has been issued, subject to commissioning.', 'The installation has been independently verified.'],
    key: 0,
    reason: 'Amended regulation 10(3) distinguishes design assessment, assessment after installation, and evaluation and award of the final rating once the installation certificate exists and services operate.',
    assignment: 'Identify the instrument, explain the missing evidence and give communications an action.',
    model: 'Describe the design-stage certificate using its actual label. Under amended regulation 10(3)(b)–(c), the file still needs an installation evaluation and certificate, operational service, and the agency’s final evaluation and award. Facilities should obtain the later records and communications should clear any final-rating wording against the award before release.',
    rubric: ['Names the provision that controls the answer', 'Distinguishes all three stages', 'Gives a usable instruction and names its owner']
  },
  watch: {
    title: 'Write the weekly brief',
    remit: 'Fictional case. You cover food laboratory grants in two districts. At noon on Thursday the finance director needs to decide whether to budget for calibration this month.',
    documents: [
      ['A · Funding call', 'Approved call, clause 4. An applicant must hold a current meter calibration certificate when it submits its application. Applications close on day 30.'],
      ['B · Workshop slide', 'A presenter invites comments on accepting certificates after submission. The published agenda labels this discussion a proposal.'],
      ['C · Register and coverage log', 'The client has four labs. Two certificates remain current through day 30. One expires on day 20 and one lab has never obtained a certificate. District East published its bulletin. District West’s bulletin was unavailable at noon. The grant issuer’s amendments register was checked at noon and carried no amendment.'],
      ['D · Internal timetable', 'All four labs plan to apply on day 29. Finance can fund two calibration appointments. An appointment takes seven days to arrange.']
    ],
    question: 'What should finance do with the current budget?',
    choices: ['Defer all appointments until day 29.', 'Reserve two appointments and verify certificate issue dates.', 'Fund one appointment because three certificates exist today.'],
    key: 1,
    reason: 'Test validity at planned submission. Two labs lack a certificate that will still count on day 29. An appointment alone is insufficient.',
    assignment: 'Write a four-line alert covering the controlling text, exposure, action and coverage gap.',
    model: 'Clause 4 of the approved call still tests the certificate on submission. Two of four labs need a current certificate by day 29. Finance should reserve both slots now and operations should confirm that certificates will be issued in time. The workshop proposal has no verified amendment behind it. Research should recheck the issuer’s register and the unavailable district bulletin before the next application review.',
    rubric: ['Pins the decision to clause 4 and the submission date', 'Counts two exposed applicants and checks issuance', 'Records the unreviewed source and a next check']
  },
  submission: {
    title: 'Draft a consultation response',
    remit: 'Fictional public archive. The archive invites comment on draft paragraph 7. You advise a group of volunteer cataloguers. Argue for a workable change that still lets the archive detect mistakes.',
    documents: [
      ['A · Draft paragraph 7', 'Each branch would transmit its complete catalogue reconciliation by noon each Friday. The consultation asks how reporting frequency would affect accuracy and staffing.'],
      ['B · Pilot ledger', 'Four staffed branches logged 2 hours each week for complete reconciliation. Two volunteer branches logged 6 hours each. The six branches selected themselves for a four-week trial. No comparison group or error trend was recorded.'],
      ['C · Archive operations', 'A duplicate catalogue number can prevent a reader from retrieving an item. Operations wants a fast route for serious errors and an auditable record of routine corrections.'],
      ['D · Submission instructions', 'Identify the paragraph, the capacity in which you respond and the evidence for any alternative. Submit by day 18. The group’s steering committee must approve the text before filing.']
    ],
    question: 'What can the group say from the ledger?',
    choices: ['Volunteer status caused an increase of four hours.', 'A monthly return would produce the same error rate.', 'Six participating branches recorded a combined 20 hours per week.'],
    key: 2,
    reason: 'Four times two plus two times six equals twenty. The pilot measures workload in a self-selected sample. It does not identify the effect on errors.',
    assignment: 'Write the group’s submission: proposed wording, evidence, public objective, limitation and a review point.',
    model: 'We represent volunteer cataloguers and support prompt correction of missing or duplicated identifiers. For paragraph 7, we propose that branches report retrieval-blocking errors within one working day of detection and reconcile ordinary corrections monthly. Six pilot branches reported 20 staff-hours per week in total under weekly reconciliation. This small, voluntary sample did not measure the effect on retrieval failures. Trial the alternative for eight weeks and compare unresolved retrieval failures and staff-hours by branch type. The steering committee should approve the figures and wording before filing.',
    rubric: ['Offers text an administrator can implement', 'States the measured burden and limits', 'Preserves the archive’s objective and tests the change']
  },
  entry: {
    title: 'Advise a business on market entry',
    remit: 'Historical reading of India’s E-Waste (Management) Rules, 2022 as issued. A fictional enterprise plans to restore and resell used desktop computers from two workshops. The investment committee wants to know whether a supplier’s existing registration covers its own activity.',
    documents: [
      ['A · Issued rules', 'Read rules 2, 3(1)(v), 4 and 7, and Schedule I. For this exercise assume both workshops are operated by the same company, the equipment is listed and no rule 2 exclusion applies.', 'https://www.wbpcb.gov.in/files/Fr-07-2024-07-15-04E_Waste%20Management%20Rules%202022.pdf#page=23'],
      ['B · Operating model · fictional', 'The company acquires used desktops, repairs them for use beyond their originally intended working life and sells them for the same use. Its contractor transports discarded components. The only certificate in the launch file names the contractor as a recycler.'],
      ['C · Review file · fictional', 'The committee can fund an application and preliminary site diligence now. It requires written clearance for each proposed location before authorising operations. No current amendment check, site-specific approvals review or company registration record is in the file.'],
      ['D · Administrative source', 'Use the Central Pollution Control Board’s portal and linked procedures to identify the documents an adviser would request for a current file.', 'https://eprewaste.cpcb.gov.in/']
    ],
    question: 'What can counsel conclude from the evidence supplied?',
    choices: ['Both sites can launch because their contractor is registered.', 'The planned activity fits the source definition of refurbishment. The company’s own registration position needs verification.', 'Each workshop necessarily requires a separate corporate registration under rule 4(2).'],
    key: 1,
    reason: 'Rule 4(2) addresses multiple categories of activity. The contractor’s status and the number of sites do not settle the company’s registration or local approvals.',
    assignment: 'Write a launch-gate note for the investment committee. Give the legal classification, one direct duty, one supplier dependency and the work still needed at each site.',
    model: 'Fund preliminary diligence. Reserve operational approval. Under the supplied original text the repair and resale model fits rule 3(1)(v), and rules 4 and 7 require the refurbisher to register. Operations should document how waste from refurbishment reaches a registered recycler and how portal reporting will be owned. Verify the contracting entity, permitted activities and validity of the recycler record. Counsel should check amendments, current procedures and both sites’ applicable approvals, then give separate site decisions supported by records. The supplier’s certificate alone clears neither site.',
    rubric: ['Uses the definition and the correct actor’s duties', 'Separates the contractor record from the company and site questions', 'Specifies what the committee can authorise today']
  },
  procurement: {
    title: 'Accept a piece of commissioned work',
    remit: 'You commission a fictional evaluation of adult learning centres. Compare the delivery against the agreed brief. The linked public procurement material is a reading on how a real buyer describes evaluation assignments.',
    documents: [
      ['A · Buyer reading', 'DMEO’s procurement toolkit includes actual requests for proposals and examples of terms of reference. Read the sections on defining the scope and monitoring execution.', 'https://www.dmeo.gov.in/en/resources/toolkits'],
      ['B · Agreed schedule · fictional', 'At milestone 2 supply a de-identified interview codebook, findings separated by centre type, and a limitations note. A second reviewer must be able to trace each published theme to an anonymised record ID.'],
      ['C · Delivery record · fictional', 'The report describes findings for both centre types and gives a non-response note. Its appendix maps 7 of 12 themes to record IDs. The codebook is missing. Interview recordings contain identifying voices. The buyer agreed to accept de-identified outputs only.']
    ],
    question: 'Which request best addresses the delivery gap?',
    choices: ['Send all audio recordings to the steering committee.', 'Supply the agreed codebook and trace the five unsupported themes or withdraw them.', 'Add five more interviewees irrespective of the existing evidence.'],
    key: 1,
    reason: 'The milestone calls for a traceable, de-identified work product. Additional interviews do not by themselves resolve the missing trail.',
    assignment: 'Draft the acceptance note. Identify what to retain, what to correct, how to retest and who signs.',
    model: 'Record milestone 2 as awaiting correction. Retain the centre comparison and limitations note for review. The supplier should deliver the codebook and link the five unmapped themes to anonymised IDs or retract those claims. The evaluation lead will trace all twelve original themes to an accepted disposition and review the revised codebook. The contract owner can then record the milestone decision against schedule B.',
    rubric: ['Tests delivery against the commissioned scope', 'Specifies both missing elements and a correction', 'Uses de-identified evidence and assigns acceptance']
  },
  memo: {
    title: 'Defend a recommendation',
    remit: 'Fictional capstone workshop. A museum trust wants to extend evening access. The board meets today. Choose an option under the approved funding terms, then revise your decision when the final cost arrives.',
    documents: [
      ['A · Board authority', 'The board may authorise up to ₹180,000 in incremental spending for a six-week pilot. Any higher amount requires separate funding approval before commitment. A permanent change requires a later vote.'],
      ['B · Operations', 'Six evenings at the central site cost ₹22,000 each, plus ₹24,000 once for setup. Twelve evenings across both sites cost ₹21,000 each plus the same setup. Both estimates exclude any accessible shuttle charge.'],
      ['C · Reader panel', 'Evening hours could help shift workers. People at the outer site report that the last accessible connection leaves early. Panel members volunteered. The trust has no baseline count of trips abandoned because of transport.'],
      ['D · Decision condition', 'For the one-site option the board requires an accessible return shuttle on every pilot evening. A supplier price is due tomorrow. Existing hours can continue at zero incremental cost.']
    ],
    question: 'What is the largest total shuttle charge the one-site pilot can absorb under existing authority?',
    choices: ['₹24,000 across six evenings.', '₹48,000 across six evenings.', '₹24,000 per evening.'],
    key: 0,
    reason: '₹180,000 − (6 × ₹22,000 + ₹24,000) = ₹24,000 for the whole pilot. The two-site base cost is ₹276,000.',
    assignment: 'Write a board memo giving your choice, a condition, the people affected and the evidence you will collect. Then open the late evidence and append a revision.',
    update: 'The written shuttle quote arrives at ₹30,000 for six evenings and is firm. No scope change has been priced. The board cannot increase the approved envelope today.',
    model: 'Before the quote, authorise preparation of the central pilot conditional on a suitable accessible shuttle costing at most ₹24,000 in total. The wider option already costs ₹276,000 before transport. After the quote the central pilot would cost ₹186,000. Maintain current hours while finance seeks another approved design or ₹6,000 of additional authority. Avoid committing the supplier pending approval. At a future pilot, operations should track successful return journeys and visits by site against comparable evenings, with an accessible way to record abandoned trips. Report attendance and exclusion together before any permanent vote.',
    rubric: ['Shows the base, threshold and updated gap', 'Revises the recommendation within board authority', 'Names who benefits, who might be excluded and what evidence will inform the next vote']
  }
};

function showWorkshop(main, id) {
  const file = workshopFiles[id];
  const desk = el('article', {class:'prose policy-desk'});
  main.append(desk);
  desk.append(el('h1', {}, file.title), el('p', {class:'lede'}, file.remit), el('h2', {}, 'The file'));
  for (const [name, summary, url] of file.documents) {
    desk.append(el('h3', {}, name), el('p', {}, summary));
    if (url) desk.append(el('a', {href:url, target:'_blank', rel:'noopener'}, 'Open original document ↗'));
  }
  const choice = el('select', {id:'finding'}, el('option', {value:''}, 'Choose a finding'));
  file.choices.forEach((answer, index) => choice.append(el('option', {value:String(index)}, answer)));
  choice.value = savedText(id + '-choice');
  const feedback = el('p', {class:'feedback', 'aria-live':'polite'});
  const draft = el('textarea', {id:'draft', spellcheck:true});
  draft.value = savedText(id);
  const review = el('section', {hidden:true}, el('h2', {}, 'Compare your work'), el('p', {}, file.model),
    el('ul', {}, file.rubric.map(item => el('li', {}, item))),
    el('p', {}, 'Use these criteria to revise your draft. The comparison records a self-review of your writing.'));
  const compare = el('button', {}, 'Compare with the model');
  const download = el('button', {class:'sec'}, 'Download my draft');
  function update() {
    compare.disabled = !draft.value.trim() || choice.value !== String(file.key);
    download.disabled = !draft.value.trim();
  }
  function changed() {
    if (P.labs[id]) { delete P.labs[id]; saveP(); renderSide(); }
    review.hidden = true;
    update();
  }
  draft.addEventListener('input', () => { keepText(id, draft.value); changed(); });
  function showFinding() {
    feedback.textContent = choice.value === '' ? '' : choice.value === String(file.key) ? file.reason : 'Recheck the documents and try again.';
  }
  choice.addEventListener('change', () => { keepText(id+'-choice', choice.value); showFinding(); changed(); });
  compare.onclick = () => {
    review.hidden = false;
    P.labs[id] = 'Compared with model'; saveP(); renderSide(); review.scrollIntoView({block:'nearest'});
  };
  download.onclick = () => {
    const url = URL.createObjectURL(new Blob([file.title+'\n\n'+draft.value], {type:'text/plain;charset=utf-8'}));
    const link = el('a', {href:url, download:'policy-'+id+'-draft.txt'});
    link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  desk.append(el('h2', {}, 'Check your reading'), el('label', {for:'finding'}, file.question), el('p', {}, choice), feedback,
    el('h2', {}, 'Your work product'), el('label', {for:'draft'}, file.assignment), draft);
  if (file.update) desk.append(el('details', {}, el('summary', {}, 'Open the late evidence'), el('p', {}, file.update)));
  desk.append(el('p', {class:'mut'}, 'Your draft saves in this browser. Check your finding and write a draft to unlock the model.'), compare, download, review);
  const nextFiles = {
    instrument: ['bulletin', 'Trace the change across two dated files'],
    watch: ['bulletin', 'Write and correct a brief from the original records'],
    entry: ['independent', 'Research legal authority in a new state'],
    submission: ['consultation', 'Respond to an actual consultation file'],
    procurement: ['buyer', 'Reconcile the buyer’s tender and corrigendum'],
    memo: ['court', 'Revise advice after receiving new site evidence']
  };
  const [nextId, nextTitle] = nextFiles[id];
  desk.append(el('h2', {}, 'Work from the original files'), el('a', {href:'#/lab/'+nextId}, nextTitle));
  review.hidden = !P.labs[id];
  showFinding(); update();
}
const LAB = Object.fromEntries(Object.keys(workshopFiles).map(id => [id, main => showWorkshop(main, id)]));
