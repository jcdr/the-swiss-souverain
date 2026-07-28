export type RoleId =
  | "citizen"
  | "parliament"
  | "judge"
  | "federal-council"
  | "president";

export type Role = {
  id: RoleId;
  level: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  howChosen: {
    chooser: string;
    system: string;
    contrast: string;
  };
  powers: string[];
  limits: string[];
  dailyLife: string[];
  unlockHint: string;
  scenarios: Scenario[];
  color: "primary" | "accent";
};

export type Scenario = {
  id: string;
  title: string;
  context: string;
  prompt: string;
  choices: {
    id: string;
    label: string;
    outcome: string;
    insight: string;
    correct?: boolean;
  }[];
};

export const ROLES: Role[] = [
  {
    id: "citizen",
    level: 1,
    title: "Eligible citizen (voter)",
    shortTitle: "Citizen",
    subtitle: "Sovereign on subjects — and eligible for most offices",
    summary:
      "At federal level, political rights belong to Swiss citizens who meet the constitutional and statutory conditions (age 18+, not disqualified). You vote in elections of persons and — several times a year on average — on subjects (initiatives and referendums). Those are different legal acts: one chooses office-holders; the other decides Yes/No on a constitutional text or a statute. Do not merge them in your mind.",
    howChosen: {
      chooser:
        "Nobody ‘elects the citizen’. Eligibility is defined by the Constitution and law (Swiss citizenship + federal political-rights rules). Cantons/communes may grant additional rights to foreigners locally — that does not create federal suffrage by itself.",
      system: "Not an elected office.",
      contrast:
        "Unlike subjects in absolute monarchies, Swiss eligible citizens are the ordinary source of legitimacy for both personnel and many laws. Unlike pure representative systems, they keep a permanent brake and agenda power between elections.",
    },
    powers: [
      "Vote for National Councillors (and, under cantonal law, usually for Councillors of States)",
      "Vote on federal popular initiatives and on mandatory/optional referendums when a ballot is held",
      "Sign federal initiative and optional-referendum petitions if eligible",
      "Stand for election to the National Council if eligible; stand for other offices according to the rules of each office (Federal Council: elected by the Assembly, but eligibility is broad — see Federal Council page)",
      "At cantonal/communal level: further rights vary by canton and commune",
    ],
    limits: [
      "One person cannot outvote the majority rules of the Constitution (popular majority; where required, cantonal majority)",
      "Federal political rights require Swiss citizenship under federal rules",
      "You do not popularly elect Federal Councillors or federal judges on a federal executive/judicial ballot — the United Federal Assembly does",
      "You cannot become President of the Confederation without first being one of the seven Federal Councillors",
      "Signing a petition is not yet a final decision; only the later ballot (if any) decides the object",
    ],
    dailyLife: [
      "Read the official federal voting booklet before subject ballots",
      "Vote by post or at the polling station according to cantonal organisation of the federal ballot",
      "Live under laws you may have rejected — majority rules bind losers too",
      "Between ballots: parties, associations and media organise the next campaign",
    ],
    unlockHint: "Complete two subject votes and study ‘Who elects whom’, or finish the AHV loop steps for citizens.",
    scenarios: [
      {
        id: "citizen-election-vs-vote",
        title: "Election day is not every ballot",
        context:
          "In the same year you may elect the National Council (persons) and, on other Sundays, vote Yes/No on federal acts or constitutional texts (subjects).",
        prompt: "Which pair is correctly matched?",
        choices: [
          {
            id: "a",
            label: "Optional referendum = electing Federal Councillors",
            outcome: "Incorrect. An optional referendum decides the fate of a federal act, not who sits in the Federal Council.",
            insight: "Keep two boxes: ‘persons’ vs ‘subjects’.",
          },
          {
            id: "b",
            label:
              "National Council election = persons; optional referendum on a statute = subject Yes/No",
            outcome: "Correct.",
            insight:
              "If a text mixes ‘we elected the law’, stop and rephrase: you accepted or rejected a law; you elected people earlier or separately.",
            correct: true,
          },
          {
            id: "c",
            label: "Every federal ballot uses double majority of people and cantons",
            outcome:
              "Incorrect. Double majority applies to constitutional change (and certain other objects). A standard optional referendum on a federal act uses the popular majority only.",
            insight: "Majority rules are object-specific — memorise them separately.",
          },
        ],
      },
      {
        id: "citizen-eligibility",
        title: "Who may become what?",
        context:
          "Eligibility and mode of election are different questions. You can be eligible for an office yet not chosen by popular vote for that office.",
        prompt: "Which statement is accurate?",
        choices: [
          {
            id: "a",
            label:
              "Federal Councillors are chosen by nationwide popular executive election every four years",
            outcome: "False. They are elected by the United Federal Assembly.",
            insight: "Broad eligibility ≠ popular executive ballot.",
          },
          {
            id: "b",
            label:
              "A Swiss citizen eligible for the National Council may be elected Federal Councillor by the United Federal Assembly; the yearly president is then chosen only among the seven",
            outcome: "Correct (Art. 175–176 logic as taught).",
            insight:
              "Open door into the college via Parliament; closed door into a freestanding presidency.",
            correct: true,
          },
          {
            id: "c",
            label: "Federal Supreme Court judges are elected by the people in federal judicial elections",
            outcome: "False at federal level: the United Federal Assembly elects federal judges.",
            insight: "Do not import US state judicial elections into the Federal Supreme Court.",
          },
        ],
      },
      {
        id: "citizen-majority",
        title: "Double majority (Ständemehr)",
        context:
          "For federal constitutional amendments, both a majority of the people and a majority of the cantons are required. The six former half-cantons each count as half a cantonal vote → 23 cantonal votes among 26 cantons.",
        prompt:
          "A constitutional text wins 51% of the national popular vote but fails the cantonal majority. Result?",
        choices: [
          {
            id: "a",
            label: "It passes — the popular majority is enough",
            outcome: "No. Without the cantonal majority the constitutional amendment fails.",
            insight: "Federalism is hard-wired into constitutional change.",
          },
          {
            id: "b",
            label: "It fails — both majorities are required",
            outcome: "Correct.",
            insight: "Smaller cantons are co-sovereign on the Constitution’s text.",
            correct: true,
          },
          {
            id: "c",
            label: "The Federal Supreme Court breaks the tie",
            outcome: "No. Courts do not supply a missing cantonal majority for a constitutional ballot.",
            insight: "Different institutions, different jobs.",
          },
        ],
      },
    ],
    color: "primary",
  },
  {
    id: "parliament",
    level: 2,
    title: "Member of the Federal Assembly",
    shortTitle: "Parliament",
    subtitle: "Two chambers, two election logics — then joint powers",
    summary:
      "The Federal Assembly has two chambers of equal standing in legislation: the National Council (200, population-based PR by canton) and the Council of States (46, two per canton / one per former half-canton; election rules are cantonal). Together as the United Federal Assembly they elect the Federal Council, the Federal Chancellor, and federal judges. Separately, almost every major statute can still face an optional referendum.",
    howChosen: {
      chooser:
        "National Council: eligible voters in each canton. Council of States: under cantonal law (almost always the canton’s voters).",
      system:
        "National Council: proportional representation within each canton after seats are allocated to cantons. Council of States: mostly majoritarian systems set by cantons; a minority of cantons use PR. Not a single nationwide list for either chamber.",
      contrast:
        "Unlike a unitary parliament with one electoral formula, Swiss bicameralism mixes population PR and cantonal equality. Unlike Congress-alone systems, Swiss chambers legislate under the people’s optional/mandatory referendum shadow.",
    },
    powers: [
      "Adopt federal acts and the budget (both chambers)",
      "Participate in treaty approval under constitutional rules",
      "As United Federal Assembly: elect the seven Federal Councillors, the Federal Chancellor, federal judges, and each year the President and Vice-President of the Federal Council from among the seven",
      "Supervise the federal administration",
      "Deal with popular initiatives (recommend Yes/No; may draft counter-proposals)",
    ],
    limits: [
      "Optional referendum: 50,000 citizens or 8 cantons within 100 days can force a popular vote on most acts",
      "Mandatory referendum for constitutional amendments and listed objects — Parliament cannot finalise those alone",
      "No classic right to install a prime minister who dissolves the houses at will",
      "Many policies remain cantonal (e.g. large parts of education, policing, tax details)",
      "Cannot simply ignore a constitutional initiative accepted by people and cantons",
    ],
    dailyLife: [
      "Committee work and chamber debates in Bern",
      "Negotiation between language regions and parties",
      "Explaining votes at home in the canton",
      "Campaigning when a law you passed is attacked by referendum",
    ],
    unlockHint: "Study who elects whom, finish a parliamentary scenario, and complete one history case.",
    scenarios: [
      {
        id: "parliament-referendum",
        title: "After the final vote",
        context:
          "Both chambers have adopted a federal act subject to optional referendum. Publication starts the 100-day period.",
        prompt: "What is your situation as an MP who supported the act?",
        choices: [
          {
            id: "a",
            label: "The act is untouchable until the next National Council election",
            outcome: "Wrong. The optional referendum can still force a nationwide Yes/No on that act.",
            insight: "Legislate as if you must later convince the country.",
          },
          {
            id: "b",
            label:
              "If 50,000 citizens or eight cantons demand a referendum in time, the people will decide the act’s fate by popular majority",
            outcome: "Correct.",
            insight: "This is the everyday Swiss brake — not a rare emergency only.",
            correct: true,
          },
          {
            id: "c",
            label: "The Federal Council can cancel the referendum demand",
            outcome: "No. A valid referendum demand is not a favour the government may refuse.",
            insight: "Even the executive is under the procedure.",
          },
        ],
      },
      {
        id: "parliament-elects-government",
        title: "Who elects the Federal Council?",
        context:
          "After the National Council is renewed, the United Federal Assembly elects the seven Federal Councillors.",
        prompt: "Who casts the decisive votes for those seven seats?",
        choices: [
          {
            id: "a",
            label: "The people, on a second nationwide ballot for the executive",
            outcome: "False. There is no popular federal executive ballot for the seven.",
            insight: "Do not import a presidential election.",
          },
          {
            id: "b",
            label:
              "National Councillors and Councillors of States sitting together as the United Federal Assembly",
            outcome: "Correct.",
            insight: "Your electoral mandate as MP is also a mandate to staff the collegial executive and the federal courts.",
            correct: true,
          },
          {
            id: "c",
            label: "Only the party that won the most National Council seats",
            outcome:
              "The Assembly votes as a body. Party arithmetic and concordance politics matter hugely, but the legal elector is the United Federal Assembly, not a single party headquarters.",
            insight: "Politics ≠ formal chooser.",
          },
        ],
      },
    ],
    color: "accent",
  },
  {
    id: "judge",
    level: 3,
    title: "Federal judge",
    shortTitle: "Judge",
    subtitle: "Elected by Parliament — applies law in concrete cases",
    summary:
      "Federal judges (notably at the Federal Supreme Court) are elected by the United Federal Assembly. They decide concrete disputes and protect individual rights within their jurisdiction. They are not a third chamber that re-runs federal popular votes on policy night, and they are not chosen by a US-style presidential nomination.",
    howChosen: {
      chooser: "United Federal Assembly (National Council + Council of States together).",
      system:
        "Parliamentary election under federal statutory rules (terms, re-election practice, political negotiation over tickets). Not a popular judicial election at federal level.",
      contrast:
        "Different from US federal judges (president nominates, Senate confirms, life tenure). Different from systems where only a judicial council co-opts without a parliamentary election step. Cantonal judges follow cantonal law — do not generalise.",
    },
    powers: [
      "Decide concrete civil, criminal, and public-law cases within jurisdiction",
      "Review many cantonal and federal acts of application in individual disputes",
      "Ensure uniform interpretation of federal law",
      "Protect constitutional rights of persons in cases properly brought",
    ],
    limits: [
      "Do not replace the people on a federal constitutional or statutory ballot result as if it were an ordinary appealable admin decision",
      "Bound by the Federal Constitution and by statutes",
      "No freestyle power to rewrite initiative texts",
      "Cannot elect or dismiss the Federal Council",
      "Cantonal organisation of lower courts is not yours to redesign by slogan",
    ],
    dailyLife: [
      "Written proceedings and deliberations",
      "Judgments that bind lower authorities in like cases",
      "Working across official languages of federal law",
      "Public restraint compared with politicians in campaigns",
    ],
    unlockHint: "Complete the judicial scenario and the institutions page.",
    scenarios: [
      {
        id: "judge-initiative",
        title: "The morning after a constitutional Yes",
        context:
          "People and cantons have accepted a constitutional initiative. Parliament and the Federal Council must implement it. Litigation will come later in concrete cases.",
        prompt: "Your role as a federal judge that morning?",
        choices: [
          {
            id: "a",
            label: "Annul the popular vote because the policy seems rights-unfriendly in the abstract",
            outcome:
              "You do not cancel a federal constitutional ballot as a policy rehearing the next day.",
            insight: "Sovereignty and rights tensions are real — but the tools differ.",
          },
          {
            id: "b",
            label:
              "Apply the Constitution and implementing law in concrete cases; you do not substitute a new nationwide Yes/No",
            outcome: "Correct as an institutional baseline for this app’s teaching goal.",
            insight:
              "Individual justice ≠ second referendum.",
            correct: true,
          },
          {
            id: "c",
            label: "Rewrite the initiative text to make it ‘workable’",
            outcome: "Drafting implementing legislation is for Parliament and the Federal Council.",
            insight: "Separation of powers still exists inside direct democracy.",
          },
        ],
      },
    ],
    color: "accent",
  },
  {
    id: "federal-council",
    level: 4,
    title: "Federal Councillor",
    shortTitle: "Federal Council",
    subtitle: "One of seven — elected by the Assembly, bound by ballots",
    summary:
      "The Federal Council is a seven-member collegial executive elected by the United Federal Assembly. Each member heads a department; government decisions are taken as a college. Party concordance is political practice; the legal form remains Assembly election of seven persons. The people do not elect this executive on a nationwide ticket — but they can reject the policies the Council defends.",
    howChosen: {
      chooser: "United Federal Assembly, after National Council renewals and when seats are vacant.",
      system:
        "Absolute majority of valid votes in the Assembly; multiple rounds if needed. Eligibility: Swiss citizens eligible for the National Council (Art. 175). No popular executive runoff.",
      contrast:
        "Not a US presidential cabinet appointed by one president. Not a Westminster cabinet that falls automatically with every major defeat. Not a French dual executive.",
    },
    powers: [
      "Direct the federal administration; prepare business for Parliament",
      "Adopt ordinances within statutory and constitutional limits",
      "Conduct foreign relations within the constitutional distribution of powers",
      "Recommend Yes/No on federal popular votes; explain policy in the official booklet channel",
      "Implement accepted acts and constitutional mandates",
    ],
    limits: [
      "Collegiality: no single boss of the other six",
      "Cannot dissolve Parliament like a classical premier",
      "Optional and mandatory referendums constrain major policies",
      "Depends on Parliament for statutes and budgets",
      "Must respect popular and cantonal decisions on the objects put to the ballot",
      "Becoming yearly president requires a further Assembly election among the seven",
    ],
    dailyLife: [
      "Weekly full-council meetings",
      "Department leadership without breaking collegial solidarity in public as the default culture",
      "Negotiation with cantons",
      "Campaign phase when a dossier goes to a federal ballot",
    ],
    unlockHint: "Complete Council scenarios and the AHV democratic loop.",
    scenarios: [
      {
        id: "council-collegial",
        title: "Outvoted in the college",
        context:
          "On an ordinance, four colleagues outvote your preferred line. The decision will be issued as the Federal Council’s decision.",
        prompt: "What does collegiality require?",
        choices: [
          {
            id: "a",
            label: "Publicly attack the decision the same afternoon as ‘not mine’",
            outcome:
              "That breaks the Swiss executive’s operating system. Internal dissent is real; external voice is collegial after the vote.",
            insight: "Opposition energy often moves to Parliament, cantons, and referendum committees.",
          },
          {
            id: "b",
            label:
              "Carry the collegial decision externally; work inside for adjustments if facts change",
            outcome: "Correct as the institutional expectation.",
            insight: "You are not a minister who ‘loses office’ each time you lose a cabinet vote.",
            correct: true,
          },
          {
            id: "c",
            label: "Automatic resignation is required by the Constitution",
            outcome: "No automatic resignation rule of that kind.",
            insight: "Tenure is stable compared with some parliamentary cabinets.",
          },
        ],
      },
      {
        id: "council-lost-vote",
        title: "The people reject ‘your’ act",
        context:
          "The Council and a parliamentary majority defended a federal act. At the optional referendum, voters say No.",
        prompt: "Institutional consequence?",
        choices: [
          {
            id: "a",
            label: "Automatic fall of the Federal Council and new Assembly elections of the seven",
            outcome: "No automatic collapse mechanism of that type.",
            insight: "Policy can lose while the college remains.",
          },
          {
            id: "b",
            label:
              "The act does not enter into force; the Council stays; a new political solution may be designed later",
            outcome: "Correct.",
            insight: "Direct democracy without constant cabinet crisis.",
            correct: true,
          },
          {
            id: "c",
            label: "The yearly president enacts it anyway",
            outcome: "No.",
            insight: "Presidential myths fail here.",
          },
        ],
      },
    ],
    color: "primary",
  },
  {
    id: "president",
    level: 5,
    title: "President of the Federal Council",
    shortTitle: "President",
    subtitle: "One year, among the seven — not a popular presidency",
    summary:
      "Each year the United Federal Assembly elects one of the seven Federal Councillors as President of the Confederation (President of the Federal Council) and another as Vice-President. The office is a rotating chair and high representation role. It is not a separate nationwide election and not a US/French presidency.",
    howChosen: {
      chooser: "United Federal Assembly — only from among the sitting seven Federal Councillors.",
      system: "Annual election; convention of rotation is political practice reinforcing the legal limit of a one-year chair.",
      contrast:
        "Opposite of a popular multi-year presidential mandate. No personal veto comparable to a US president. Still only one collegial vote on government decisions.",
    },
    powers: [
      "Chair Federal Council meetings",
      "Represent Switzerland in high ceremonial and many diplomatic contexts for that year",
      "Help coordinate the college’s work",
      "Carry protocol precedence without becoming monocratic head of government",
    ],
    limits: [
      "Not open to persons outside the Federal Council",
      "No personal veto over other departments’ ordinary business",
      "Cannot hire and fire the other six at will",
      "Cannot dissolve Parliament",
      "One-year term by design",
      "Still bound by collegial decisions and by popular votes on subjects",
    ],
    dailyLife: [
      "New Year address and state visits",
      "Chairing sessions while still running a department",
      "Handing over to the next president on the annual cycle",
    ],
    unlockHint: "Finish the full AHV loop and remaining scenarios.",
    scenarios: [
      {
        id: "president-power",
        title: "Foreign cameras",
        context:
          "International media call you ‘President of Switzerland’ and ask what orders you will give ‘your government’ this year.",
        prompt: "Accurate self-description?",
        choices: [
          {
            id: "a",
            label: "I hold powers comparable to a French or US president for one year",
            outcome: "Misleading and institutionally false.",
            insight: "Correcting the title is part of the job.",
          },
          {
            id: "b",
            label:
              "I am chair and representative for one year among seven equals already elected by the Assembly; I was not chosen in a popular presidential race",
            outcome: "Correct.",
            insight: "Primus inter pares under a sovereign that votes on subjects.",
            correct: true,
          },
          {
            id: "c",
            label: "I can override Parliament during my year",
            outcome: "No.",
            insight: "Rotation exists precisely to block personalisation of power.",
          },
        ],
      },
    ],
    color: "primary",
  },
];

export function getRole(id: string): Role | undefined {
  return ROLES.find((r) => r.id === id);
}

export function getNextRole(id: RoleId): Role | undefined {
  const current = getRole(id);
  if (!current) return undefined;
  return ROLES.find((r) => r.level === current.level + 1);
}
