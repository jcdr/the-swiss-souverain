export type VoteOption = "yes" | "no";

export type PopularVote = {
  id: string;
  year: number;
  dateLabel: string;
  title: string;
  kind: "initiative" | "optional-referendum" | "mandatory-referendum" | "plebiscite";
  /** What majority rule applied / applies pedagogically */
  majorityRule: string;
  toolExplain: string;
  question: string;
  background: string;
  yesArg: string;
  noArg: string;
  historicalResult: {
    popularYes: number;
    cantonsYes?: number;
    cantonsTotal?: number;
    turnout: number;
    passed: boolean;
    note: string;
  };
  whyItMatters: string;
  citizenLesson: string;
  notAnElectionNote: string;
};

export const POPULAR_VOTES: PopularVote[] = [
  {
    id: "eea-1992",
    year: 1992,
    dateLabel: "6 December 1992",
    title: "European Economic Area (EEA)",
    kind: "mandatory-referendum",
    majorityRule:
      "Treated as a sovereignty-sensitive accession-type decision requiring popular and cantonal majorities (double majority logic for that class of objects).",
    toolExplain:
      "This was a vote on a subject — joining the EEA — not an election of Federal Councillors. The Federal Council and a parliamentary majority favoured accession; eligible voters (and the cantons) decided the object under mandatory-referendum rules for that kind of commitment.",
    question:
      "Should Switzerland join the European Economic Area (EEA agreement linking to the EC single market)?",
    background:
      "After negotiations, the Federal Council supported EEA membership as a path short of full EC membership. Opponents warned of sovereignty loss and automatic rule-taking. Language regions split. High turnout reflected the stakes.",
    yesArg:
      "Market access, modernisation, influence short of full membership.",
    noArg:
      "Preserve autonomy, avoid automatic adoption of rules, limit migration and regulatory transfer.",
    historicalResult: {
      popularYes: 49.7,
      cantonsYes: 7,
      cantonsTotal: 23,
      turnout: 78.7,
      passed: false,
      note: "Narrow popular No and clear cantonal No. Institutions later built the bilateral path — still under possible future referendums.",
    },
    whyItMatters:
      "Shows that government-plus-parliament majorities can lose on grand strategy when the Constitution gives the people (and cantons) the last word on the object.",
    citizenLesson:
      "Foreign-policy structure is not reserved to diplomats alone when mandatory referendum rules apply.",
    notAnElectionNote:
      "No Federal Councillor was elected or removed by this ballot; the seven stayed in office.",
  },
  {
    id: "women-1971",
    year: 1971,
    dateLabel: "7 February 1971",
    title: "Federal women’s suffrage",
    kind: "mandatory-referendum",
    majorityRule:
      "Constitutional amendment: popular majority + cantonal majority (historical cantonal tally as published for 1971).",
    toolExplain:
      "Extending the federal electorate required changing the Federal Constitution. Only men then held the federal vote — so men voted on whether women would share sovereignty. This is a subject vote about rights, not an election of a president.",
    question:
      "Should the Federal Constitution grant women the right to vote and to be elected at federal level?",
    background:
      "Switzerland was late among European democracies. Several cantons had already introduced women’s suffrage; others had not. The 1971 federal Yes did not automatically finish every cantonal story (Appenzell Innerrhoden’s full cantonal inclusion came later, with a 1990 Federal Supreme Court decision on the cantonal constitution).",
    yesArg: "Equal political rights; half the population cannot remain outside the demos.",
    noArg: "Traditional role arguments and claims that ‘the time is not ripe’ — used for decades to delay reform.",
    historicalResult: {
      popularYes: 65.7,
      cantonsYes: 15,
      cantonsTotal: 19,
      turnout: 57.7,
      passed: true,
      note: "Clear federal Yes. Cantonal numbers above follow the historical reporting used in teaching materials for 1971 (pre-today’s 26-canton map).",
    },
    whyItMatters:
      "Direct democracy can delay rights — and can entrench them when the constitutional key turns. Who counts as ‘the people’ is itself a constitutional decision.",
    citizenLesson:
      "Eligibility to vote and eligibility to be elected expanded together at federal level in 1971 for women.",
    notAnElectionNote:
      "This ballot changed who may vote and be elected later; it did not itself appoint the Federal Council.",
  },
  {
    id: "un-2002",
    year: 2002,
    dateLabel: "3 March 2002",
    title: "UN membership",
    kind: "mandatory-referendum",
    majorityRule: "Popular majority + cantonal majority (double majority).",
    toolExplain:
      "Full UN membership was put to a mandatory referendum. A previous attempt had failed in 1986. Same instrument, later Yes — proof that subject votes can reverse when society and arguments change.",
    question: "Should Switzerland become a full member of the United Nations?",
    background:
      "Switzerland already hosted UN bodies in Geneva and took part in specialised agencies. Full membership raised neutrality and sovereignty debates.",
    yesArg: "Shape rules from inside; responsibility; strengthen Geneva.",
    noArg: "Guard traditional neutrality distance; avoid UN politics and costs.",
    historicalResult: {
      popularYes: 54.6,
      cantonsYes: 12,
      cantonsTotal: 23,
      turnout: 58.4,
      passed: true,
      note: "Double majority Yes after a historic No in 1986.",
    },
    whyItMatters: "The instrument that blocked entry later legitimised it.",
    citizenLesson: "A No is not always forever on strategic subjects.",
    notAnElectionNote: "Personnel of the Federal Council were not chosen on this ballot.",
  },
  {
    id: "minaret-2009",
    year: 2009,
    dateLabel: "29 November 2009",
    title: "Ban on new minarets",
    kind: "initiative",
    majorityRule:
      "Federal popular initiative on the Constitution: double majority (people + cantons).",
    toolExplain:
      "100,000 signatures can force a constitutional vote on a drafted amendment. Parliament and the Federal Council usually recommend No; voters may still accept. This is agenda-setting by citizens on the Constitution — not an election.",
    question: "Should the Federal Constitution ban the construction of new minarets?",
    background:
      "Few minarets existed; the text was highly symbolic and polarising. Most institutional actors opposed it; voters accepted it.",
    yesArg: "Democratic control over a contested religious-political symbol in the public landscape.",
    noArg: "Religious freedom, non-discrimination, proportionality, international image.",
    historicalResult: {
      popularYes: 57.5,
      cantonsYes: 19,
      cantonsTotal: 23,
      turnout: 53.4,
      passed: true,
      note: "Accepted against government and parliamentary advice — classic initiative outcome with lasting legal and diplomatic debate.",
    },
    whyItMatters:
      "Popular sovereignty includes power to adopt contested constitutional rules; responsibility travels with that power; courts and politics then handle fallout within their roles.",
    citizenLesson: "Winning an initiative is not the same as electing a cabinet.",
    notAnElectionNote: "No change of Federal Councillors was effected by this Yes.",
  },
  {
    id: "mass-immigration-2014",
    year: 2014,
    dateLabel: "9 February 2014",
    title: "Against mass immigration",
    kind: "initiative",
    majorityRule: "Constitutional initiative: double majority.",
    toolExplain:
      "The initiative wrote a constitutional goal of autonomous immigration control. Implementation then collided with existing free-movement treaties — showing that a Yes starts a second political-legal phase.",
    question:
      "Should the Constitution require Switzerland to manage immigration autonomously (caps / national preference mechanisms as in the initiative text)?",
    background:
      "Narrow Yes. Years of tense implementation followed. Parliament and Federal Council sought EU-compatible readings; critics said the people’s will was diluted.",
    yesArg: "Restore control over volumes; protect wages and infrastructure.",
    noArg: "Risk bilaterals with the EU; economic harm; unworkable quotas.",
    historicalResult: {
      popularYes: 50.3,
      cantonsYes: 14,
      cantonsTotal: 23,
      turnout: 56.6,
      passed: true,
      note: "Ultra-narrow Yes. Implementation ≠ election night.",
    },
    whyItMatters:
      "Direct democracy sets direction; treaties and statutes shape how direction is operationalised — under further political control.",
    citizenLesson: "Do not stop analysis at ballot night when the object is a constitutional goal needing statutes.",
    notAnElectionNote: "The seven were not popularly re-picked by this initiative.",
  },
  {
    id: "jura-1974",
    year: 1974,
    dateLabel: "23 June 1974 (key Jura votes)",
    title: "Creating Canton Jura",
    kind: "plebiscite",
    majorityRule:
      "Layered regional/cantonal popular votes on a territorial subject (not a federal National Council election). Later federal constitutional steps completed the new canton’s seat.",
    toolExplain:
      "Not an election of persons. A cascade of popular votes asked whether districts should leave Bern to form a new canton. Self-determination procedure + later federal confirmation — subject ballots about borders.",
    question:
      "Should the Jura leave the Canton of Bern to form its own canton? (Simplified staging of a multi-vote process.)",
    background:
      "Language, religion and history divided the Jura. Successive Yes/No maps produced consent borders; not every district joined. Moutier’s story continued for decades.",
    yesArg: "Recognise Jura identity; end minority status inside Bern.",
    noArg: "Keep Bernese unity; protect districts preferring Bern.",
    historicalResult: {
      popularYes: 51.9,
      turnout: 88.7,
      passed: true,
      note: "Stylised teaching figure for the 1974 opening plebiscite; further votes and federal constitutional completion followed (Canton Jura 1979).",
    },
    whyItMatters:
      "Federalism can redesign territory through subject votes — rare globally — if you do not mislabel them as ‘elections’.",
    citizenLesson: "Ask always: is this ballot about persons or about a question?",
    notAnElectionNote:
      "No MP, judge, or Federal Councillor was chosen by the Jura territorial questions themselves.",
  },
  {
    id: "ahv-2022",
    year: 2022,
    dateLabel: "25 September 2022",
    title: "AHV 21 — pension reform act",
    kind: "optional-referendum",
    majorityRule:
      "Optional referendum on a federal act: simple popular majority only (no cantonal majority).",
    toolExplain:
      "Parliament passed the AHV 21 package. Opponents collected enough signatures in 100 days. Voters then accepted the act narrowly. Use the ‘Democratic loop’ mode to live this object from every office.",
    question:
      "Should the AHV 21 reform act be accepted (including the gradual rise of the women’s reference age to 65 and the financing measures as put to the vote)?",
    background:
      "Demographic pressure on the first pillar forced repeated reform attempts. Unions and left parties attacked equalising women’s reference age; supporters stressed solvency.",
    yesArg: "Stabilise AHV; equalise reference ages; financing package.",
    noArg: "Unfair burden on women; other financing preferred.",
    historicalResult: {
      popularYes: 50.6,
      turnout: 52.2,
      passed: true,
      note: "Knife-edge popular Yes. No Ständemehr on this ordinary-act referendum.",
    },
    whyItMatters:
      "Everyday social-policy statutes — not only identity or Europe — go to the people when opponents mobilise.",
    citizenLesson:
      "Compare majority rules with constitutional initiatives: here, people only.",
    notAnElectionNote:
      "The Federal Council was not elected on 25 September 2022; the act was.",
  },
  {
    id: "hunting-2020",
    year: 2020,
    dateLabel: "27 September 2020",
    title: "Hunting Act revision",
    kind: "optional-referendum",
    majorityRule: "Optional referendum on a federal act: simple popular majority.",
    toolExplain:
      "Parliament’s compromise on wolf regulation and species protection was challenged and rejected. Technical environmental statutes can become moral-political nationwide contests.",
    question:
      "Should the revised Hunting and Protection of Wild Mammals and Birds Act be accepted?",
    background:
      "Wolf recovery vs alpine livestock protection. Conservation groups and rural interests clashed; the middle path failed at the ballot.",
    yesArg: "Workable cantonal tools to manage wolves; update rules.",
    noArg: "Revision weakens species protection too far.",
    historicalResult: {
      popularYes: 48.1,
      turnout: 59.3,
      passed: false,
      note: "Popular No. Parliament had to rethink — government did not fall.",
    },
    whyItMatters: "Optional referendum as routine quality control on statutes.",
    citizenLesson: "Signature thresholds are low enough for organised civil society to nationalise a dossier.",
    notAnElectionNote: "Personnel unchanged by the No; the act fell.",
  },
];

export function getVote(id: string): PopularVote | undefined {
  return POPULAR_VOTES.find((v) => v.id === id);
}

export const TOOLS = [
  {
    id: "initiative",
    title: "Federal popular initiative (Constitution)",
    signature: "100,000 eligible citizens within 18 months",
    effect:
      "Forces a federal vote on a constitutional amendment text (if formal requirements are met). Parliament may recommend Yes/No and may add a counter-proposal. Final decision: people + cantons (double majority).",
    citizenPower: "Agenda-setting on the Constitution even against elite preference.",
    limit:
      "Implementation may need statutes; international obligations remain politically and legally real; formal validity rules apply.",
    exampleIds: ["minaret-2009", "mass-immigration-2014"],
    notElection: "Does not elect persons.",
  },
  {
    id: "optional-referendum",
    title: "Optional referendum (federal acts)",
    signature: "50,000 eligible citizens or 8 cantons within 100 days of publication",
    effect:
      "If validly demanded, a federal act already passed by Parliament is put to a popular Yes/No. Majority: people only (no cantonal majority for ordinary acts).",
    citizenPower: "Brake on legislation between elections.",
    limit: "Speed and organisation; not every legal instrument uses the same path.",
    exampleIds: ["ahv-2022", "hunting-2020"],
    notElection: "Does not elect persons.",
  },
  {
    id: "mandatory-referendum",
    title: "Mandatory referendum",
    signature: "Automatic when the Constitution requires a vote",
    effect:
      "Listed objects (notably constitutional amendments and certain accessions) go to the people without a signature campaign. Constitutional change needs double majority.",
    citizenPower: "Guaranteed final say on the basic rules and listed sovereignty transfers.",
    limit: "You vote Yes/No on a prepared object; drafting still happens upstream.",
    exampleIds: ["women-1971", "eea-1992", "un-2002"],
    notElection: "Does not elect persons.",
  },
  {
    id: "elections",
    title: "Elections of persons (federal)",
    signature: "Regular electoral cycle (National Council every 4 years; Council of States per cantonal law)",
    effect:
      "National Council: PR within cantons. Council of States: 46 seats, mostly majoritarian under cantonal law. United Federal Assembly then elects Federal Council, Chancellor, federal judges, and yearly president among the seven.",
    citizenPower: "Staff the chambers that make law and that elect the collegial executive and federal judges.",
    limit:
      "Elections do not replace subject votes. Winning seats is not the same as passing a statute past an optional referendum.",
    exampleIds: [] as string[],
    notElection: "This tool is about persons — contrast with all subject ballots.",
  },
  {
    id: "plebiscite",
    title: "Other subject votes (e.g. territorial self-determination)",
    signature: "Procedure-specific popular Yes/No on a question",
    effect:
      "Example: Jura cascade — votes on whether to form a new canton, not on a candidate list. Later federal constitutional steps completed the new canton’s place.",
    citizenPower: "Map consent on hard territorial questions.",
    limit: "Multi-step; simplified in this app; never label them as ‘elections’ of MPs.",
    exampleIds: ["jura-1974"],
    notElection: "Subject ballots, not personnel contests.",
  },
] as const;
