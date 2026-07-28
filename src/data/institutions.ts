/**
 * Pedantic reference for who elects / appoints whom at federal level.
 * Anchored in the Federal Constitution (BV/Cst./Cost.) as commonly taught.
 * Simplified only where the Constitution itself leaves detail to statute or cantonal law.
 */

export type Elector =
  | "eligible-citizens"
  | "united-federal-assembly"
  | "federal-council-internal"
  | "cantonal-rules"
  | "not-an-election";

export type OfficeElection = {
  id: string;
  office: string;
  whoChooses: string;
  elector: Elector;
  votingSystem: string;
  term: string;
  notToBeConfusedWith: string[];
  constitutionHint: string;
  otherSystemsContrast: string;
};

/** Federal map: every major office newcomers mix up */
export const FEDERAL_ELECTIONS: OfficeElection[] = [
  {
    id: "national-council",
    office: "National Council (Nationalrat / Conseil national)",
    whoChooses:
      "Eligible Swiss voters in each canton elect that canton’s National Councillors.",
    elector: "eligible-citizens",
    votingSystem:
      "Party-list proportional representation inside each canton. The 200 seats are first apportioned among the cantons mainly by population (every canton has at least one seat). Inside a multi-seat canton, seats are shared among lists roughly in proportion to votes. Single-seat cantons effectively use a plurality contest for that one seat.",
    term: "Four years (total renewal).",
    notToBeConfusedWith: [
      "Does not elect the Federal Council by itself — both chambers together do.",
      "Not a single nationwide proportional list: lists and seat math run canton by canton.",
      "Not the same body as the Council of States.",
    ],
    constitutionHint: "Arts. 149 et seq. Federal Constitution (composition and election principles).",
    otherSystemsContrast:
      "Closer to electing one chamber of a federal parliament (e.g. a lower house) than to electing a US House in isolation: Swiss voters also keep separate popular rights on laws. Unlike a pure Westminster election, winning the National Council does not automatically install a prime minister who can dissolve parliament.",
  },
  {
    id: "council-of-states",
    office: "Council of States (Ständerat / Conseil des États)",
    whoChooses:
      "Eligible voters under each canton’s own election law (almost always the people of the canton today).",
    elector: "cantonal-rules",
    votingSystem:
      "Fixed seats: two Councillors of State for each canton, one for each of the six former half-cantons → 46 members. The voting system is set by cantonal law: most cantons use majoritarian rules (often two rounds); a few use proportional representation. There is no single federal PR system for this chamber.",
    term: "Usually four years, aligned with National Council elections in practice, but formal rules are cantonal.",
    notToBeConfusedWith: [
      "Not proportional ‘by population’: small cantons have the same two seats as large ones (except half-cantons with one).",
      "Not elected by the National Council.",
      "Not the Federal Council.",
    ],
    constitutionHint: "Art. 150 Federal Constitution (composition); election mode left to the cantons.",
    otherSystemsContrast:
      "Functionally a federal chamber like a senate: equal cantonal weight, not population weight. Unlike the US Senate’s single federal election code, Swiss ‘senate’ election rules still vary by canton.",
  },
  {
    id: "federal-council",
    office: "Federal Council — seven Federal Councillors",
    whoChooses:
      "The United Federal Assembly (National Council + Council of States sitting together) elects each Federal Councillor.",
    elector: "united-federal-assembly",
    votingSystem:
      "Secret ballot in the United Federal Assembly. Absolute majority of valid votes is required; several rounds are held if needed until someone obtains that majority. After each full renewal of the National Council, the Assembly renews the Federal Council; vacancies are filled the same way. By long political practice (not a rigid constitutional seat formula), major parties share seats (‘concordance’ / evolving ‘magic formula’), but the legal act remains an Assembly election of seven individuals.",
    term: "Four years in principle, tied to the legislature’s renewal cycle; individuals may be re-elected for long periods.",
    notToBeConfusedWith: [
      "Not elected by nationwide popular vote for the executive.",
      "Not appointed by a president.",
      "Not a single prime minister who hires the other ministers alone.",
      "The people do not vote ‘for a government list’ on federal election day the way some parliamentary systems present a package.",
    ],
    constitutionHint: "Arts. 168 and 174–177 Federal Constitution (election by Federal Assembly; seven members; collegiality).",
    otherSystemsContrast:
      "Unlike the US, there is no presidential ticket. Unlike the UK, there is no automatic government formation from a Commons majority alone, and a lost policy referendum does not force the cabinet to resign. Unlike France, there is no dual executive of popular president + PM. The closest abstract idea is a multi-party collegial cabinet elected by parliament for a fixed term.",
  },
  {
    id: "federal-judges",
    office: "Federal Supreme Court judges (and other federal judges elected by the Assembly)",
    whoChooses: "The United Federal Assembly elects federal judges.",
    elector: "united-federal-assembly",
    votingSystem:
      "Election by the United Federal Assembly under federal statutory rules (including fixed terms and re-election practice). Parties and language regions play a political role in nominations, but the constitutional chooser is the Assembly, not a popular ballot for judges and not a president nominating with senate advice alone.",
    term: "Fixed term under federal law; re-election has been the historical norm (reform debates exist — teach the current mechanism, not slogans).",
    notToBeConfusedWith: [
      "Not elected by the people in a federal judicial election.",
      "Not appointed solely by the Federal Council.",
      "Cantonal judges are a separate question under cantonal law.",
    ],
    constitutionHint: "Art. 168 Federal Constitution (Assembly elects federal judges).",
    otherSystemsContrast:
      "Different from US federal judges (president nominates, Senate confirms, life tenure). Different from systems where a judicial council alone co-opts judges without a parliamentary election step.",
  },
  {
    id: "federal-chancellor",
    office: "Federal Chancellor",
    whoChooses: "The United Federal Assembly elects the Federal Chancellor.",
    elector: "united-federal-assembly",
    votingSystem:
      "Elected by the United Federal Assembly. The Chancellor heads the Federal Chancellery (staff and coordination for the Federal Council), and is not an eighth Federal Councillor with a department vote in the same sense.",
    term: "Aligned with the political renewal cycle in practice.",
    notToBeConfusedWith: [
      "Not the ‘prime minister’ of Switzerland.",
      "Not the President of the Confederation.",
      "Not a popularly elected head of government.",
    ],
    constitutionHint: "Art. 168 Federal Constitution; role of the Chancellery in federal organisation statutes.",
    otherSystemsContrast:
      "Do not map this title onto the German Federal Chancellor (head of government). The Swiss Federal Chancellor is a chief of staff / administrative coordinator elected by parliament, not the boss of the seven.",
  },
  {
    id: "president",
    office: "President of the Swiss Confederation (President of the Federal Council)",
    whoChooses:
      "The United Federal Assembly elects the President (and Vice-President) each year from among the seven sitting Federal Councillors.",
    elector: "united-federal-assembly",
    votingSystem:
      "Annual election by the United Federal Assembly. Only a current Federal Councillor can be chosen. By convention the role rotates; the legal point is: no outsider, no separate popular presidential race.",
    term: "One calendar year (then normally another councillor is elected).",
    notToBeConfusedWith: [
      "Not a popular presidential election.",
      "Not open to candidates who are not already Federal Councillors.",
      "Not a chief executive with personal veto over the other six.",
      "Not ‘President of Switzerland’ in the US/French sense of a dominant executive head of state.",
    ],
    constitutionHint: "Art. 176 Federal Constitution (president and vice-president of the Federal Council).",
    otherSystemsContrast:
      "Opposite of the US or French presidency: no nationwide mandate, no multi-year personal executive dominance. Closer to a rotating chair of a collegial board that parliament has already elected.",
  },
];

export type PopularInstrument = {
  id: string;
  name: string;
  whatItDecides: string;
  whoTriggers: string;
  threshold: string;
  whoDecidesFinally: string;
  majorityRule: string;
  notAnElectionOfPersons: true;
  commonConfusion: string;
  otherSystemsContrast: string;
};

export const POPULAR_INSTRUMENTS: PopularInstrument[] = [
  {
    id: "mandatory-referendum",
    name: "Mandatory referendum",
    whatItDecides:
      "Certain objects must go to the people automatically — notably amendments to the Federal Constitution and accession to organisations for collective security or to supranational communities (wording follows the Constitution’s categories).",
    whoTriggers: "The Constitution: no signature collection is required for the vote to be mandatory.",
    threshold: "No signature threshold — the vote is automatic when the object falls under the mandatory list.",
    whoDecidesFinally: "The people; for constitutional change, also the cantons (double majority).",
    majorityRule:
      "Constitutional amendments: majority of the popular vote (Volksmehr) and majority of the cantons (Ständemehr). For the cantonal majority, each canton counts; the six former half-cantons each count as half a cantonal vote, so there are 23 cantonal votes in total among today’s 26 cantons.",
    notAnElectionOfPersons: true,
    commonConfusion:
      "Newcomers often call every Swiss ballot a ‘referendum’ without distinguishing mandatory vs optional, or confuse them with elections of MPs.",
    otherSystemsContrast:
      "Many countries amend the constitution only in parliament. Switzerland requires the people’s (and cantons’) Yes for federal constitutional change.",
  },
  {
    id: "optional-referendum",
    name: "Optional referendum",
    whatItDecides:
      "Most federal acts (statutes) passed by Parliament can be challenged so that the people decide Yes/No on that act.",
    whoTriggers:
      "50,000 eligible citizens, or eight cantons, within 100 days of official publication of the act.",
    threshold: "50,000 valid signatures or 8 cantons; 100-day clock.",
    whoDecidesFinally:
      "If the referendum is demanded in time: the people by simple popular majority (no cantonal majority required for ordinary federal acts).",
    majorityRule:
      "Simple majority of valid popular votes. If no referendum is demanded in time, the act enters into force without a popular vote.",
    notAnElectionOfPersons: true,
    commonConfusion:
      "This is not an election and not an initiative: Parliament has already passed a text; citizens may force a stop-and-ask-the-people step.",
    otherSystemsContrast:
      "Unlike pure parliamentary sovereignty (e.g. classical UK model), a statute majority in Bern is often only provisional until the 100-day window passes or voters confirm the act.",
  },
  {
    id: "popular-initiative",
    name: "Federal popular initiative (constitutional)",
    whatItDecides:
      "A concrete proposal to amend the Federal Constitution (full draft or general proposal under the constitutional rules).",
    whoTriggers:
      "100,000 eligible citizens within 18 months (signature collection rules are statutory detail).",
    threshold: "100,000 signatures in 18 months.",
    whoDecidesFinally:
      "If the initiative proceeds to the ballot: the people and the cantons (double majority). Parliament may recommend Yes/No and may offer a counter-proposal; it does not substitute itself for that final vote.",
    majorityRule:
      "Double majority: popular majority + cantonal majority (half-cantons count half; 23 cantonal votes).",
    notAnElectionOfPersons: true,
    commonConfusion:
      "An initiative is agenda-setting on the Constitution, not a vote to elect a person. Winning the vote still leaves implementing legislation to Parliament and the Federal Council.",
    otherSystemsContrast:
      "Stronger agenda power than most representative systems, where only parliament or government can table constitutional change.",
  },
];

export const ELIGIBILITY_NOTES = {
  federalVoting:
    "At federal level, Swiss citizens aged 18+ who are not disqualified under the law have political rights (vote and eligibility under the Constitution). Foreign residents may have communal or cantonal rights where a canton or commune grants them — that is not automatic federal suffrage.",
  federalCouncil:
    "Any Swiss citizen eligible for election to the National Council may be elected to the Federal Council (Art. 175). There is no constitutional rule that you must already be an MP — though many Councillors were. Election is still by the United Federal Assembly, not by popular executive ballot.",
  president:
    "Only a sitting Federal Councillor can be elected President of the Confederation for that year. There is no path from ‘private citizen’ straight into the presidential title without first being elected into the seven by the Assembly.",
  judges:
    "Federal judges are elected by the United Federal Assembly. Cantonal judges follow cantonal constitutions and laws — do not generalise federal rules to every court in Switzerland.",
};

export const COMPARISON_TABLE = [
  {
    topic: "Head of the executive",
    switzerland:
      "Seven equal Federal Councillors elected by the United Federal Assembly; yearly rotating president among them with limited extra powers.",
    us: "One president elected (via Electoral College) with large personal executive power.",
    westminster:
      "Prime minister is usually the leader who can command the lower house; cabinet is partisan and can fall with confidence.",
    france:
      "Popularly elected president plus prime minister — dual executive.",
  },
  {
    topic: "Can voters stop a law?",
    switzerland:
      "Yes for most federal acts: optional referendum (50,000 citizens or 8 cantons / 100 days).",
    us: "No general federal popular referendum on statutes.",
    westminster: "No routine nationwide referendum on ordinary acts.",
    france: "Referendums exist but are not the same optional citizen-triggered brake on every statute.",
  },
  {
    topic: "Who changes the federal constitution?",
    switzerland:
      "People + cantons (double majority) after parliamentary process / initiative process.",
    us: "Congress + states (Article V) — not a simple national popular majority alone.",
    westminster: "Parliament (no entrenched popular double majority of the Swiss type).",
    france: "Parliament and/or referendum depending on the path chosen.",
  },
  {
    topic: "Government after losing a policy vote",
    switzerland:
      "Federal Council normally stays; the policy is dropped or redesigned. No automatic ‘government falls’.",
    us: "President stays; policy failure is political, not an automatic removal.",
    westminster: "Serious defeats can trigger resignation or dissolution dynamics.",
    france: "Depends on assembly confidence in the government; presidential tenure is separate.",
  },
] as const;
