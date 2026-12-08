// Each assignment saves working notes and the first submitted version in the existing course export.
const fieldAssignments = ['bulletin', 'consultation', 'court', 'buyer', 'independent'];
for (const id of fieldAssignments) LAB[id] = main => openAssignment(main, id);

async function openAssignment(main, id) {
  const response = await fetch('assignments/' + id + '.json');
  if (!response.ok) throw new Error('Assignment unavailable');
  const file = await response.json();
  const key = field => 'assignment-' + id + '-' + field;
  const read = field => savedText(key(field));
  const write = (field, value) => keepText(key(field), value);
  const count = file.tasks.length;
  const stage = () => Math.min(count + 1, Math.max(1, Number(read('stage')) || 1));
  const desk = el('article', {class:'prose policy-desk fieldwork'});
  main.append(desk);
  function markChanged() {
    if (P.labs[id]) { delete P.labs[id]; saveP(); renderSide(); }
    const status = desk.querySelector('.portfolio-status');
    if (status) status.textContent = 'Changes saved. Record your self-review after revising.';
  }
  function field(label, name, multiline = true) {
    const control = el(multiline ? 'textarea' : 'input', {id:key(name), 'data-field':name});
    control.value = read(name);
    control.addEventListener('input', () => {
      write(name, control.value);
      markChanged();
    });
    return el('div', {class:'writing-field'}, el('label', {for:key(name)}, label), control);
  }
  function download() {
    const lines = [file.title, file.brief];
    file.sources.filter(s => (s.fromTask || 1) <= stage()).forEach(s => lines.push(s.title, s.url));
    file.tasks.slice(0, stage()).forEach((task, i) => {
      lines.push('Assignment ' + (i+1), task.prompt, 'Working draft', read('draft'+i), 'Source trail', read('cite'+i));
      if (read('original'+i)) lines.push('First recorded version', read('original'+i), read('originCite'+i));
    });
    if (read('review')) {
      lines.push('Review', read('revision'));
      (file.scoreGuide || []).forEach((criterion,i) => lines.push(criterion, 'Self-score: ' + (read('score'+i) || 'unmarked')));
    }
    const url = URL.createObjectURL(new Blob([lines.join('\n\n')], {type:'text/plain;charset=utf-8'}));
    const link = el('a', {href:url, download:id+'-policy-file.txt'}); link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function draw(focus) {
    const step = stage();
    desk.replaceChildren(el('p', {class:'kicker'}, 'Field assignment · '+file.minutes+' min estimated'),
      el('h1', {}, file.title), el('p', {class:'lede'}, file.brief),
      el('a', {href:'docs/read-a-file.html',target:'_blank',rel:'noopener'}, 'Open the worked reading guide ↗'),
      el('h2', {}, 'Your source file'));
    for (const s of file.sources.filter(s => (s.fromTask || 1) <= step)) {
      const links = el('div', {class:'file-links'});
      if (s.local) links.append(el('a', {href:s.local,target:'_blank',rel:'noopener'}, 'Read the course copy ↗'));
      links.append(el('a', {href:s.url,target:'_blank',rel:'noopener'}, 'Open official source ↗'));
      desk.append(el('section', {class:'original-source'}, el('h3', {}, s.title), el('p', {}, s.locator), el('p', {}, s.why), links));
    }
    for (const note of file.reading) desk.append(el('details', {}, el('summary', {},note.heading), el('p', {},note.text)));
    for (const [i,task] of file.tasks.entries()) {
      if (i+1 > step) break;
      const panel = el('section', {class:'submission',id:'task-'+i,tabindex:'-1'},
        el('h2', {}, 'Assignment '+(i+1)), el('p', {},task.prompt), el('p', {class:'mut'}, task.format),
        field('Your work product','draft'+i), field('Source trail · document, pinpoint and the claim it supports','cite'+i));
      if (step === i+1) {
        const msg = el('p', {'aria-live':'polite'});
        const next = el('button', {}, i+1 === count ? 'Record draft and review sources' : 'Record draft and open next task');
        next.onclick = () => {
          if (!read('draft'+i).trim() || !read('cite'+i).trim()) {
            msg.textContent = 'Enter your draft and a source trail before recording this version.'; return;
          }
          write('original'+i, read('draft'+i)); write('originCite'+i, read('cite'+i));
          write('stage', String(step+1)); draw(i+1 < count ? 'task-'+(i+1) : 'source-review');
        };
        panel.append(next, msg);
      } else {
        panel.append(el('details', {}, el('summary', {}, 'First recorded version'), el('p', {class:'preserve-lines'},read('original'+i)),el('p', {},read('originCite'+i))));
      }
      desk.append(panel);
    }
    if (step > count) {
      const checks = el('section', {id:'source-review',tabindex:'-1'},
        el('h2', {},file.checks.length ? 'Verify your reading' : 'Review your evidence'),
        el('p', {},file.checks.length ? 'Use the files to answer these factual questions. Your written recommendations are assessed separately by comparison with the models.' : 'Your choice of state determines the answer. Test the evidence and recommendation against the review criteria.'));
      desk.append(checks);
      const messages = [];
      file.checks.forEach((check,i) => {
        const msg = el('p', {'aria-live':'polite'});
        messages.push(msg);
        checks.append(field(check.prompt,'check'+i,false), el('details', {},el('summary', {},'Reading hint'),el('p', {},check.hint)),msg);
      });
      function checksPass(show) {
        const tidy = s => s.trim().toLowerCase().replace(/\s+/g,' ');
        return file.checks.map((c,i) => {
          const ok = c.answers.some(a => tidy(String(a)) === tidy(read('check'+i)));
          if (show) messages[i].textContent = ok ? c.explanation : 'Recheck this passage and the requested answer format.';
          return ok;
        }).every(Boolean);
      }
      const allDrafted = () => file.tasks.every((_,i) => read('draft'+i).trim() && read('cite'+i).trim());
      const compare = el('button', {},'Compare the written work');
      const status = el('p',{'aria-live':'polite'});
      checks.append(compare,status);
      compare.onclick = () => {
        if (!allDrafted()) { status.textContent='Each submission needs a draft and source trail.'; return; }
        if (!checksPass(true)) { status.textContent='Review the marked findings before comparing the work.'; return; }
        write('review','yes'); draw('self-review');
      };
      if (read('review')) {
        const review = el('section', {id:'self-review',tabindex:'-1'},el('h2', {},file.scoreGuide ? 'Assess your independent file' : 'Review your working file'));
        desk.append(review);
        file.tasks.forEach((task,i) => review.append(el('h3', {}, 'Assignment '+(i+1)+' · Review'),
          el('p',{class:'preserve-lines'},task.model), el('ul',{},task.criteria.map(c=>el('li',{},c)))));
        const scores = file.scoreGuide || [];
        scores.forEach((criterion,i) => {
          const select = el('select', {id:key('score'+i)},el('option',{value:''},'Select a score'),
            ...['0','1','2'].map(n=>el('option',{value:n},n)));
          select.value = read('score'+i);
          select.onchange=()=>{write('score'+i,select.value);markChanged();};
          review.append(el('label',{for:key('score'+i)},criterion),select);
        });
        review.append(field('Revision note · identify one claim you changed or retained, its evidence, and the next action.','revision'));
        const finish=el('button',{},'Record self-review');
        function resultLabel() {
          if (!scores.length) return 'Portfolio self-reviewed';
          const marks = scores.map((_,i)=>Number(read('score'+i)));
          const total = marks.reduce((a,b)=>a+b,0);
          const passes = total >= 8 && marks[1] >= 1 && marks[2] >= 1;
          return 'Self-score '+total+'/10 · '+(passes ? 'Meets the portfolio standard' : 'Revise the portfolio');
        }
        const outcome=el('p',{class:'portfolio-status','aria-live':'polite'},P.labs[id] ? resultLabel() : '');
        finish.onclick=()=>{
          if (!allDrafted() || !checksPass(true) || !read('revision').trim() || scores.some((_,i)=>read('score'+i)==='')) {
            outcome.textContent='Complete the source trail, factual checks and self-review fields.'; return;
          }
          const result = resultLabel();
          P.labs[id]=result.endsWith('Revise the portfolio') ? 'Revision due' : 'Portfolio self-reviewed';
          saveP(); renderSide(); outcome.textContent=result;
        };
        review.append(finish,outcome);
      }
    }
    desk.append(el('button',{class:'sec',onclick:download},'Download working file'),
      el('p',{class:'mut'},'Drafts save in this browser. Your download includes the source trail and first recorded versions.'));
    if(focus) desk.querySelector('#'+focus)?.focus();
  }
  draw();
}
