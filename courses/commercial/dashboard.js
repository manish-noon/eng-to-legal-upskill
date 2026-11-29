const STATIONS = [
  {name:'Getting started',range:'Diagnostic · 01–03',ids:['d00','m01','m02','m03']},
  {name:'Running the service',range:'04–05',ids:['m04','m05']},
  {name:'Allocating risk',range:'06–08',ids:['m06','m07','m08']},
  {name:'Other agreements',range:'09–12',ids:['m09','m10','m11','m12']},
  {name:'Changes and controls',range:'13–14',ids:['m13','m14']},
  {name:'Making the call',range:'15–Final',ids:['m15','m16','x17']}
];
const EDITION = {
  name:'Commercial contracts',topic:'Services, trade and operations',
  title:['Working the ','commercial contract'],
  description:'Learn to read a promise, negotiate the terms that matter, and run the deal after signature.',
  image:'assets/workbench.webp',alt:'Paperwork and measuring tools on an instrument maker’s bench',
  exhibitLabel:'public readings',exhibits:24,labLabel:'Contract workshops',podcast:true,
  includeWorkshopsInProgress:true,
  isLabComplete(id,result) {
    const score = workshopScore(result);
    return score ? score.earned === score.total : Boolean(result);
  },
  limits:'<h2>Where to start</h2><p>For your first ten minutes, <a href="docs/reading-route.html">read one promise and learn the names of the papers</a>, then open <a href="#/m/m01">module 1</a>. If you already review agreements, take the diagnostic and use its links to revisit the decisions you missed. Each module and the final exam use an 80% first-try pass mark. Finish the nine workshops by <a href="#/lab/supplier">advising the supplier on an unsigned order</a>. You can download the decision memo you write.</p><p>The library includes 22 forms and procurement texts plus a <a href="docs/signed-pair.html">worked comparison of two signed MSAs</a>. Client mandates, negotiated outcomes and figures in the exercises are fictional. Confirm the governing law and local formalities for a live transaction.</p>'
};
