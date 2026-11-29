const MODS = [
  ['d00','Baseline diagnostic','Start here'],
  ['m01','Read your first agreement','Getting started'],
  ['m02','Assemble the deal','Getting started'],
  ['m03','Specify the work','Getting started'],
  ['m04','Follow the money','Running the service'],
  ['m05','Keep the service running','Running the service'],
  ['m06','Share information and rights','Allocating risk'],
  ['m07','Read the claim','Allocating risk'],
  ['m08','End or transfer the deal','Allocating risk'],
  ['m09','Buy, move and store goods','Other agreements'],
  ['m10','Trade through another business','Other agreements'],
  ['m11','Secure premises and people','Other agreements'],
  ['m12','Handle money for others','Other agreements'],
  ['m13','Buy technology and data services','Changes and controls'],
  ['m14','Change the signed position','Changes and controls'],
  ['m15','Predict the landing','Making the call'],
  ['m16','Make and run the decision','Making the call'],
  ['x17','Final exam','Assessment']
];
const MLABEL = id => id.startsWith('m') ? String(Number(id.slice(1))) : id === 'd00' ? '◇' : '★';
const ASSESSMENT_SIZES = {d00:16, m01:9, m02:9, m03:9, m04:9, m05:9, m06:9, m07:9, m08:9,
  m09:9, m10:9, m11:10, m12:10, m13:9, m14:9, m15:9, m16:9, x17:24};
const LABS = [
  ['extract','Lab 1 · Locate the promise','Find the controlling provision in a public agreement and check your reading against the text.'],
  ['errors','Lab 2 · Challenge a handover','Check six claims about a fictional MSA against its order, variation and acceptance record.'],
  ['issues','Lab 3 · Work the markup','Write the next edit, the counterparty comment and the authority you need before conceding.'],
  ['landing','Lab 4 · Predict a negotiation','Filter comparable orders and price the concession before revealing the closing record.'],
  ['exposure','Lab 5 · Price the retained risk','Trace a loss through exclusions, the remaining cap and collectible recovery.'],
  ['desk','Lab 6 · Make the call','Give a verdict on three client mandates. Check the worst cash call as well as the expected cost.'],
  ['cold','Lab 7 · Review a fresh agreement','Read a complete public form. Draft a clause-cited memo and assign the work after signature.'],
  ['draft','Lab 8 · Draft the work order','Turn a brief into operative scope, an acceptance test, a price and two named handover actions.'],
  ['supplier','Lab 9 · Advise the supplier','Read an unsigned order, work out the margin and retained loss, then write and download your own decision memo.']
];
