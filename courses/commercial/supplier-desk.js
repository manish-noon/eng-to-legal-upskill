// The final file is written from the provider's side. Recovery pays the provider
// back after it pays the claim. The buyer's recovery models in earlier labs
// take the opposite perspective.
const supplierChecks = [
  {key:'draftLoss', label:'Retained loss if the event occurs under draft B2 (AED)', answer:28000,
    working:'B2 and D1. Pay the lower of 52,000 and 40,000. Collect 12,000 from insurance. The studio keeps 28,000 of the loss.'},
  {key:'revisedLoss', label:'Retained loss if the buyer’s conditional proposal is signed (AED)', answer:12000,
    working:'C and D1. Pay 24,000 and recover 12,000. The remaining 12,000 fits the 15,000 authority limit.'},
  {key:'contribution', label:'Expected contribution at the proposed 24,000 limit and quoted fee (AED)', answer:11000,
    working:'D1–D2. Expected retained loss is 25% × 12,000 = 3,000. Contribution is 48,000 − 34,000 − 3,000 = 11,000.'},
  {key:'minimumFee', label:'Lowest fee that meets the contribution requirement under that proposal (AED)', answer:45000,
    working:'D1–D2. The minimum fee covers 34,000 of certain costs, 3,000 of expected retained loss and the 8,000 contribution requirement. Keep this figure in the director’s private note.'}
];

LAB.supplier = async function(view) {
  labHead(view,'supplier','You represent the studio. Read the file, answer in your own words and write something the director could use at the negotiating table. The figures and both parties are fictional.');
  const file = 'supplier-order.txt';
  const form = el('div',{class:'lab-form'},sourceLink(file));
  const prompts = [
    ['authority','Controlling documents and authority','Which paper controls today? Cite the paragraphs that determine whether the crew can start.'],
    ['counter','Proposed message to the buyer','Write the words you would send the buyer. Give the limit, the clock, its starting event and what you will do if access is late.'],
    ['advice','Recommendation to the director','Write your private recommendation. Explain what each side gains, your signing conditions and what to do at the deadline.'],
    ['handover','Operational handover','Assign the first two operational actions. Give each a responsible role, trigger and record.']
  ];
  const drafts = prompts.map(([key,,label])=>memoField(label,'supplier-'+key));
  const fields = supplierChecks.map(check=>{
    const key = 'supplier-'+check.key;
    const input = el('input',{type:'number',min:0,step:'any'});
    input.value = savedText(key);
    input.addEventListener('input',()=>keepText(key,input.value));
    return {input,label:el('label',{},el('span',{},check.label),input)};
  });
  const verdict = choiceField('Instruction on the buyer’s current draft',['Sign','Negotiate','Walk']);
  verdict.select.value = savedText('supplier-verdict');
  verdict.select.addEventListener('change',()=>keepText('supplier-verdict',verdict.select.value));
  const out = resultArea();
  const values = ()=>drafts.map(d=>d.querySelector('textarea').value.trim());
  const compare = ()=>{
    if(fields.some(f=>f.input.value==='' || !f.input.checkValidity()) || values().some(v=>!v) || !verdict.select.value) {
      out.textContent='Complete the four readings and instructions, enter all four figures, and choose a verdict before comparing.';
      return;
    }
    const marks=fields.map((f,i)=>f.input.valueAsNumber===supplierChecks[i].answer);
    const decision=verdict.select.value==='Negotiate';
    const score=marks.filter(Boolean).length+Number(decision);
    out.replaceChildren(el('h3',{},score+' of 5 checks matched'),...supplierChecks.map((check,i)=>
      el('p',{},el('b',{},marks[i]?'Correct. ':'Revisit. '),check.working)),
      el('p',{},el('b',{},decision?'Decision matched. ':'Revisit the verdict. '),'Negotiate. Draft B2 leaves 28,000 at risk and just 7,000 in expected contribution. A1 leaves the job unsigned. The buyer’s email gives the studio a workable counter but supplies no authority to mobilise.'),
      el('h3',{},'One counter the buyer could sign'),
      el('p',{},'For order 4, replace the A3 limit with 24,000 in aggregate. In A4 replace the five-working-day period with two working days once the studio has received the final site plan and the agreed uninterrupted access has begun. Retain A4’s written timetable adjustment for a late input. The agreed price and A2 tests continue. Can both authorised signers approve this by Wednesday at 16:00?'),
      el('h3',{},'Compare your written advice'),
      el('p',{},'The garden gets its earlier report and more protection than under A3. The studio reserves a surveyor and stays within both limits. If the proposal falls away, offering a discount makes the studio’s margin worse and leaves the 28,000 tail intact. Release the slot and decline order 4 at the deadline.'),
      el('p',{},'The commercial director checks the signed B2 and A4 replacements before releasing the job. The survey lead logs the final plan and start of uninterrupted access, records the report deadline and flags interruptions in writing. The engineering lead keeps the A2 acceptance or failed-test record.'),
      el('p',{},'Check your own writing for an accurate citation, an exchange the buyer can accept, a private decision within authority and an action someone can verify. Written work is self-assessed.'));
    markLab('supplier',score+' / 5 checks');
  };
  const download=()=>{
    const lines=['Internal memo for the studio’s commercial director','Fictional sculpture garden order 4',
      'Decision: '+(verdict.select.value || '[Open]'),''];
    const prose=values();
    prompts.forEach((p,i)=>lines.push(p[1],prose[i] || '[Open]',''));
    lines.push('Economics','');
    supplierChecks.forEach((c,i)=>lines.push(c.label+': '+(fields[i].input.value || '[Open]')));
    const url=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/plain;charset=utf-8'}));
    const link=el('a',{href:url,download:'supplier-decision-memo.txt'});
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  form.append(el('h2',{},'Decision memo'),drafts[0],...fields.map(f=>f.label),verdict.label,
    ...drafts.slice(1),button('Check my decision',compare),
    el('button',{type:'button',class:'sec',onclick:download},'Download my memo'),out);
  form.addEventListener('input',()=>out.replaceChildren());
  deskLayout(view,await readFile(file),form);
};
