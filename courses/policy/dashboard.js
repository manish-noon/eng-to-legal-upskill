const STATIONS = [
  {
    "name": "Take the brief",
    "ids": [
      "d00",
      "m01",
      "m02"
    ],
    "range": "Diagnostic · 01–02"
  },
  {
    "name": "Verify the record",
    "ids": [
      "m03",
      "m04"
    ],
    "range": "03–04"
  },
  {
    "name": "Weigh the options",
    "ids": [
      "m05",
      "m06"
    ],
    "range": "05–06"
  },
  {
    "name": "Hear and respond",
    "ids": [
      "m07",
      "m08"
    ],
    "range": "07–08"
  },
  {
    "name": "Deliver the work",
    "ids": [
      "m09",
      "m10"
    ],
    "range": "09–10"
  },
  {
    "name": "Advise the client",
    "ids": [
      "m11",
      "m12",
      "x13"
    ],
    "range": "11–Final"
  }
];
const EDITION = {
  name: 'Public policy', topic: 'Law and regulatory practice in India',
  title: ['Advising on ', 'public policy'],
  description: 'A notice lands on your desk. Find out who it binds, hear from the people affected and tell the client what to do next.',
  image: 'assets/gazette.webp', alt: 'Detail of the Gazette of India notification amending digital connectivity ratings',
  exhibits: 15, exhibitLabel: 'core readings', labLabel: 'Policy workshops', podcast: true,
  workshopGroup: 'Policy workshops', includeWorkshopsInProgress: true,
  isLabComplete: (id, result) => fieldAssignments.includes(id) ? result === 'Portfolio self-reviewed' : result === 'Compared with model',
  limits: '<h2>Study route</h2><p>New to law? Start by <a href="docs/read-a-file.html">reading a Gazette page with a policy lawyer</a>, then take the diagnostic. After modules 3 and 4, try the regulatory file and weekly brief. After modules 6 and 8, tackle market entry and the consultation. Follow module 10 with procurement. Use the four public case files to draft a dated alert, consultation submission, court action tracker and bid decision. Finish with the <a href="#/lab/independent">independent state-law file</a>, library capstone and exam.</p><p>Allow roughly 15–20 hours including the five field assignments. The diagnostic identifies missed topics. Lessons and the final exam use an 80% first-attempt pass mark. In workshops, save your draft and compare it with a model. The client files are fictional. The source library identifies the original public texts and jurisdiction for historical readings.</p>'
};
