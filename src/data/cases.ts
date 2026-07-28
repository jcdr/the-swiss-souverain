export type HistoricalCase = {
  id: string;
  year: string;
  title: string;
  tag: string;
  summary: string;
  howItWorked: string[];
  toolsUsed: string[];
  sovereignLesson: string;
  relatedVoteId?: string;
  relatedRoleIds: string[];
};

export const HISTORICAL_CASES: HistoricalCase[] = [
  {
    id: "open-eligibility",
    year: "1848–today",
    title: "Eligible for office — except a freestanding presidency",
    tag: "Who may be elected?",
    summary:
      "Swiss federal institutions rest on a simple pattern: citizens elect Parliament; Parliament elects the Federal Council and federal judges from eligible persons; each year Parliament elects one of the seven Councillors as president. There is no separate popular presidential election. History is full of people who entered high office without climbing a fixed five-step federal ladder first — and equally clear that nobody is “elected president of Switzerland” from the street.",
    howItWorked: [
      "National Council: citizens elect MPs by popular vote (proportional lists by canton).",
      "Council of States: citizens (in almost all cantons today) elect their senators; rules are cantonal.",
      "Federal Council: the United Federal Assembly elects seven members — formally open to eligible Swiss citizens, not reserved to sitting National Councillors by constitutional ladder.",
      "Federal Supreme Court: judges likewise elected by the Assembly for fixed terms.",
      "President of the Federal Council: yearly election among the seven only — never a nationwide ballot open to outside candidates.",
    ],
    toolsUsed: [
      "Popular election of Parliament",
      "Parliamentary election of government and judges",
      "Yearly presidential rotation inside the Council",
    ],
    sovereignLesson:
      "Citizen eligibility is wide for Parliament, government and courts. The presidency is not a sixth freestanding office you win over the whole country — it is a temporary chair among people already elected to the Council.",
    relatedRoleIds: ["citizen", "parliament", "judge", "federal-council", "president"],
  },
  {
    id: "calmy-rey-path",
    year: "2002–2011",
    title: "Micheline Calmy-Rey: citizen path into the Council — then the chair",
    tag: "Historical path",
    summary:
      "Micheline Calmy-Rey was elected to the Federal Council by Parliament in 2002 (after cantonal executive experience in Geneva). She later served as President of the Confederation in 2007 and 2011. The sequence matters: Assembly election into the seven first; only then eligibility for the yearly presidency. She was never chosen in a US-style popular presidential race.",
    howItWorked: [
      "Political legitimacy built in cantonal government and party life.",
      "Federal Assembly election into the Federal Council (Foreign Affairs portfolio).",
      "Collegial work for years among the seven.",
      "Two separate one-year turns as President of the Federal Council — each time elected for that year from inside the Council.",
    ],
    toolsUsed: ["Parliamentary election of Federal Council", "Yearly presidential election among the seven"],
    sovereignLesson:
      "A citizen can reach the Federal Council without a popular presidential campaign. The presidential title is an add-on year, not the entry ticket.",
    relatedRoleIds: ["citizen", "federal-council", "president"],
  },
  {
    id: "kopp-election",
    year: "1984",
    title: "Elisabeth Kopp: first woman in the Federal Council",
    tag: "Historical path",
    summary:
      "In 1984 Parliament elected Elisabeth Kopp as the first woman Federal Councillor — a milestone of eligibility and representation. She entered the college by Assembly vote. The episode underlines that access to the executive is through parliamentary election of citizens, not through a separate monarchical or presidential mandate. (Her later resignation in 1989 is another story; the election mechanism is the lesson here.)",
    howItWorked: [
      "Political career including National Council service — common, not constitutionally mandatory for all future cases.",
      "United Federal Assembly elects her into the seven.",
      "She becomes one vote in a collegial executive under referendum democracy.",
      "Any later presidential year would still have been a one-year chair among colleagues, not a new popular office.",
    ],
    toolsUsed: ["Parliamentary election of Federal Council"],
    sovereignLesson:
      "Opening high office to new groups of citizens still uses the same channel: election into an institution that remains under popular votes on substance.",
    relatedRoleIds: ["citizen", "parliament", "federal-council"],
  },
  {
    id: "eea-shock",
    year: "1992",
    title: "The EEA No and the bilateral path",
    tag: "Europe & sovereignty",
    summary:
      "Voters rejected EEA membership despite government support. Swiss European policy then rebuilt around bilateral agreements — a long negotiation under the permanent possibility of further referendums.",
    howItWorked: [
      "Mandatory referendum put a strategic treaty choice to people and cantons.",
      "High turnout and a narrow No forced a complete strategy rewrite.",
      "Subsequent bilaterals themselves faced optional referendums (e.g. free movement packages).",
      "Institutions adapted without collapsing — classic Swiss absorption of popular defeat.",
    ],
    toolsUsed: ["Mandatory referendum", "Optional referendums on follow-up packages"],
    sovereignLesson:
      "The people can force a grand-strategy pivot. Elites redesign, but they redesign under referendum threat.",
    relatedVoteId: "eea-1992",
    relatedRoleIds: ["citizen", "parliament", "federal-council"],
  },
  {
    id: "women-suffrage-arc",
    year: "1959–1990",
    title: "From delay to inclusion",
    tag: "Who is the people?",
    summary:
      "Federal women's suffrage failed in 1959, succeeded in 1971, while Appenzell Innerrhoden only fully complied after a 1990 Federal Supreme Court ruling — a rare hard edge where rights and local tradition collided.",
    howItWorked: [
      "Constitutional change required male voters to share the electorate.",
      "Cantons moved at different speeds — federalism as both laboratory and brake.",
      "Judicial intervention appeared when a half-canton's Landsgemeinde still excluded women from cantonal rights.",
      "Shows multi-level democracy: federal ballot, cantonal ballots, and courts in sequence.",
    ],
    toolsUsed: ["Mandatory referendum", "Cantonal votes", "Judicial review (limited, concrete)"],
    sovereignLesson:
      "Sovereignty is powerful — and historically exclusive. Expanding who may vote and who may be elected is itself a democratic struggle.",
    relatedVoteId: "women-1971",
    relatedRoleIds: ["citizen", "judge", "parliament"],
  },
  {
    id: "jura-partition",
    year: "1974–1979",
    title: "Ballots on a subject draw a new canton",
    tag: "Federalism · subject votes",
    summary:
      "The Jura question was not an election of candidates. It was a cascade of popular votes on a territorial subject: whether districts should leave Bern and form Canton Jura. Federal confirmation later sealed the new cantonal seat. Personnel elections are a different tool.",
    howItWorked: [
      "Regional identity conflict translated into Yes/No sequences by district — votes on the issue, not on a slate of names.",
      "Borders followed consent maps, leaving some areas in Bern.",
      "Federal level confirmed the new canton through constitutional process.",
      "Later municipal votes (e.g. Moutier) continued the logic of iterated consent on subjects.",
    ],
    toolsUsed: [
      "Cantonal/regional plebiscites (subject votes)",
      "Federal constitutional process",
    ],
    sovereignLesson:
      "Federalism plus subject ballots can redesign territory peacefully. Confusing that with an “election” misses the point of direct democracy.",
    relatedVoteId: "jura-1974",
    relatedRoleIds: ["citizen", "parliament"],
  },
  {
    id: "initiative-implementation",
    year: "2014–2017",
    title: "Mass immigration: vote vs. treaties",
    tag: "Initiative limits",
    summary:
      "The 2014 initiative won narrowly, then met the reality of free-movement treaties and economic interdependence. Implementation legislation sought a domestic reading that avoided wrecking bilaterals — sparking accusations of betrayal and of pragmatism.",
    howItWorked: [
      "Initiative set a constitutional goal with time pressure.",
      "Federal Council and Parliament negotiated with the EU context in mind.",
      "Final statutes used preference mechanisms short of hard quotas.",
      "Political conflict moved from ballot night to implementation years.",
    ],
    toolsUsed: ["Popular initiative", "Parliamentary implementation", "Diplomacy"],
    sovereignLesson:
      "Citizens can command direction; they cannot delete geography and treaties by slogan alone. The dialogue continues in Bern and at the ballot.",
    relatedVoteId: "mass-immigration-2014",
    relatedRoleIds: ["citizen", "parliament", "federal-council"],
  },
  {
    id: "lost-reforms",
    year: "many years",
    title: "When Parliament loses the optional referendum",
    tag: "Everyday brake",
    summary:
      "From tax packages to hunting rules, optional referendums regularly kill or delay carefully negotiated statutes. Government does not fall; the file returns to committee.",
    howItWorked: [
      "Law passes both chambers.",
      "Opponents collect 50,000 signatures in 100 days.",
      "Nationwide campaign; booklet arguments; media storm.",
      "No majority → act void; Yes → act enters into force.",
    ],
    toolsUsed: ["Optional referendum"],
    sovereignLesson:
      "Swiss MPs internalise the referendum shadow: draft for a future television debate with the whole country.",
    relatedVoteId: "hunting-2020",
    relatedRoleIds: ["parliament", "citizen", "federal-council"],
  },
  {
    id: "collegial-concordance",
    year: "1959–today",
    title: "Magic formula and concordance",
    tag: "Executive culture",
    summary:
      "For decades, Federal Council seats were informally distributed among major parties (the evolving 'magic formula'). The president rotates yearly. Power is shared to match a fragmented society and permanent referendum risk.",
    howItWorked: [
      "Parliament elects seven councillors; parties bargain over seats.",
      "Council decides collegially; departments execute.",
      "Presidency rotates — representation without presidentialisation.",
      "Referendum democracy rewards oversized coalitions that can defend policies publicly.",
    ],
    toolsUsed: ["Parliamentary election of government", "Collegiality", "Rotation"],
    sovereignLesson:
      "Because the people can veto policy, executives seek broad ownership rather than razor-thin partisan triumphs.",
    relatedRoleIds: ["federal-council", "president", "parliament"],
  },
  {
    id: "landsgemeinde",
    year: "living tradition",
    title: "Landsgemeinde — open-air democracy",
    tag: "Communal roots",
    summary:
      "In Appenzell Innerrhoden and Glarus, eligible citizens still gather in the square to vote by hand on cantonal business. It is not quaint theatre alone: it is a living reminder that Swiss democracy grew from assemblies, not only from modern postal ballots.",
    howItWorked: [
      "Citizens assemble on a fixed Sunday.",
      "Authorities present business; debate occurs in public.",
      "Visible majority decides selected cantonal matters.",
      "Coexists with secret ballots for other elections and federal votes.",
    ],
    toolsUsed: ["Cantonal assembly democracy"],
    sovereignLesson:
      "Direct democracy is older than the federal state of 1848 — local practice trained a culture of citizen responsibility.",
    relatedRoleIds: ["citizen"],
  },
  {
    id: "covid-certificates",
    year: "2021",
    title: "COVID certificates at the ballot",
    tag: "Crisis & consent",
    summary:
      "Pandemic measures were challenged via optional referendum. Voters ultimately backed the legal basis for certificate rules, after intense polarisation — showing crisis powers still face ex-post popular judgment.",
    howItWorked: [
      "Emergency ordinances and statutes under pressure.",
      "Referendum committees mobilised against certificate regime.",
      "Federal Council defended public-health trade-offs.",
      "Popular majority upheld the legal framework in 2021 votes.",
    ],
    toolsUsed: ["Optional referendum", "Emergency legislation under scrutiny"],
    sovereignLesson:
      "Even in crisis, Swiss democracy schedules a return to the people. Urgency is temporary; consent is renegotiated.",
    relatedRoleIds: ["citizen", "federal-council", "parliament"],
  },
];

export function getCase(id: string): HistoricalCase | undefined {
  return HISTORICAL_CASES.find((c) => c.id === id);
}
