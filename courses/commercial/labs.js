const LAB = {};
const button = (label, action) => el('button', {type:'button', onclick:action}, label);
function labHead(view,id,intro) {
  const title = LABS.find(row=>row[0]===id)[1];
  view.append(el('div',{class:'kicker'},title.split(' · ')[0]),el('h1',{},title.split(' · ')[1]),el('p',{class:'lede'},intro));
}
function markLab(id,result) {
  const best = workshopScore(P.labs[id]);
  const attempt = workshopScore(result);
  if (best && attempt && best.total === attempt.total && best.earned > attempt.earned) return;
  P.labs[id]=result; saveP(); renderSide();
}
function memoField(label,key) {
  const area=el('textarea',{rows:4,oninput:event=>keepText(key,event.target.value)});
  area.value=savedText(key);
  return el('label',{},el('span',{},label),area);
}
function choiceField(prompt,choices) {
  const select=el('select',{},el('option',{value:''},'Choose an answer'),...choices.map(t=>el('option',{value:t},t)));
  return {label:el('label',{},el('span',{},prompt),select),select};
}
function resultArea() {return el('div',{class:'lab-result','aria-live':'polite'});}
async function readFile(filename) {
  const response=await fetch('docs/'+filename);
  if(!response.ok) throw Error('Reading unavailable.');
  return response.text();
}
function deskLayout(view,source,form) {
  view.append(el('div',{class:'split reading-desk'},el('div',{class:'doc',tabindex:0,'aria-label':'Reading file'},source),form));
}
function sourceLink(file) {return el('a',{href:'docs/'+file,target:'_blank',rel:'noopener'},'Open reading in a new tab ↗');}

LAB.extract=async function(view) {
  labHead(view,'extract','Choose a public text. Read it in context, commit to a reading of each provision, then check the section and evidence. Four complete readings finish this workshop.');
  const rows=await publicExhibits();
  const chooser=choiceField('Document',rows.map(r=>r.title));
  chooser.select.removeChild(chooser.select.firstChild);
  const block=el('div');view.append(chooser.label,block);
  let version=0;
  async function open() {
    const request=++version;
    const row=rows.find(r=>r.title===chooser.select.value);
    const content=await readFile(row.file);
    if(request!==version) return;
    block.replaceChildren();
    const form=el('div',{class:'lab-form'},sourceLink(row.file));
    const inputs=row.fields.map(f=>choiceField(f.prompt,f.options));
    const feedback=resultArea(); form.append(...inputs.map(i=>i.label));
    form.append(button('Check my reading',()=>{
      if(inputs.some(i=>!i.select.value)){feedback.textContent='Answer each question before checking.';return;}
      const marks=gradeExtraction(row,inputs.map(i=>i.select.value));
      feedback.replaceChildren(...row.fields.map((f,i)=>el('p',{},el('b',{},marks[i]?'Correct. ':'Revisit this clause. '),f.value+' · '+f.section,el('q',{},f.quote))));
      const best=LS.get('cc_graded',{});
      const count=rows.filter(r=>best[r.id]===r.fields.length).length;
      markLab('extract',Math.min(count,4)+' / 4 readings');
    }),feedback);
    deskLayout(block,content,form);
  }
  chooser.select.onchange=()=>open().catch(()=>block.replaceChildren('Could not load this reading.'));
  await open();
};
const AUDIT = [
  ['The agreed order costs 75,000 for all four models.','Supported','B1 and C1. Four × 18,000 plus 3,000 for one removable wall.'],
  ['Collection by the carrier starts the ten-day review clock.','Contradicted','A2 and B2–B3. Delivery and the evidence bundle must both arrive.'],
  ['Both models already have the written acceptance needed for the A3 payment clock.','Contradicted','A3 and E. The second model has a receipt, but lacks its test sheet and written acceptance.'],
  ['The laboratory approved the next variation by acknowledging physical receipt.','Contradicted','A5, D and E. The engineer can record physical facts; both designated signers must approve a variation.'],
  ['21,000 remains available under the equipment damage limit.','Supported','A4 and E. Deduct the 9,000 already paid from 30,000.'],
  ['The fabricator has bought equipment damage insurance for 21,000.','Unestablished','A4 limits contractual liability. The file contains no policy or confirmation of insurance.']
];
LAB.errors=async function(view) {
  labHead(view,'errors','An internal handover contains six claims about the flume laboratory. Decide which the signed file supports, contradicts or leaves open.');
  const form=el('div',{class:'lab-form'},sourceLink('practice-file.txt'));
  const fields=AUDIT.map(a=>choiceField(a[0],['Supported','Contradicted','Unestablished']));
  const out=resultArea(); form.append(...fields.map(f=>f.label));
  form.append(button('Check the handover',()=>{
    if(fields.some(f=>!f.select.value)){out.textContent='Classify all six claims.';return;}
    const marks=fields.map((f,i)=>f.select.value===AUDIT[i][1]);
    out.replaceChildren(...AUDIT.map((a,i)=>el('p',{},el('b',{},(i+1)+'. '+(marks[i]?'Correct. ':'Revisit. ')),a[2])));
    markLab('errors',marks.filter(Boolean).length+' / 6 supported readings');
  }),out); deskLayout(view,await readFile('practice-file.txt'),form);
};
LAB.issues=async function(view) {
  labHead(view,'issues','Act for the laboratory. Respond to the unsigned variation in the margin, propose a narrow edit and write an instruction for the person who will run it. Your draft is saved in this browser.');
  const form=el('div',{class:'lab-form'},sourceLink('practice-file.txt'));
  const prompts=['Record the governing clauses and the practical consequence of D1.','Write a proposed replacement for D1 and a comment the fabricator can answer.','Name your fallback, approval limit, clock owner and evidence.'];
  const areas=prompts.map((p,i)=>memoField(p,'issues'+i));const out=resultArea();
  form.append(...areas,button('Compare my draft',()=>{
    if(areas.some(a=>!a.querySelector('textarea').value.trim())){out.textContent='Write all three parts first.';return;}
    out.replaceChildren(el('h3',{},'One workable response'),el('p',{},'A2 and B2 govern today. D1 would let missing evidence and five days of silence turn physical receipt into acceptance. A3 expressly requires written acceptance and a correct invoice. D1 would deem a silent buyer to have accepted. The drafts leave open whether silence can start the payment clock. Settle that point in both clauses.'),
      el('p',{},'Proposed edit: The laboratory will issue a pass or a list of failed tests within eight working days after it receives the model, the gauge photograph and the signed result sheet. The same clock applies to a corrected submission. Silence leaves acceptance open. For A3, the payment period begins only after both written acceptance and receipt of a correct invoice.'),
      el('p',{},'Margin comment: Your team needs a release date. Can we reserve a retest slot and escalate a missed response to both project leads the next morning? We can promise a response once the file is complete.'),
      el('p',{},'Fallback: retain B2’s ten days and book a short retest slot by agreement. Do not move the test week or exceed the loss mandate without the director. After signature the test engineer logs receipt of all three items and stores the dated result.'),
      el('p',{},'Self-check: point to a controlling clause, choose a realistic clock, preserve a remedy, specify approval, and identify the record that starts the clock.'));
    markLab('issues','Draft compared');
  }),out);
  deskLayout(view,await readFile('practice-file.txt'),form);
};
const inspectionSample=[
  ['Signed resurvey order A','4','Working days; complete file'],['Signed resurvey order B','6','Working days; complete file'],
  ['Signed resurvey order C','8','Working days; complete file'],['Signed resurvey order D','10','Working days; complete file'],
  ['Signed resurvey order E','12','Working days; complete file'],['Open bid F','18','Unaccepted opening ask'],['Dispatch form G','14','Calendar days after dispatch']
];
LAB.landing=function(view) {
  labHead(view,'landing','Fictional negotiation. A contractor asks for four working days to inspect a complete resurvey file. The buyer wants twelve. Practise making a conditional forecast before reading the outcome.');
  const form=el('div',{class:'lab-form'},el('p',{},'The buyer has a ready substitute (+1). The other stated factors are neutral. A longer review helps the buyer. Use the course interpolation rule and round only at the end.'));
  const table=el('table',{class:'bs'},el('thead',{},el('tr',{},...['Record','Days','Basis'].map(t=>el('th',{},t)))),
    el('tbody',{},...inspectionSample.map(r=>el('tr',{},...r.map(t=>el('td',{},t))))));
  view.append(table,form);
  const inputs=['Comparable signed records','Median in working days','Predicted working days at +1'].map(label=>{
    const input=el('input',{type:'number',step:'any'});form.append(el('label',{},el('span',{},label),input));return input;
  });
  const out=resultArea();form.append(button('Reveal the closing record',()=>{
    if(inputs.some(i=>i.value==='')){out.textContent='Record all three answers before the reveal.';return;}
    const values=inspectionSample.slice(0,5).map(r=>Number(r[1]));
    const mid=quartile(values,.5), high=quartile(values,.75);
    const keys=[values.length,mid,mid+(high-mid)/2];
    const n=inputs.filter((i,j)=>Number(i.value)===keys[j]).length;
    out.replaceChildren(el('p',{},n+' of 3 correct. Five comparable signed orders give 6, 8 and 10 working days at the lower quartile, median and upper quartile. One positive factor moves halfway from 8 to 10: nine working days.'),
      el('p',{},'Fictional close: eight days for a first review and three for corrected pages. The buyer obtained a reserved review slot; the contractor gained a short second clock. A one-number prediction missed this trade. The sample describes this exercise only.'));
    markLab('landing',n+' / 3 predictions');
  }),out);
};
function retained(input) {
  const capLeft=Math.max(0,input.cap-input.prior);
  const claimable=Math.max(0,input.loss-input.excluded);
  const recovery=Math.min(claimable,capLeft,input.collectible);
  return {...priceExposure({...input,recovery}),capLeft,claimable,recovery};
}
const baseRisk={price:52000,costs:4000,loss:80000,excluded:15000,cap:60000,prior:12000,collectible:41000,probability:20,ceiling:65000};
LAB.exposure=function(view) {
  labHead(view,'exposure','Fictional buyer’s model. Compare the cost of a service with the amount the buyer would pay to get the same result elsewhere. Test one loss event over the same contract period. Enter money in AED.');
  const form=el('div',{class:'lab-form'}), inputs={}, out=resultArea();
  const labels={price:'Contract price',costs:'Certain costs outside price',loss:'Gross loss if event occurs',excluded:'Part of loss excluded by the contract',cap:'Aggregate cap for this claim class',prior:'Earlier claims consuming the cap',collectible:'Maximum cash collectible from provider',probability:'Chance of this event (%)',ceiling:'Cost of the feasible alternative'};
  const grid=el('div',{class:'risk-inputs'}); form.append(grid);
  for (const [key,label] of Object.entries(labels)) {
    const field=el('input',{type:'number',min:0,step:'any',value:baseRisk[key]});
    if(key==='probability') field.max='100';
    inputs[key]=field;grid.append(el('label',{},el('span',{},label),field));
  }
  const calculate=(save)=>{
    const values={};
    for(const [key,field] of Object.entries(inputs)){
      if(field.value==='' || !field.checkValidity() || !Number.isFinite(field.valueAsNumber)){out.textContent='Enter non-negative amounts and a probability between zero and 100.';return;}
      values[key]=field.valueAsNumber;
    }
    if(values.excluded>values.loss){out.textContent='The excluded part cannot exceed the gross loss.';return;}
    const r=retained(values);
    out.replaceChildren(el('p',{},'Covered loss '+fmt(r.claimable)+' · remaining cap '+fmt(r.capLeft)+' · collectible recovery '+fmt(r.recovery)+'.'),
      el('p',{},'Retained if it happens '+fmt(r.tail)+' · expected retained loss '+fmt(r.kept,2)+'.'),
      el('p',{},'Effective cost '+fmt(r.effective,2)+' · highest break-even price '+fmt(r.breakEven,2)+' · headroom '+fmt(r.headroom,2)+'.'),
      el('p',{},'If reimbursement arrives late, cash needed before it arrives can reach the entire gross loss. Compare that funding gap and the retained tail with the client’s separate limits.'));
    if(save) markLab('exposure','Scenario calculated');
  };
  form.append(button('Calculate my scenario',()=>calculate(true)),out);view.append(form);calculate(false);
};
const MANDATES=[
  {name:'Bell inspection',price:36000,costs:2000,loss:30000,recovery:18000,probability:10,ceiling:42000,limit:15000,
    position:'A complete set of inspection records is attached. The supplier will not exceed the quoted recovery. The buyer can fund the gross loss until the claim is paid.',
    verdict:'Sign',why:'The effective cost is 39,200 against 42,000. The 12,000 adverse tail fits the 15,000 retained-loss limit. Assign somebody to keep the inspection record.'},
  {name:'Tidal clock overhaul',price:54000,costs:4000,loss:50000,recovery:10000,probability:20,ceiling:64000,limit:25000,
    position:'The supplier is willing to raise collectible recovery to 30,000 at the same price if the buyer accepts two scheduled inspections. The amendment still needs agreement and signatures. Those visits fit the stated costs.',
    verdict:'Negotiate',why:'As offered, effective cost is 66,000 and the 40,000 tail exceeds authority. With 30,000 collectible recovery, effective cost falls to 62,000 and the tail to 20,000. Sign only on that amendment.'},
  {name:'Meteorite case transport',price:29000,costs:3000,loss:100000,recovery:5000,probability:5,ceiling:40000,limit:30000,
    position:'The owner cannot retain more than the stated loss limit. The carrier declines a higher limit, no suitable cover is available before collection and the owner cannot change the mandate.',
    verdict:'Walk',why:'Expected effective cost is 36,750. The owner could retain 95,000 on loss, well over 30,000. A price concession cannot cure this mandate.'}
];
LAB.desk=function(view) {
  labHead(view,'desk','You advise the buyer. For each fictional mandate, calculate the current effective cost and make a decision within the buyer’s authority. All figures are AED over one job.');
  const passed=LS.get('cc_graded_desk',{});
  MANDATES.forEach((m,i)=>{
    const form=el('section',{class:'lab-form'},el('h2',{},m.name),el('p',{},m.position),
      el('p',{},'Price '+fmt(m.price)+', certain extra cost '+fmt(m.costs)+', alternative '+fmt(m.ceiling)+'. Gross event loss '+fmt(m.loss)+', collectible recovery '+fmt(m.recovery)+', event probability '+m.probability+'%. Maximum authorised retained loss '+fmt(m.limit)+'.'));
    const field=el('input',{type:'number',min:0,step:'any'});
    const verdict=choiceField('Your decision on the presented package',['Sign','Negotiate','Walk']);
    const draft=memoField('What decides it? Name the term, the tail and the action owner.','desk'+i);
    const out=resultArea();
    form.append(el('label',{},el('span',{},'Current effective cost (AED)'),field),verdict.label,draft,button('Check this mandate',()=>{
      if(field.value===''||!verdict.select.value||!draft.querySelector('textarea').value.trim()){out.textContent='Enter the current cost, decision and reason before checking.';return;}
      const r=priceExposure(m);const ok=Math.abs(field.valueAsNumber-r.effective)<.01 && verdict.select.value===m.verdict;
      out.replaceChildren(el('p',{},el('b',{},ok?'Correct. ':'Revisit. '),m.why),el('p',{},'The price that just matches the alternative at current recovery is '+fmt(r.breakEven)+' before applying the loss limit.'));
      if(ok)passed[i]=true; LS.set('cc_graded_desk',passed); markLab('desk',Object.keys(passed).length+' / 3 mandates');
    }),out);view.append(form);
  });
};
const COLD_FILES = {
  '01': {
    client:'customer commissioning independent design work',
    model:'Sections 8.1–8.3 and 9.1–9.4 require you to connect the category of third-party claim, the cap and the loss exclusions to the completed Key Terms. The provider’s promise has a claims procedure; give the person receiving a demand a route to notify the provider promptly. Negotiate a written scope and effective cover for an identified risk before issuing the first SOW.'
  },
  '05': {
    client:'customer buying a hosted service',
    model:'Section 8.1 points to the Cover Page for the limit. Check its amount and any exceptions alongside the scope of section 9. A suspension within section 2.2 can affect operations before a claim is resolved. Price six weeks of continuity, identify what data can be recovered, and have the account owner test the export while access is available.'
  },
  '08': {
    client:'licensee installing a software product',
    model:'Trace the licence scope in section 1.1, separate open-source rights in 1.5, and then follow sections 7 and 8 for a third-party claim. Record which party is protected and which claim types and exceptions the order actually selects. Ask the deployment owner to record the approved users, versions and third-party notices before installation.'
  },
  '10': {
    client:'partner proposing to use the other party’s brand at an event',
    model:'Sections 3.1, 3.3 and 3.4 determine whether the proposed artwork is permitted, whether changes need permission and how sample approval works. Read sections 9 and 10 before promising to cover a third-party objection. Ask for a dated approval process with an authorised signer. Give the event producer the approved artwork and permission expiry.'
  },
  '13': {
    client:'public buyer ordering goods and services in the setting of this UK model',
    model:'Separate the conditions for goods in 4.2 from those for services in 4.3. Read the liability schedule and conditions 12.1–12.6, including exceptions and liability for specific indemnities. Compare any sterling cap to the fictional AED mandate only after obtaining a conversion basis. Identify any procurement restriction before treating an amendment as available. Assign an owner to reconcile delivery evidence and the signed Order Form.'
  }
};
LAB.cold=async function(view) {
  labHead(view,'cold','Choose a public agreement and assume you are reviewing it for the client identified in the mandate before signature. Work directly from the text. Your written judgment is self-assessed against the evidence and rubric.');
  const rows=await publicExhibits();
  const options=rows.filter(r=>Object.hasOwn(COLD_FILES,r.id));
  const eligible=options.length ? options : rows;
  const choose=choiceField('Agreement',eligible.map(r=>r.title));choose.select.removeChild(choose.select.firstChild);
  const block=el('div');view.append(choose.label,block);
  let version=0;
  async function open(){
    const request=++version;
    const r=eligible.find(a=>a.title===choose.select.value);const doc=await readFile(r.file);
    if(request!==version)return;
    const form=el('div',{class:'lab-form'},sourceLink(r.file),el('p',{},'You act for the '+COLD_FILES[r.id].client+'. Mandate: no unfunded third-party exposure above AED 45,000. The commercial owner can obtain a replacement within six weeks. You have a form, with some commercial fields still to agree.'));
    const fields=['Name the instrument, its parties or blank roles, and the other documents needed.','Cite two sections. For each, state the trigger, duty, remedy and what the words leave open.','Write a margin comment, a client fallback and what the supplier receives in return.','Advise sign, negotiate or walk. Identify an unknown that would change the call and give someone a post-signature action.'].map((p,i)=>memoField(p,'cold'+r.id+i));
    const out=resultArea();form.append(...fields,button('Compare to the source and rubric',()=>{
      if(fields.some(f=>!f.querySelector('textarea').value.trim())){out.textContent='Complete the four parts before comparing.';return;}
      out.replaceChildren(el('h3',{},'Compare your clause readings'),
        ...r.fields.map(f=>el('p',{},el('b',{},f.section+' · '),f.value,el('q',{},f.quote))),
        el('h3',{},'One source-based review'),el('p',{},COLD_FILES[r.id].model),el('h3',{},'Review your recommendation'),el('p',{},'A template alone does not settle the mandate. Establish whether an identified third-party loss can arise, where any cap applies, what remains collectible and which commercial fields are incomplete. Put a number or an explicit unknown beside the exposure.'),
        el('p',{},'Check your memo for a precise section, both sides’ reasons, a feasible alternative, a condition someone can verify and a named role to act. A different recommendation is defensible if your evidence and assumptions support it. The written memo receives no automated correctness score.'));
      markLab('cold','Memo compared');
    }),out);
    block.replaceChildren();deskLayout(block,doc,form);
  }
  choose.select.onchange=()=>open().catch(()=>block.replaceChildren('Could not load this agreement.'));
  await open();
};

LAB.draft=function(view) {
  labHead(view,'draft','Draft a usable statement of work from a commercial brief. Then decide how to handle a change request and leave the next team a signing and delivery record.');
  const brief='Fictional commission · A conservation studio hires a colour specialist to prepare 30 numbered test tiles for a ceramic mural. The parties already have an MSA. Section 2 requires both authorised leads to sign each SOW and price change. Section 6 makes undisputed invoices payable 20 calendar days after receipt of a correct invoice for accepted work. The order can vary a master term only by naming its section.\n\nThe studio will deliver labelled clay and a target colour chart. The specialist needs 12 working days after receipt of both to supply the set and a firing log. Each numbered tile must match the agreed chart under the light specified on it. The studio can inspect within three working days of receiving a complete set and log. It wants corrections for failed tiles. The specialist wants to limit reinspection to the failed tiles. Neither side has agreed that silence means approval.\n\nThe quoted fee is AED 4,800 plus AED 40 for each of the 30 accepted tiles. No VAT or other charges for this exercise. The master sets the invoice clock; the parties have agreed a single invoice after completion. A curator asks by phone for five spare tiles at the same unit rate. The studio has authorised no change. Both leads are available tomorrow.\n\nBefore starting: record what the studio must supply, how the supplier proves receipt, when the duty begins, how failure is recorded, who can accept, what cost is approved, and how a real variation would enter the file.';
  const form=el('div',{class:'lab-form'});
  const prompts=['Write the scope paragraph: output, quantity, exclusions, inputs and starting event.','Write the acceptance paragraph: test, evidence, clock, correction and retest.','Write the fee and change paragraph, including your response to the curator.','Write two handover entries. Give the person responsible, deadline or triggering event, evidence and escalation.'];
  const areas=prompts.map((q,i)=>memoField(q,'draft'+i));
  const price=el('input',{type:'number',min:0,step:'any'});price.value=savedText('draftPrice');price.oninput=()=>keepText('draftPrice',price.value);
  const out=resultArea();
  form.append(...areas,el('label',{},el('span',{},'Approved total price for the original completed work (AED)'),price),
    button('Compare my SOW and handover',()=>{
      if(areas.some(a=>!a.querySelector('textarea').value.trim())||!price.value){out.textContent='Draft the four entries and calculate the approved price first.';return;}
      const total=4800+40*30,correct=price.valueAsNumber===total;
      out.replaceChildren(el('h3',{},correct?'Approved price confirmed':'Recheck the approved fee'),
        el('p',{},'4,800 plus 30 × 40 is 6,000. Five spares would add 200 if separately agreed. The phone request does not change the signed price.'),
        el('h3',{},'Compare the wording you drafted'),el('p',{},'Scope: The specialist will deliver 30 numbered test tiles and the matching firing log within 12 working days after it acknowledges receipt of both the labelled clay and target chart. Spare tiles are outside the order.'),
        el('p',{},'Acceptance: Within three working days after receipt of all tiles and the log, the studio’s designated reviewer will send written acceptance or list the failed tile numbers and chart discrepancies under the specified light. Agree a correction period before signature. After resubmission, retest the listed tiles against the same standard.'),
        el('p',{},'Fees: The fixed preparation fee is 4,800 plus 40 per accepted tile. Invoice once after the completed work is accepted; section 6 governs the payment clock. Send the requested spares to both leads as a proposed 200 variation with the revised delivery date. Order them only after both sign.'),
        el('p',{},'Handover: The project lead keeps the dated acknowledgement of both inputs, records the due day and escalates a missing input. The reviewer keeps the numbered test sheet and completion decision. Finance matches the single correct invoice to that decision and records its receipt for section 6.'),
        el('p',{},'Check your draft against five tests: a reader can start the clock, repeat the test, identify a failure, reconcile the price and tell who may change it. Different workable wording is welcome; the four written answers are self-assessed.'));
      if(correct)markLab('draft','SOW compared');
    }),out);
  deskLayout(view,brief,form);
};
