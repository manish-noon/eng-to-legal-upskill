const MODS = [
  [
    "d00",
    "Where should you start?",
    "Take the brief"
  ],
  [
    "m01",
    "Frame a client mandate",
    "Take the brief"
  ],
  [
    "m02",
    "Trace the authority behind a decision",
    "Take the brief"
  ],
  [
    "m03",
    "Read an instrument across versions",
    "Verify the record"
  ],
  [
    "m04",
    "Run a policy watch",
    "Verify the record"
  ],
  [
    "m05",
    "What would happen without the proposal?",
    "Weigh the options"
  ],
  [
    "m06",
    "When does a comparison travel?",
    "Weigh the options"
  ],
  [
    "m07",
    "Who can decide, and who needs to be heard?",
    "Hear and respond"
  ],
  [
    "m08",
    "Write a response the decision maker can use",
    "Hear and respond"
  ],
  [
    "m09",
    "Carry a decision into practice",
    "Deliver the work"
  ],
  [
    "m10",
    "Commission work a policy team can use",
    "Deliver the work"
  ],
  [
    "m11",
    "Write and defend the decision memo",
    "Advise the client"
  ],
  [
    "m12",
    "Advise a public library board",
    "Advise the client"
  ],
  [
    "x13",
    "The policy adviser’s final exam",
    "Advise the client"
  ]
];
const ASSESSMENT_SIZES = {
  "d00": 12,
  "m01": 9,
  "m02": 9,
  "m03": 9,
  "m04": 9,
  "m05": 9,
  "m06": 9,
  "m07": 9,
  "m08": 9,
  "m09": 9,
  "m10": 9,
  "m11": 9,
  "m12": 10,
  "x13": 12
};
const LABS = [
  [
    "instrument",
    "Lab 1 · Read the regulator’s file",
    "Trace a proposal to the issued text and advise on a building’s design certificate."
  ],
  [
    "watch",
    "Lab 2 · Write the weekly brief",
    "Reconcile a funding call, a public statement and an incomplete source check."
  ],
  [
    "entry",
    "Lab 3 · Advise a business on market entry",
    "Classify a refurbishment business and identify the approvals missing from its launch file."
  ],
  [
    "submission",
    "Lab 4 · Draft a consultation response",
    "Write replacement wording and support it with a limited pilot record."
  ],
  [
    "procurement",
    "Lab 5 · Accept commissioned work",
    "Review an evaluation delivery against its agreed evidence requirements."
  ],
  [
    "memo",
    "Lab 6 · Defend a recommendation",
    "Make a conditional board recommendation. Revise it when a late quote arrives."
  ],
  ["bulletin","Lab 7 · Correct a regulatory alert","Work a February consultation and a May Gazette amendment on separate dates."],
  ["consultation","Lab 8 · Respond to a telecom consultation","Read the regulator and an industry submission. Draft your response before opening the final text."],
  ["court","Lab 9 · Reconstruct a court order","Separate a judicial holding, operative directions and a client's site decisions."],
  ["buyer","Lab 10 · Decide whether to bid","Reconcile an evaluation tender and its corrigendum before committing staff and cash."],
  ["independent","Lab 11 · Research a fresh state-law file","Locate the governing sources yourself and advise a public reading room about an admission charge."]
];
const MLABEL = id => id.startsWith('m') ? String(Number(id.slice(1))) : id === 'd00' ? '◇' : '★';
