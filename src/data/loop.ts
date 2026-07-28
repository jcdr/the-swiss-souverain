/**
 * One subject, many offices — the direct-democratic loop.
 * Uses a pedagogically simplified but procedurally careful retelling of the
 * AHV 21 (OASI 21) federal act and its optional referendum (25 Sept 2022).
 * Numbers are the historical popular result; roles are institutional, not a game score.
 */

export type LoopStepId =
  | "parliament-passes"
  | "signatures"
  | "council-campaign"
  | "citizen-vote"
  | "implementation"
  | "judge-edge"
  | "president-year";

export type LoopChoice = {
  id: string;
  label: string;
  feedback: string;
  /** Marks the institutionally accurate reading */
  accurate?: boolean;
};

export type LoopStep = {
  id: LoopStepId;
  officeLabel: string;
  officeId: "parliament" | "citizen" | "federal-council" | "judge" | "president";
  phaseTitle: string;
  calendar: string;
  facts: string[];
  youAre: string;
  prompt: string;
  choices: LoopChoice[];
  bridge: string;
};

export const LOOP_META = {
  id: "ahv21-loop",
  title: "One subject, every office: AHV 21",
  subtitle:
    "Follow the same federal act from Bern’s chambers to the ballot box and back — without turning offices into a career ladder.",
  subject:
    "Federal act ‘AHV 21’ / ‘AVS 21’ (stabilisation of the first-pillar old-age insurance), including the gradual rise of the women’s reference age to 65 and financing measures (including VAT elements as adopted in the package).",
  whyThisExample:
    "It is a bread-and-butter statute (not a constitutional initiative), challenged by optional referendum, decided by simple popular majority, then implemented by the administration under law. It shows the everyday Swiss loop: Parliament decides → citizens may brake → government campaigns and then applies the result → courts only enter for concrete legal disputes, not to re-run the ballot.",
  caution:
    "This simulation teaches procedure. It does not re-litigate whether the reform was socially fair. Historical Yes: 50.55% (25 September 2022), turnout about 52%.",
  notAnElection:
    "At no step is the people electing a Federal Councillor or a president. They are deciding Yes/No on a statute already passed by Parliament.",
};

export const LOOP_STEPS: LoopStep[] = [
  {
    id: "parliament-passes",
    officeLabel: "Federal Assembly (both chambers)",
    officeId: "parliament",
    phaseTitle: "1 · Parliament adopts a federal act",
    calendar: "Legislative process up to final votes in National Council and Council of States",
    facts: [
      "A federal act must be adopted by both the National Council and the Council of States (same text).",
      "MPs are people who were elected by voters — but this step is law-making, not an election.",
      "When the final votes succeed, the act is published and a 100-day clock starts for an optional referendum (for acts that are subject to that referendum).",
      "The Federal Council prepared and defended the draft, but it does not ‘pass the law’ alone.",
    ],
    youAre:
      "You are a member of one chamber who voted for the package. You know opponents will try to collect signatures.",
    prompt:
      "What is legally true the day after both chambers have adopted the act (and it has been published)?",
    choices: [
      {
        id: "a",
        label: "The act is already final forever — only a new election could change it.",
        feedback:
          "Too strong. For acts open to the optional referendum, the people may still force a Yes/No vote if 50,000 citizens or eight cantons demand it within 100 days. Even later, Parliament could amend the law — but the distinctive Swiss brake is the optional referendum window.",
      },
      {
        id: "b",
        label:
          "The act is adopted by Parliament, yet it may still be submitted to a popular vote if the optional referendum is demanded in time.",
        feedback:
          "Accurate. Swiss statutes of this type are often only provisionally safe until the 100-day signature period ends without a demand — or until voters accept the act at the ballot.",
        accurate: true,
      },
      {
        id: "c",
        label: "The Federal President can veto the act like a US president.",
        feedback:
          "No. There is no personal presidential veto of federal acts. The yearly president is one of seven Councillors and does not hold a US-style veto pen.",
      },
    ],
    bridge:
      "Next: opponents organise. This is still about the same statute — not about electing new MPs.",
  },
  {
    id: "signatures",
    officeLabel: "Citizens & committees (referendum right)",
    officeId: "citizen",
    phaseTitle: "2 · Optional referendum: 100 days, 50,000 signatures",
    calendar: "Within 100 days of publication",
    facts: [
      "Legal threshold: 50,000 signatures of eligible voters, or eight cantons.",
      "Deadline: 100 days — short on purpose; organised civil society matters.",
      "If the demand is valid, the act does not enter into force as planned; a popular vote is scheduled.",
      "This is a subject vote on the act, not an election of persons.",
    ],
    youAre:
      "You are an eligible voter deciding whether to sign a referendum petition against AHV 21.",
    prompt: "If you sign, what are you doing in constitutional terms?",
    choices: [
      {
        id: "a",
        label: "Voting to elect a new Federal Council.",
        feedback:
          "No. Signing a referendum petition is not an election. You help force a later Yes/No vote on a statute.",
      },
      {
        id: "b",
        label:
          "Helping demand that the same federal act be put to a nationwide Yes/No vote.",
        feedback:
          "Accurate. The petition does not itself repeal the law; it triggers (if successful) a popular decision on that law.",
        accurate: true,
      },
      {
        id: "c",
        label: "Amending the Federal Constitution by initiative.",
        feedback:
          "Wrong instrument. A federal popular initiative (100,000 signatures / 18 months) targets the Constitution. The optional referendum targets an act Parliament already passed.",
      },
    ],
    bridge:
      "Historically, the referendum against AHV 21 succeeded in demanding a vote. The Federal Council and parliamentary majority must now persuade the country.",
  },
  {
    id: "council-campaign",
    officeLabel: "Federal Council (collegial executive)",
    officeId: "federal-council",
    phaseTitle: "3 · Government explains and recommends — still one of seven",
    calendar: "Campaign period before 25 September 2022",
    facts: [
      "The Federal Council issues an official recommendation (here: Yes to the act).",
      "The official voting booklet presents the Federal Council’s and Parliament’s arguments and the referendum committee’s arguments.",
      "Each Federal Councillor heads a department, but the recommendation is collegial.",
      "Losing the vote would not automatically remove the seven from office.",
    ],
    youAre:
      "You are a Federal Councillor whose department is central to social insurance. The college has agreed to defend AHV 21.",
    prompt: "If voters reject the act, what happens to the Federal Council as an institution?",
    choices: [
      {
        id: "a",
        label: "The government must resign and early elections are automatic (Westminster logic).",
        feedback:
          "Not the Swiss rule. Policy defeat at an optional referendum does not by itself dissolve the Federal Council or trigger automatic new elections of the seven.",
      },
      {
        id: "b",
        label:
          "The seven normally remain in office; the rejected act does not enter into force; a new solution must be designed if the problem remains.",
        feedback:
          "Accurate. Direct democracy disciplines policy without constantly collapsing the executive.",
        accurate: true,
      },
      {
        id: "c",
        label: "The President of the Confederation can enact the law by decree anyway.",
        feedback:
          "No. A clear popular No on an optional referendum is not overridden by the yearly president. Emergency powers are a different, narrow, politically explosive topic — not the normal AHV path.",
      },
    ],
    bridge:
      "Ballot day: the same text is now in the hands of eligible voters nationwide.",
  },
  {
    id: "citizen-vote",
    officeLabel: "Eligible voters (subject vote)",
    officeId: "citizen",
    phaseTitle: "4 · Popular vote on the act (optional referendum)",
    calendar: "25 September 2022",
    facts: [
      "Question type: accept or reject the federal act (and linked financing pieces as put on the ballot).",
      "Majority rule: simple majority of valid popular votes — no cantonal majority for this ordinary-act referendum.",
      "Historical result: accepted by a very narrow popular Yes (about 50.55%), turnout about 52%.",
      "Still not an election of MPs, judges, or Federal Councillors.",
    ],
    youAre: "You are an eligible voter with the official booklet on the table.",
    prompt:
      "Compared with a constitutional popular initiative, what is different about this vote’s majority rule?",
    choices: [
      {
        id: "a",
        label:
          "Nothing: every Swiss federal ballot needs a double majority of people and cantons.",
        feedback:
          "False. Double majority (people + cantons) applies to constitutional change and certain other objects — not to a standard optional referendum on a federal act.",
      },
      {
        id: "b",
        label:
          "This optional referendum on a federal act needs a popular majority only; a constitutional initiative needs people and cantons.",
        feedback:
          "Accurate. Mixing these majority rules is one of the most common newcomer errors.",
        accurate: true,
      },
      {
        id: "c",
        label: "Only the National Council’s voters may take part.",
        feedback:
          "No. Eligible Swiss voters participate under federal political-rights rules; it is not limited to people who personally elected a specific MP.",
      },
    ],
    bridge:
      "Voters accepted AHV 21. The loop continues: implementation, not celebration alone.",
  },
  {
    id: "implementation",
    officeLabel: "Federal Council & administration (under the law)",
    officeId: "federal-council",
    phaseTitle: "5 · Implementation after a popular Yes",
    calendar: "After the vote, according to the act’s entry-into-force rules",
    facts: [
      "A popular Yes means the act enters into force as provided — the Federal Council and administration must apply it.",
      "Ordinances may detail technical rules, but they must stay within the statute and Constitution.",
      "Parliament may later amend the law through a new legislative process (again subject to referendum rules).",
      "Disagreement with the policy is no longer a reason for the executive to ‘ignore’ the ballot.",
    ],
    youAre: "You sit in the Federal Council that must implement a law you already supported.",
    prompt: "What is the Council’s duty after this Yes?",
    choices: [
      {
        id: "a",
        label: "Quietly delay forever because the majority was narrow.",
        feedback:
          "A narrow Yes is still a Yes. Implementation follows the legal timeline; political debate about future reforms is separate.",
      },
      {
        id: "b",
        label:
          "Bring the act into force and apply it; prepare ordinances within statutory limits; accept that opponents may try new political paths later.",
        feedback:
          "Accurate. Popular sovereignty here means the executive is bound by the statute the people accepted.",
        accurate: true,
      },
      {
        id: "c",
        label: "Call a second referendum immediately to confirm again.",
        feedback:
          "There is no automatic re-run. A new vote would need a new legal object (e.g. a future amending act challenged again, or another instrument).",
      },
    ],
    bridge:
      "Individuals may still go to court about concrete applications of the law. That is not a re-count of the national ballot.",
  },
  {
    id: "judge-edge",
    officeLabel: "Courts (concrete disputes)",
    officeId: "judge",
    phaseTitle: "6 · Judges: rights in individual cases — not a second referendum",
    calendar: "Whenever concrete disputes arise under the implemented law",
    facts: [
      "Federal judges are elected by the United Federal Assembly — not by this AHV ballot.",
      "Courts decide concrete cases (e.g. individual insurance decisions) under the Constitution and statutes.",
      "A federal popular vote on an act is not ‘appealed’ to the Federal Supreme Court as if it were an administrative decision.",
      "Switzerland does not use a US-style open-ended judicial veto of the popular vote night.",
    ],
    youAre: "You are a judge hearing an individual’s challenge to an administrative decision applying the new rules.",
    prompt: "What may you do?",
    choices: [
      {
        id: "a",
        label: "Annul the nationwide referendum result because you find the reform unwise.",
        feedback:
          "No. Courts do not re-run or cancel the federal popular decision on the act as a policy rehearing.",
      },
      {
        id: "b",
        label:
          "Decide the individual’s case under the applicable law and Constitution; you do not replace the sovereign’s Yes/No on the statute.",
        feedback:
          "Accurate. Judicial power is real in concrete cases; it is not a substitute legislature or a third chamber that voids ballot night.",
        accurate: true,
      },
      {
        id: "c",
        label: "Order Parliament to reinstate the old women’s reference age by decree.",
        feedback:
          "Courts do not take the place of the Federal Assembly’s legislative role in that way.",
      },
    ],
    bridge:
      "Finally: the yearly President of the Confederation — still only one of the seven — does not own this policy personally.",
  },
  {
    id: "president-year",
    officeLabel: "President of the Federal Council (one year)",
    officeId: "president",
    phaseTitle: "7 · The yearly president does not ‘own’ the reform",
    calendar: "Any year during implementation",
    facts: [
      "The President is elected for one year by the United Federal Assembly from among the seven Federal Councillors.",
      "She or he chairs the Council and represents the country ceremonially — and still has only one vote in collegial decisions.",
      "AHV 21 is not ‘the President’s law’ in a presidential-system sense.",
      "Foreign media titles (‘President of Switzerland’) often mislead; teach the limit.",
    ],
    youAre: "You are President of the Confederation for the current year while AHV 21 is being applied.",
    prompt: "Which statement is institutionally correct?",
    choices: [
      {
        id: "a",
        label:
          "I can freeze implementation because I personally face protests this year.",
        feedback:
          "No personal freeze power of that kind. Collegial government and legality bind you; you are not a temporary monarch.",
      },
      {
        id: "b",
        label:
          "I represent the Council and chair it, but AHV 21 binds the whole college under the law the people accepted; my year does not create a presidential veto.",
        feedback:
          "Accurate. The loop ends where it began: statute + popular legitimacy + collegial executive, not personal presidential rule.",
        accurate: true,
      },
      {
        id: "c",
        label: "I was elected president by the same ballot that passed AHV 21.",
        feedback:
          "False. The AHV ballot did not elect any president. Presidential election is a separate annual Assembly vote among the seven.",
      },
    ],
    bridge:
      "You have now seen one subject through Parliament, citizens, Federal Council, courts, and the yearly presidency — the direct-democratic loop without confusing it with elections of persons.",
  },
];
