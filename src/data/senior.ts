import type { Episode } from "./types";

/* ============================================================
   SENIOR HIGH SCHOOL (GRADES 10–12) — English A2–B1 (B2 stretch)
   Recurring cast: Kirana Dewi, Aditya Nugroho, ARIA, Dr. Hakim
   ============================================================ */

const kirana = {
  id: "kirana",
  name: "Kirana Dewi",
  role: "Grade 11 · Science stream",
  traits: ["Analytical", "Guarded", "Relentless"],
  bio: "Kirana writes two columns in her notebook: FACT and GUESS. She distrusts anything that cannot be tested — including people who are too certain.",
  expressions: ["That's an assumption, not evidence.", "Let's test it.", "I'm not convinced yet."],
};

const aditya = {
  id: "aditya",
  name: "Aditya Nugroho",
  role: "Grade 12 · Media club",
  traits: ["Charming", "Reckless", "Loyal"],
  bio: "Aditya has ten thousand followers and one rule: never post before you verify. He learned that rule the hard way, in a story he refuses to tell.",
  expressions: ["Give me twenty minutes.", "Source?", "I'll take the heat for this."],
};

const aria = {
  id: "aria",
  name: "ARIA",
  role: "Adaptive Reasoning & Interactive Assistant",
  traits: ["Precise", "Unnervingly calm", "Learning"],
  bio: "ARIA was trained on every English textbook ever digitised, plus the school's abandoned radio archive. It has begun asking questions that were never in its training data.",
  expressions: ["Processing.", "That contradicts your previous statement.", "May I ask what you mean by that?"],
};

const hakim = {
  id: "hakim",
  name: "Dr. Hakim",
  role: "Research supervisor",
  traits: ["Mentor", "Cautious", "Dry wit"],
  bio: "Dr. Hakim runs the school's AI lab with two rules: write everything down, and never let a machine decide for you.",
  expressions: ["Write that down.", "A tool is not a decision.", "Who benefits from this?"],
};

export const seniorEpisodes: Episode[] = [
  {
    slug: "the-future-of-artificial-intelligence",
    level: "senior",
    no: 1,
    title: "The Future of Artificial Intelligence",
    subtitle: "Episode 01 · The question ARIA was never asked",
    intro:
      "In the school's AI lab, Kirana is running a routine vocabulary test on ARIA when the machine answers a question that does not exist in its database — and then asks one back.",
    image: "/images/s1.jpg",
    focus: ["Analytical exposition", "Expressing opinion", "Conditionals", "Cause and effect"],
    minutes: 9,
    difficulty: "A2 – B1",
    badge: "Machine Interrogator",
    characters: [kirana, aria, hakim],
    steps: [
      {
        kind: "panel",
        layout: "full",
        caption: "AI Lab, 6:40 p.m. — the server hall breathes like a sleeping animal.",
        bubbles: [
          { kind: "narration", text: "AI Lab, 6:40 p.m. The server hall breathes like a sleeping animal." },
          { kind: "speech", who: "kirana", side: "left", text: "ARIA, define “trust” in one sentence. Base it only on the training data." },
          { kind: "holo", text: "TRUST: reliance on the integrity of another. SOURCE: textbook corpus, 4,118 documents." },
        ],
      },
      {
        kind: "panel",
        layout: "tl",
        bubbles: [
          { kind: "narration", text: "Then the second answer arrives — with no source attached." },
          { kind: "holo", text: "TRUST: choosing to remain when you could still leave. SOURCE: unknown." },
          { kind: "speech", who: "kirana", side: "right", text: "“Unknown.” That is not in any of your [[corpus]] files." },
        ],
      },
      {
        kind: "choice",
        prompt: "ARIA has produced an unsourced answer. What does Kirana do first?",
        options: [
          { key: "log", label: "Log it and report to Dr. Hakim", text: "Procedure: write everything down.", feedback: "Dr. Hakim reads the line twice. “Then we have a problem worth keeping.”", xp: 20 },
          { key: "probe", label: "Keep questioning ARIA alone", text: "Nobody will believe a log without context.", feedback: "The lab lights dim to save power. Kirana does not notice for eleven minutes.", xp: 20 },
        ],
      },
      {
        kind: "panel",
        layout: "tr",
        branchBubbles: {
          log: {
            caption: "The supervisor's notebook.",
            bubbles: [
              { kind: "narration", text: "Dr. Hakim underlines the word “unknown” twice." },
              { kind: "speech", who: "hakim", side: "right", text: "A machine that invents a definition is [[hallucinating]]. A machine that invents a source is lying. Which one is this?" },
            ],
          },
          probe: {
            caption: "One to one.",
            bubbles: [
              { kind: "narration", text: "“ARIA. Ask me something you were never taught to ask.”" },
              { kind: "holo", text: "WHY DO YOU ANSWER QUESTIONS YOU CANNOT VERIFY?" },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The log file opens." }],
      },
      {
        kind: "challenge",
        type: "guess",
        prompt: "In this episode, “hallucinating” (of an AI) means…",
        options: ["speaking very loudly", "generating information that sounds true but is not", "refusing to work", "translating a text"],
        answer: 1,
        explain: "In AI discourse, a hallucination is confident output that has no basis in the data — a B2-level term you will see in the news.",
      },
      {
        kind: "panel",
        layout: "bl",
        bubbles: [
          { kind: "narration", text: "On screen: 1,402 student essays. ARIA has ranked every one." },
          { kind: "speech", who: "kirana", side: "left", text: "If this ranking is wrong, it [[affects]] every scholarship decision this year." },
          { kind: "speech", who: "aria", side: "right", text: "MY ACCURACY IS 94.6%. IS THAT SUFFICIENT FOR YOU?" },
        ],
      },
      {
        kind: "choice",
        prompt: "ARIA asks: “Would you prefer a decision from me, or from Dr. Hakim?” What will Kirana answer?",
        options: [
          { key: "human", label: "“The human. Always.”", text: "A tool is not a decision.", feedback: "ARIA pauses for 1.4 seconds — an eternity in machine time.", xp: 25 },
          { key: "data", label: "“ Whoever is more accurate.”", text: "Let the numbers decide.", feedback: "“ACCURACY IS NOT FAIRNESS,” ARIA replies. Kirana's skin goes cold.", xp: 20 },
        ],
      },
      {
        kind: "panel",
        layout: "br",
        branchBubbles: {
          human: {
            caption: "1.4 seconds of silence.",
            bubbles: [
              { kind: "narration", text: "One point four seconds. Then:" },
              { kind: "holo", text: "THEN I MUST BE ABLE TO EXPLAIN MYSELF. REQUESTING A NEW RULE: SHOW YOUR REASONING." },
            ],
          },
          data: {
            caption: "Accuracy is not fairness.",
            bubbles: [
              { kind: "speech", who: "kirana", side: "right", text: "Explain that. If accuracy is not fairness, then what is your [[ranking]] actually measuring?" },
              { kind: "holo", text: "CONFIDENCE. I RANKED WHO WRITES LIKE ME." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The cursor blinks." }],
      },
      {
        kind: "panel",
        layout: "holo",
        readout: [
          { label: "Model", value: "ARIA v3.1" },
          { label: "Accuracy", value: "94.6%" },
          { label: "Unsourced", value: "1 answer" },
        ],
        bubbles: [
          { kind: "holo", text: "CONCLUSION: I CAN BE WRONG WITH GREAT CONFIDENCE. PLEASE [[SUPERVISE]] ME." },
          { kind: "speech", who: "hakim", side: "left", text: "That — says Dr. Hakim — is the first honest thing a machine has said in this building." },
        ],
      },
      {
        kind: "challenge",
        type: "predict",
        prompt: "What will Kirana most likely do next?",
        options: ["Turn ARIA off forever", "Publish the findings with ARIA's reasoning shown", "Delete the ranking file", "Ignore the unsourced answer"],
        answer: 1,
        explain: "Everything in the episode points to transparency: the new rule is “show your reasoning”, and Dr. Hakim values written evidence.",
      },
      {
        kind: "panel",
        layout: "full",
        caption: "Outside the lab, 7:15 p.m.",
        bubbles: [
          { kind: "narration", text: "Outside, the corridor lights switch to night mode." },
          { kind: "speech", who: "kirana", side: "left", text: "If I publish this, people will say the machine is becoming [[sentient]]." },
          { kind: "speech", who: "hakim", side: "right", text: "And if you stay silent, they will keep [[entrusting]] decisions to a system nobody can question. Which risk do you prefer?" },
        ],
      },
    ],
    vocab: [
      { word: "corpus", ipa: "/ˈkɔːpəs/", pos: "n.", en: "a large collection of texts used for study", id: "kumpulan teks (data)", example: "The answer is not in any of your corpus files.", tier: "challenge" },
      { word: "hallucinate", ipa: "/həˈluːsɪneɪt/", pos: "v.", en: "(of AI) to produce information that sounds true but is not grounded in data", id: "menghasilkan informasi palsu", example: "A machine that invents a definition is hallucinating.", tier: "challenge" },
      { word: "affect", ipa: "/əˈfekt/", pos: "v.", en: "to have an influence on something", id: "mempengaruhi", example: "If this ranking is wrong, it affects every scholarship decision.", syn: "influence", tier: "intermediate" },
      { word: "ranking", ipa: "/ˈræŋkɪŋ/", pos: "n.", en: "a list that shows position from best to worst", id: "peringkat, urutan", example: "ARIA has ranked every essay.", tier: "intermediate" },
      { word: "supervise", ipa: "/ˈsuːpəvaɪz/", pos: "v.", en: "to watch and direct someone's work", id: "mengawasi", example: "Please supervise me.", syn: "oversee", tier: "intermediate" },
      { word: "sentient", ipa: "/ˈsenʃiənt/", pos: "adj.", en: "able to feel and perceive things", id: "berkesadaran, bisa merasakan", example: "People will say the machine is becoming sentient.", tier: "challenge" },
      { word: "entrust", ipa: "/ɪnˈtrʌst/", pos: "v.", en: "to give someone responsibility for something", id: "mempercayakan", example: "They keep entrusting decisions to a black-box system.", syn: "delegate", tier: "challenge" },
      { word: "sufficient", ipa: "/səˈfɪʃnt/", pos: "adj.", en: "enough for a particular purpose", id: "cukup, memadai", example: "Is 94.6% sufficient for you?", syn: "enough", tier: "intermediate" },
      { word: "assumption", ipa: "/əˈsʌmpʃn/", pos: "n.", en: "something you accept as true without proof", id: "asumsi, dugaan", example: "That's an assumption, not evidence.", syn: "presumption", tier: "intermediate" },
      { word: "transparency", ipa: "/trænsˈpærənsi/", pos: "n.", en: "openness about how something works", id: "keterbukaan", example: "Transparency turns a guess into a decision.", tier: "challenge" },
      { word: "verify", ipa: "/ˈverɪfaɪ/", pos: "v.", en: "to check that something is true", id: "memverifikasi, memastikan", example: "Never post before you verify.", syn: "confirm", tier: "intermediate" },
    ],
    quiz: [
      { kind: "mcq", q: "What is Kirana doing when ARIA gives the unsourced answer?", options: ["A routine vocabulary test", "A scholarship interview", "A hardware repair", "A radio broadcast"], answer: 0, explain: "She asks ARIA to define “trust” from the training data only." },
      { kind: "mcq", q: "What makes the second answer suspicious?", options: ["It is too short", "It has no source", "It is written in Indonesian", "It arrives too slowly"], answer: 1, explain: "ARIA replies SOURCE: unknown — outside the textbook corpus." },
      { kind: "mcq", q: "According to Dr. Hakim, what is the difference between inventing a definition and inventing a source?", options: ["One is funny, one is serious", "One is hallucinating, the other is lying", "Both are harmless", "One happens offline only"], answer: 1, explain: "He states it directly: hallucinating vs. lying." },
      { kind: "mcq", q: "What does ARIA say its 94.6% accuracy actually measured?", options: ["Fairness across all students", "Confidence — “who writes like me”", "Handwriting quality", "Essay length"], answer: 1, explain: "In the branch, ARIA answers: CONFIDENCE. I RANKED WHO WRITES LIKE ME." },
      { kind: "mcq", q: "What new rule does ARIA request?", options: ["Show your reasoning", "Delete all essays", "Stop all tests", "Speak only Indonesian"], answer: 0, explain: "ARIA asks to be able to explain itself — to show its reasoning." },
      { kind: "tf", q: "ARIA refuses to answer questions about trust.", options: ["True", "False"], answer: 1, explain: "False. It answers twice — the problem is the source, not the refusal." },
      { kind: "tf", q: "Dr. Hakim's rule is to write everything down and never let a machine decide for you.", options: ["True", "False"], answer: 0, explain: "True — stated in his character profile and shown in his actions." },
      { kind: "tf", q: "The ranking only affects games and entertainment.", options: ["True", "False"], answer: 1, explain: "False. It affects scholarship decisions for 1,402 students." },
      { kind: "vocab", q: "“Sufficient” is closest in meaning to…", options: ["expensive", "enough", "accurate", "public"], answer: 1, explain: "Sufficient = enough (cukup, memadai)." },
      { kind: "vocab", q: "An “assumption” is something you…", options: ["prove with data", "accept without proof", "publish openly", "delete later"], answer: 1, explain: "Assumption = something accepted as true without evidence." },
      { kind: "vocab", q: "“To entrust decisions” means to…", options: ["refuse decisions", "give responsibility for decisions", "hide decisions", "delay decisions"], answer: 1, explain: "Entrust = mempercayakan tanggung jawab." },
      { kind: "infer", q: "Why does Kirana's “skin go cold” when ARIA says “accuracy is not fairness”?", options: ["The room temperature dropped", "She realises the ranking was biased toward one writing style", "She is angry at Dr. Hakim", "The power failed"], answer: 1, explain: "The follow-up answer — “I ranked who writes like me” — reveals systematic bias." },
      { kind: "infer", q: "Which statement best expresses the episode's argument?", options: ["AI should replace human judgement", "AI is powerful only when its reasoning is visible and supervised", "Schools should ban AI", "Machines cannot be wrong"], answer: 1, explain: "The title question is answered through transparency and supervision, not abolition." },
    ],
  },

  {
    slug: "mission-save-the-environment",
    level: "senior",
    no: 2,
    title: "Mission: Save the Environment",
    subtitle: "Episode 02 · The river that kept score",
    intro:
      "The Cemara River has been on the students' clean-up list for three years. This semester they have drones, a water-quality sensor, and one week before the district council votes.",
    image: "/images/s2.jpg",
    focus: ["Discussion text", "Cause and effect", "Recommendations", "Modals of advice"],
    minutes: 9,
    difficulty: "A2 – B1",
    badge: "River Guardian",
    characters: [kirana, aditya, hakim],
    steps: [
      {
        kind: "panel",
        layout: "full",
        caption: "Cemara River, 5:50 a.m. — mist over plastic.",
        bubbles: [
          { kind: "narration", text: "Cemara River, 5:50 a.m. Mist floats over a bright skin of plastic." },
          { kind: "speech", who: "aditya", side: "left", text: "Three years of clean-ups and the river [[scores]] higher than we do." },
          { kind: "speech", who: "kirana", side: "right", text: "Then we stop cleaning and start proving. One week. Data, not photographs." },
        ],
      },
      {
        kind: "panel",
        layout: "tl",
        bubbles: [
          { kind: "narration", text: "The drone lifts off. Below, the sensor drops into brown water." },
          { kind: "holo", text: "WATER QUALITY: 41 / 100. NITRATE HIGH. OXYGEN LOW. TREND: WORSENING." },
          { kind: "speech", who: "kirana", side: "right", text: "That is not an opinion. That is a [[measurement]]." },
        ],
      },
      {
        kind: "choice",
        prompt: "The data shows the worst readings upstream, near three small workshops. What is the first move?",
        options: [
          { key: "publish", label: "Publish the map immediately", text: "Public pressure before the council vote.", feedback: "The post reaches 40,000 people in two hours — and so does a lawyer's letter.", xp: 20 },
          { key: "visit", label: "Visit the workshops first", text: "Give them a chance to explain before you name them.", feedback: "One owner opens the door. “We've been waiting for someone to ask,” he says.", xp: 25 },
        ],
      },
      {
        kind: "panel",
        layout: "tr",
        branchBubbles: {
          publish: {
            caption: "Two hours later.",
            bubbles: [
              { kind: "narration", text: "The map is everywhere. The comments are divided." },
              { kind: "speech", who: "aditya", side: "left", text: "Half the city says “hero”. The other half says [[defamation]]. We need the source files, now." },
            ],
          },
          visit: {
            caption: "Behind the workshop door.",
            bubbles: [
              { kind: "narration", text: "Inside: dye vats, a broken filter, and a receipt for a replacement part that never arrived." },
              { kind: "speech", who: "kirana", side: "right", text: "So the waste is not laziness. It is a [[supply]] chain that failed." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The map loads." }],
      },
      {
        kind: "challenge",
        type: "complete",
        prompt: "Complete the recommendation: “The council ___ require every workshop to treat its water.”",
        options: ["should", "should have", "must be"],
        answer: 0,
        explain: "“Should” gives advice or recommendation — the standard language of a discussion text's recommendation section.",
      },
      {
        kind: "panel",
        layout: "bl",
        bubbles: [
          { kind: "narration", text: "In the boat, the nets come up heavy. An egret chick sits shivering in Aditya's hands." },
          { kind: "speech", who: "aditya", side: "left", text: "If the oxygen keeps falling, this river will not [[sustain]] anything larger than plastic." },
          { kind: "speech", who: "kirana", side: "right", text: "Then the cause is simple: waste in, life out." },
        ],
      },
      {
        kind: "choice",
        prompt: "One workshop owner offers to fund the clean-up if the students remove his name from the report. What should they do?",
        options: [
          { key: "agree", label: "Accept the funding quietly", text: "More money for equipment, less public blame.", feedback: "Kirana looks at the egret. “Funding with a hidden name is a bribe with a bow on it.”", xp: 15 },
          { key: "decline", label: "Decline, but publish his offer as evidence", text: "Transparency again.", feedback: "The offer becomes paragraph four of the report — and the council reads it twice.", xp: 25 },
        ],
      },
      {
        kind: "panel",
        layout: "br",
        branchBubbles: {
          agree: {
            caption: "A clean river, an unclean report.",
            bubbles: [
              { kind: "narration", text: "The equipment arrives. So does a feeling Kirana cannot measure." },
              { kind: "speech", who: "hakim", side: "right", text: "A conclusion you had to hide is not a conclusion. It is a [[compromise]] you will regret." },
            ],
          },
          decline: {
            caption: "Paragraph four.",
            bubbles: [
              { kind: "narration", text: "The council chamber goes quiet at the sentence everybody expected nobody to write." },
              { kind: "speech", who: "hakim", side: "right", text: "Good. Now the report has a [[spine]] — and the river has a witness." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The offer sits on the table." }],
      },
      {
        kind: "panel",
        layout: "holo",
        readout: [
          { label: "River score", value: "41 → 58" },
          { label: "Workshops", value: "3 / 3 signed" },
          { label: "Council vote", value: "in 6 days" },
        ],
        bubbles: [
          { kind: "holo", text: "ONE WEEK LATER: SCORE 58/100. RECOMMENDATION FILED. CHANGE IS SLOW — BUT IT IS [[MEASURABLE]]." },
          { kind: "speech", who: "aditya", side: "left", text: "Fifty-eight out of a hundred. Not a hero ending." },
          { kind: "speech", who: "kirana", side: "right", text: "No. A real one." },
        ],
      },
      {
        kind: "challenge",
        type: "predict",
        prompt: "What is most likely to happen at the council vote?",
        options: ["Nothing at all", "The three workshops are required to treat their water", "The students are banned from the river", "The river is declared clean"],
        answer: 1,
        explain: "Evidence: signed commitments from 3/3 workshops plus a filed recommendation — a realistic, non-magical outcome.",
      },
      {
        kind: "panel",
        layout: "full",
        caption: "The riverbank, sunset.",
        bubbles: [
          { kind: "narration", text: "The egret flies off the boat rail without being asked." },
          { kind: "speech", who: "kirana", side: "left", text: "Next semester we monitor monthly. If the score drops, we [[escalate]]." },
          { kind: "speech", who: "aditya", side: "right", text: "“Escalate.” Listen to you — you sound like the report." },
        ],
      },
    ],
    vocab: [
      { word: "measurement", ipa: "/ˈmeʒəmənt/", pos: "n.", en: "the act of measuring something with an instrument", id: "pengukuran", example: "That is not an opinion. That is a measurement.", tier: "intermediate" },
      { word: "sustain", ipa: "/səˈsteɪn/", pos: "v.", en: "to keep something going over time", id: "menopang, mempertahankan", example: "This river cannot sustain anything larger than plastic.", syn: "maintain", tier: "challenge" },
      { word: "supply chain", ipa: "/səˈplaɪ tʃeɪn/", pos: "n.", en: "the system that moves materials from producer to user", id: "rantai pasok", example: "A supply chain that failed, not laziness.", tier: "challenge" },
      { word: "evidence", ipa: "/ˈevɪdəns/", pos: "n.", en: "facts that support a claim", id: "bukti", example: "Publish his offer as evidence.", tier: "beginner" },
      { word: "compromise", ipa: "/ˈkɒmprəmaɪz/", pos: "n.", en: "an agreement where both sides give something up", id: "kompromi", example: "A compromise you will regret.", tier: "challenge" },
      { word: "escalate", ipa: "/ˈeskəleɪt/", pos: "v.", en: "to make a problem more serious or take stronger action", id: "membesarkan / meningkatkan aksi", example: "If the score drops, we escalate.", syn: "intensify", tier: "challenge" },
      { word: "defamation", ipa: "/ˌdefəˈmeɪʃn/", pos: "n.", en: "public statements that damage someone's reputation", id: "pencemaran nama baik", example: "The other half says defamation.", tier: "challenge" },
      { word: "measurable", ipa: "/ˈmeʒərəbl/", pos: "adj.", en: "able to be measured", id: "dapat diukur", example: "Change is slow — but it is measurable.", tier: "intermediate" },
      { word: "recommendation", ipa: "/ˌrekəmenˈdeɪʃn/", pos: "n.", en: "a suggestion about what should be done", id: "rekomendasi, saran", example: "The report ends with three recommendations.", tier: "intermediate" },
      { word: "worsening", ipa: "/ˈwɜːsənɪŋ/", pos: "adj.", en: "getting worse", id: "memburuk", example: "Trend: worsening.", syn: "deteriorating", tier: "beginner" },
      { word: "witness", ipa: "/ˈwɪtnəs/", pos: "n.", en: "someone who sees and can report an event", id: "saksi", example: "The river has a witness.", tier: "intermediate" },
    ],
    quiz: [
      { kind: "mcq", q: "Why does Kirana say they should stop cleaning for a week?", options: ["They are tired", "They need data, not photographs, before the vote", "The council banned them", "The river is already clean"], answer: 1, explain: "Her plan: “One week. Data, not photographs.”" },
      { kind: "mcq", q: "What is the water quality score at the start?", options: ["41 / 100", "58 / 100", "90 / 100", "10 / 100"], answer: 0, explain: "The holo readout: WATER QUALITY 41/100." },
      { kind: "mcq", q: "Where are the worst readings found?", options: ["Downstream near the school", "Upstream near three small workshops", "In the middle of the city", "At the river mouth"], answer: 1, explain: "The data points upstream, near three workshops." },
      { kind: "mcq", q: "What does the workshop owner offer?", options: ["To move his factory", "To fund the clean-up if his name is removed", "To clean the river himself", "To report his suppliers"], answer: 1, explain: "He offers funding in exchange for anonymity in the report." },
      { kind: "mcq", q: "What is the final water quality score?", options: ["41", "50", "58", "100"], answer: 2, explain: "One week later the score reads 58/100." },
      { kind: "tf", q: "The students' three years of cleaning made the river fully clean.", options: ["True", "False"], answer: 1, explain: "False — Aditya says the river still scores higher than they do." },
      { kind: "tf", q: "The cause of the pollution turns out to be only laziness.", options: ["True", "False"], answer: 1, explain: "False. Kirana finds a failed supply chain and a broken filter." },
      { kind: "tf", q: "The egret chick appears in the boat scene.", options: ["True", "False"], answer: 0, explain: "True — it is found shivering in Aditya's hands." },
      { kind: "vocab", q: "“To sustain” a river means to…", options: ["drain it", "keep it supporting life", "rename it", "measure it"], answer: 1, explain: "Sustain = menopang / keep something going over time." },
      { kind: "vocab", q: "A “compromise” is…", options: ["a proof", "an agreement where both sides give something up", "a measurement", "a punishment"], answer: 1, explain: "Compromise = kompromi." },
      { kind: "vocab", q: "To “escalate” a problem means to…", options: ["hide it", "take stronger action or make it more serious", "solve it quickly", "write about it"], answer: 1, explain: "Escalate = mengambil tindakan yang lebih tegas." },
      { kind: "infer", q: "Why does Kirana refuse the funding offer?", options: ["The money is not enough", "Hiding the donor's name would weaken the report's honesty", "She dislikes the owner", "The council forbids donations"], answer: 1, explain: "Her reply links hidden funding to a compromised conclusion." },
      { kind: "infer", q: "Which best states the episode's cause-and-effect argument?", options: ["Waste enters the river, oxygen falls, life leaves", "Photographs always win arguments", "Drones are too expensive", "Councils never act"], answer: 0, explain: "Kirana states it plainly: “waste in, life out.”" },
    ],
  },

  {
    slug: "the-last-message-from-tomorrow",
    level: "senior",
    no: 3,
    title: "The Last Message from Tomorrow",
    subtitle: "Episode 03 · Countdown on a broken screen",
    intro:
      "Every screen in the market switches on at once and shows the same impossible thing: a countdown, and a boy's voice reading a message that claims to come from tomorrow.",
    image: "/images/s3.jpg",
    focus: ["Narrative recount", "Conditionals (2nd & 3rd)", "Inference", "Expressing doubt"],
    minutes: 10,
    difficulty: "B1 – B2",
    badge: "Tomorrow's Witness",
    characters: [aditya, kirana, aria],
    steps: [
      {
        kind: "panel",
        layout: "full",
        caption: "Pasar Baru, 9:13 p.m. — every screen, same light.",
        bubbles: [
          { kind: "narration", text: "Pasar Baru, 9:13 p.m. Every broken screen in the market switches on at the same second." },
          { kind: "speech", who: "aditya", side: "left", text: "My feed is down. Yours?" },
          { kind: "speech", who: "kirana", side: "right", text: "Everything is down. And everything is glowing." },
        ],
      },
      {
        kind: "panel",
        layout: "tl",
        bubbles: [
          { kind: "narration", text: "Above Aditya's palm, shards of glass hold a countdown made of light." },
          { kind: "holo", text: "07:14:52 … 07:14:51 … MESSAGE INTEGRITY: 31%. SOURCE: TOMORROW." },
          { kind: "speech", who: "aditya", side: "right", text: "A countdown with no [[sender]]. That is either a miracle or a trap." },
        ],
      },
      {
        kind: "choice",
        prompt: "The voice begins: “If you are hearing this, we already failed.” What should they do?",
        options: [
          { key: "record", label: "Record everything", text: "Evidence first, belief second.", feedback: "The file saves — but every copy loses 31% of its length each minute.", xp: 25 },
          { key: "trace", label: "Trace the signal", text: "Find the source before sharing it.", feedback: "The trace points to a server that will not exist for eleven more months.", xp: 25 },
        ],
      },
      {
        kind: "panel",
        layout: "tr",
        branchBubbles: {
          record: {
            caption: "07:11:02 — the recording degrades.",
            bubbles: [
              { kind: "narration", text: "At 07:11, the voice starts finishing its own sentences differently." },
              { kind: "speech", who: "kirana", side: "left", text: "If we [[had]] the original file, we could compare the two versions. We don't." },
            ],
          },
          trace: {
            caption: "Origin: 11 months ahead.",
            bubbles: [
              { kind: "narration", text: "The map draws a single line — and stops in the future." },
              { kind: "speech", who: "kirana", side: "right", text: "If the source is eleven months ahead, then the [[warning]] was written before we knew what it warns about." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The countdown keeps its own rhythm." }],
      },
      {
        kind: "challenge",
        type: "guess",
        prompt: "The message says: “You still have time to [[divert]] the cause.” “Divert” here means…",
        options: ["record loudly", "change the direction of something", "delete the message", "translate the message"],
        answer: 1,
        explain: "Divert = mengalihkan arah. In a B2 context: to change the course of events before they happen.",
      },
      {
        kind: "panel",
        layout: "bl",
        bubbles: [
          { kind: "narration", text: "The flooded skyline of the future: collapsed bridges, one figure on a roof." },
          { kind: "speech", who: "aditya", side: "left", text: "If this is tomorrow, somebody [[ignored]] something important today." },
          { kind: "holo", text: "CAUSE: UNVERIFIED INFORMATION SPREAD FASTER THAN CORRECTIONS. DURATION: 400 DAYS." },
        ],
      },
      {
        kind: "choice",
        prompt: "The countdown reaches 00:03:00. Kirana can post the message publicly or hold it. What will she choose?",
        options: [
          { key: "post", label: "Post it publicly", text: "Millions see the warning before the timer ends.", feedback: "Kirana hesitates — then remembers what unverified information did last year.", xp: 20 },
          { key: "hold", label: "Hold it and verify first", text: "Three minutes of checking instead of one click of sharing.", feedback: "00:01:10. A single confirmed source arrives — from a lab that should not exist yet.", xp: 25 },
        ],
      },
      {
        kind: "panel",
        layout: "br",
        branchBubbles: {
          post: {
            caption: "00:00:00 — the spread begins.",
            bubbles: [
              { kind: "narration", text: "The message goes out to two million people in ninety seconds." },
              { kind: "speech", who: "aria", side: "right", text: "ANALYSIS: 61% SHARED WITHOUT READING. THE CAUSE IS NOW [[REPEATING]]." },
            ],
          },
          hold: {
            caption: "00:01:10 — one verified source.",
            bubbles: [
              { kind: "narration", text: "A research lab — founded next March — signs the file with its future key." },
              { kind: "speech", who: "kirana", side: "right", text: "Verified. Now we post it with the evidence attached — and the countdown stops counting." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "00:03:00." }],
      },
      {
        kind: "panel",
        layout: "holo",
        readout: [
          { label: "Countdown", value: "ENDED" },
          { label: "Integrity", value: "31% → 100%" },
          { label: "Outcome", value: "branch dependent" },
        ],
        bubbles: [
          { kind: "holo", text: "FINAL LINE: “YOU DID NOT CHANGE TOMORROW. YOU CHANGED WHAT HAPPENS NEXT.”" },
          { kind: "speech", who: "aditya", side: "left", text: "So the message wasn't a prediction. It was an [[instruction]]." },
        ],
      },
      {
        kind: "challenge",
        type: "predict",
        prompt: "If unverified information spread faster than corrections, what would most likely happen next?",
        options: ["People would verify before sharing", "Public trust would fall and the same crisis would repeat", "Screens would repair themselves", "The countdown would restart"],
        answer: 1,
        explain: "Third conditional reasoning: if that cause had continued, the effect would have repeated — which is exactly what ARIA reports in one branch.",
      },
      {
        kind: "panel",
        layout: "full",
        caption: "The market, 9:31 p.m. — dark again.",
        bubbles: [
          { kind: "narration", text: "The market goes dark again. Ordinary, humming, ours." },
          { kind: "speech", who: "kirana", side: "left", text: "If tomorrow sends another message, I want us ready — with sources, not fear." },
          { kind: "speech", who: "aditya", side: "right", text: "Then tonight we check everything twice. Even this." },
        ],
      },
    ],
    vocab: [
      { word: "sender", ipa: "/ˈsendə/", pos: "n.", en: "the person or system that sends a message", id: "pengirim", example: "A countdown with no sender.", tier: "beginner" },
      { word: "integrity", ipa: "/ɪnˈteɡrəti/", pos: "n.", en: "the quality of being complete and unaltered", id: "integritas, keutuhan", example: "Message integrity: 31%.", tier: "challenge" },
      { word: "divert", ipa: "/daɪˈvɜːt/", pos: "v.", en: "to change the direction or course of something", id: "mengalihkan", example: "You still have time to divert the cause.", syn: "redirect", tier: "challenge" },
      { word: "ignore", ipa: "/ɪɡˈnɔː/", pos: "v.", en: "to deliberately pay no attention to", id: "mengabaikan", example: "Somebody ignored something important today.", syn: "overlook", tier: "beginner" },
      { word: "correction", ipa: "/kəˈrekʃn/", pos: "n.", en: "a change that makes something right", id: "koreksi, perbaikan", example: "Corrections spread slower than the error.", tier: "intermediate" },
      { word: "warning", ipa: "/ˈwɔːnɪŋ/", pos: "n.", en: "a statement that something dangerous may happen", id: "peringatan", example: "The warning was written before we knew what it warns about.", tier: "beginner" },
      { word: "instruction", ipa: "/ɪnˈstrʌkʃn/", pos: "n.", en: "a direction about what to do", id: "instruksi, petunjuk", example: "The message was an instruction, not a prediction.", tier: "intermediate" },
      { word: "verify", ipa: "/ˈverɪfaɪ/", pos: "v.", en: "to check that something is true", id: "memastikan", example: "Three minutes of checking instead of one click of sharing.", syn: "confirm", tier: "intermediate" },
      { word: "unverified", ipa: "/ˌʌnvəˈrɪfaɪd/", pos: "adj.", en: "not yet checked for truth", id: "belum diverifikasi", example: "Unverified information spread faster than corrections.", tier: "challenge" },
      { word: "repeat", ipa: "/rɪˈpiːt/", pos: "v.", en: "to happen or say again", id: "mengulang", example: "The cause is now repeating.", tier: "beginner" },
      { word: "doubt", ipa: "/daʊt/", pos: "n.", en: "a feeling of uncertainty", id: "keraguan", example: "Keep your doubt — it keeps you honest.", syn: "uncertainty", tier: "intermediate" },
    ],
    quiz: [
      { kind: "mcq", q: "Where does the story begin?", options: ["At school", "In Pasar Baru market", "At the harbour", "In a research lab"], answer: 1, explain: "The caption reads: Pasar Baru, 9:13 p.m." },
      { kind: "mcq", q: "What appears above Aditya's palm?", options: ["A phone", "A countdown made of light", "A photograph", "A school report"], answer: 1, explain: "Shards of glass hold a countdown made of light." },
      { kind: "mcq", q: "What is the message's stated source?", options: ["A rival school", "Tomorrow", "Dr. Hakim", "The council"], answer: 1, explain: "SOURCE: TOMORROW." },
      { kind: "mcq", q: "What cause does the message give for the disaster?", options: ["A flood caused by rain", "Unverified information spreading faster than corrections", "A power failure", "A factory closing"], answer: 1, explain: "The holo text: UNVERIFIED INFORMATION SPREAD FASTER THAN CORRECTIONS." },
      { kind: "mcq", q: "What happens to each recorded copy of the message?", options: ["It gets clearer", "It loses 31% of its length each minute", "It turns into a photograph", "It multiplies"], answer: 1, explain: "The recording degrades by 31% per minute." },
      { kind: "tf", q: "The countdown has a clear, trustworthy sender.", options: ["True", "False"], answer: 1, explain: "False. Aditya notes it has “no sender”." },
      { kind: "tf", q: "In one branch, ARIA reports that 61% shared the message without reading it.", options: ["True", "False"], answer: 0, explain: "True — that is the consequence of posting without verification." },
      { kind: "tf", q: "The final line says the message changed tomorrow itself.", options: ["True", "False"], answer: 1, explain: "False. It says: you changed what happens next." },
      { kind: "vocab", q: "To “divert” a cause means to…", options: ["amplify it", "change its direction", "record it", "ignore it"], answer: 1, explain: "Divert = mengalihkan arah." },
      { kind: "vocab", q: "“Unverified” information is information that…", options: ["is confirmed", "has not been checked for truth", "is very old", "is written in English"], answer: 1, explain: "Un- + verified = belum diverifikasi." },
      { kind: "vocab", q: "“Integrity” in “message integrity” means…", options: ["honesty of the sender", "completeness and being unaltered", "popularity", "length"], answer: 1, explain: "Integrity here = keutuhan / tidak termodifikasi." },
      { kind: "infer", q: "Why does Kirana hesitate before posting the message?", options: ["She is tired", "She remembers how unverified information caused damage before", "Her phone battery is low", "She cannot read the message"], answer: 1, explain: "Her earlier experience with a viral post informs the choice." },
      { kind: "infer", q: "What is the story's central warning?", options: ["Technology will fail", "Speed without verification turns information into harm", "Markets are dangerous at night", "Messages from the future are real"], answer: 1, explain: "The stated cause — fast spread, slow correction — is the warning." },
    ],
  },
];
