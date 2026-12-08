import type { Episode } from "./types";

/* ============================================================
   JUNIOR HIGH SCHOOL (GRADES 7–9) — English A1–A2
   Recurring cast: Nadia Putri, Bagas Wicaksono, Ms. Sari
   ============================================================ */

const nadia = {
  id: "nadia",
  name: "Nadia Putri",
  role: "Grade 8B · Protagonist",
  traits: ["Curious", "Brave", "Loves drawing"],
  bio: "Nadia notices everything. She keeps a blue notebook full of sketches and unfinished English sentences. When something small looks strange, she simply cannot walk away.",
  expressions: ["Wait a minute…", "I have a bad feeling about this.", "Let's check it out!"],
};

const bagas = {
  id: "bagas",
  name: "Bagas Wicaksono",
  role: "Grade 8B · Best friend",
  traits: ["Funny", "Loyal", "Always hungry"],
  bio: "Bagas claims he is afraid of ghosts, but he never lets Nadia go anywhere alone. He learns English best through jokes and song lyrics.",
  expressions: ["You're kidding, right?", "I'm right behind you.", "That makes no sense."],
};

const sari = {
  id: "sari",
  name: "Ms. Sari",
  role: "English teacher",
  traits: ["Patient", "Secretive", "Loves puzzles"],
  bio: "Ms. Sari believes students remember words they discover themselves, so she hides English clues around the school instead of writing them on the board.",
  expressions: ["Take your time.", "Good instinct.", "What makes you say that?"],
};

export const juniorEpisodes: Episode[] = [
  {
    slug: "the-mystery-of-the-lost-notebook",
    level: "junior",
    no: 1,
    title: "The Mystery of the Lost Notebook",
    subtitle: "Episode 01 · A trail of glowing ink",
    intro:
      "Friday afternoon, 4:45 p.m. Nadia's sturdy blue notebook disappears from her desk — and a thin line of glowing ink leads out of the classroom. Someone, or something, wants her to follow it.",
    image: "/images/j1.jpg",
    focus: ["Simple Present", "Simple Past", "Wh- questions", "Descriptions"],
    minutes: 7,
    difficulty: "A1 – A2",
    badge: "Ink Trail Tracker",
    characters: [nadia, bagas, sari],
    steps: [
      {
        kind: "panel",
        layout: "full",
        caption: "Friday, 4:45 p.m. — the last class of the week.",
        bubbles: [
          { kind: "narration", text: "Friday, 4:45 p.m. The classroom is empty… almost." },
          {
            kind: "speech",
            who: "nadia",
            side: "left",
            text: "Ms. Sari, my [[sturdy]] blue notebook is gone. I left it on this desk at lunch!",
          },
        ],
      },
      {
        kind: "panel",
        layout: "tl",
        bubbles: [
          {
            kind: "narration",
            text: "On the empty desk, one corner of paper still glows.",
          },
          {
            kind: "speech",
            who: "bagas",
            side: "right",
            text: "Relax. A notebook does not [[vanish]]. Somebody took it… or it wants to be found.",
          },
        ],
      },
      {
        kind: "choice",
        prompt:
          "A single drop of cyan ink slides under the classroom door. What will Nadia do?",
        options: [
          {
            key: "follow",
            label: "Follow the ink",
            text: "Chase the glowing trail down the corridor.",
            feedback: "The trail runs fast — and it does not go to the office.",
            xp: 15,
          },
          {
            key: "ask",
            label: "Ask Ms. Sari first",
            text: "Show her the empty desk before running anywhere.",
            feedback: "Ms. Sari hides a smile. \"Interesting,\" she says. \"Then you should hurry.\"",
            xp: 15,
          },
        ],
      },
      {
        kind: "panel",
        layout: "tr",
        branchBubbles: {
          follow: {
            caption: "The trail ends at the school library.",
            bubbles: [
              {
                kind: "narration",
                text: "The trail ends at the school library. The door is open a little.",
              },
              {
                kind: "speech",
                who: "bagas",
                side: "right",
                text: "Nobody is here. This place gives me the creeps.",
              },
            ],
          },
          ask: {
            caption: "Ms. Sari checks the locker list.",
            bubbles: [
              {
                kind: "narration",
                text: "Ms. Sari checks the locker list. Then she looks at the door.",
              },
              {
                kind: "speech",
                who: "sari",
                side: "left",
                text: "Locker 14. Go now — before the trail goes [[cold]].",
              },
            ],
          },
        },
        bubbles: [
          {
            kind: "narration",
            text: "The trail ends at the school library. The door is open a little.",
          },
        ],
      },
      {
        kind: "challenge",
        type: "guess",
        prompt: "Bagas says, \"This place gives me the creeps.\" What does the creeps mean?",
        options: [
          "a very happy feeling",
          "a nervous, scared feeling",
          "a strong hunger",
          "a loud argument",
        ],
        answer: 1,
        explain:
          "\"Give me the creeps\" is an everyday expression: something makes you feel nervous and scared.",
      },
      {
        kind: "panel",
        layout: "bl",
        bubbles: [
          {
            kind: "narration",
            text: "Behind the shelf, Nadia finds a page torn from her own notebook.",
          },
          {
            kind: "speech",
            who: "nadia",
            side: "left",
            text: "A [[clue]]! Listen — I will [[whisper]] it: \"Locker 14, before sunset.\"",
          },
        ],
      },
      {
        kind: "choice",
        prompt: "The note says: “Locker 14 — before sunset.” What will they do?",
        options: [
          {
            key: "alone",
            label: "Run to locker 14 alone",
            text: "Fast, but nobody knows where Nadia is.",
            feedback: "The corridor is dark. Nadia hears footsteps behind her…",
            xp: 15,
          },
          {
            key: "together",
            label: "Wait and go together",
            text: "Two students are safer than one.",
            feedback: "Bagas grabs a flashlight. \"Together. Always.\"",
            xp: 20,
          },
        ],
      },
      {
        kind: "panel",
        layout: "br",
        branchBubbles: {
          alone: {
            caption: "Locker 14 — alone.",
            bubbles: [
              { kind: "narration", text: "Locker 14 opens with a soft click." },
              {
                kind: "speech",
                who: "nadia",
                side: "right",
                text: "Hello? Is anybody there? I am [[nervous]], but I am opening it.",
              },
            ],
          },
          together: {
            caption: "Locker 14 — together.",
            bubbles: [
              { kind: "narration", text: "Two flashlights. One locker. Click." },
              {
                kind: "speech",
                who: "bagas",
                side: "right",
                text: "If something jumps out, I will scream first. Deal?",
              },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "Locker 14 opens with a soft click." }],
      },
      {
        kind: "panel",
        layout: "holo",
        readout: [
          { label: "Locker", value: "14 / OPEN" },
          { label: "Found", value: "1 notebook" },
          { label: "Puzzle", value: "6 of 6 clues" },
        ],
        bubbles: [
          {
            kind: "holo",
            text: "CONGRATULATIONS, DETECTIVES. The notebook never [[reveal]]ed itself to anyone who walked alone.",
          },
          {
            kind: "speech",
            who: "sari",
            side: "left",
            text: "This was my [[ancient]] trick: a scavenger hunt. Every clue was written in English.",
          },
        ],
      },
      {
        kind: "challenge",
        type: "complete",
        prompt: "Complete Ms. Sari's line: “You have ___ every clue on the list.”",
        options: ["followed", "follow", "following"],
        answer: 0,
        explain:
          "After “have” we use the past participle: have followed. Well done — you have [[evidence]] now!",
      },
      {
        kind: "panel",
        layout: "full",
        caption: "The entrance of the school, sunset.",
        bubbles: [
          {
            kind: "narration",
            text: "At the school [[entrance]], the sun goes down behind the gate.",
          },
          {
            kind: "speech",
            who: "bagas",
            side: "right",
            text: "So the notebook was a game the whole time? Next time, warn me.",
          },
          {
            kind: "speech",
            who: "nadia",
            side: "left",
            text: "Next time we make our own puzzle. In English. Are you [[curious]]?",
          },
        ],
      },
    ],
    vocab: [
      { word: "sturdy", ipa: "/ˈstɜːdi/", pos: "adj.", en: "strong and well made", id: "kuat, kokoh", example: "My sturdy blue notebook survives every school day.", tier: "intermediate" },
      { word: "vanish", ipa: "/ˈvænɪʃ/", pos: "v.", en: "to disappear suddenly", id: "menghilang", example: "A notebook does not vanish by itself.", syn: "disappear", tier: "intermediate" },
      { word: "clue", ipa: "/kluː/", pos: "n.", en: "a piece of information that helps you solve a mystery", id: "petunjuk", example: "Nadia finds a clue torn from her notebook.", tier: "beginner" },
      { word: "whisper", ipa: "/ˈwɪspə/", pos: "v.", en: "to speak very quietly", id: "berbisik", example: "Nadia whispers the message to Bagas.", syn: "murmur", tier: "intermediate" },
      { word: "cold", ipa: "/kəʊld/", pos: "adj.", en: "(of a trail) no longer fresh or easy to follow", id: "dingin / sudah dingin (jejak)", example: "Before the trail goes cold, go to locker 14.", tier: "challenge" },
      { word: "nervous", ipa: "/ˈnɜːvəs/", pos: "adj.", en: "worried or a little afraid", id: "gugup, gementar", example: "I am nervous, but I am opening it.", syn: "anxious", tier: "beginner" },
      { word: "reveal", ipa: "/rɪˈviːl/", pos: "v.", en: "to show something that was hidden", id: "mengungkapkan", example: "The notebook revealed nothing to anyone who walked alone.", syn: "uncover", tier: "challenge" },
      { word: "ancient", ipa: "/ˈeɪnʃənt/", pos: "adj.", en: "very old, from a long time ago", id: "kuno, purba", example: "Ms. Sari loves her ancient trick.", syn: "old", tier: "beginner" },
      { word: "entrance", ipa: "/ˈentrəns/", pos: "n.", en: "a door or way into a place", id: "gerbang, pintu masuk", example: "They wait at the school entrance.", syn: "entry", tier: "beginner" },
      { word: "curious", ipa: "/ˈkjʊəriəs/", pos: "adj.", en: "wanting to know or learn something", id: "ingin tahu, penasaran", example: "Are you curious about the next puzzle?", syn: "interested", tier: "beginner" },
      { word: "evidence", ipa: "/ˈevɪdəns/", pos: "n.", en: "facts that show something is true", id: "bukti", example: "The glowing ink is evidence.", tier: "challenge" },
    ],
    quiz: [
      { kind: "mcq", q: "Where does Nadia leave her notebook at lunchtime?", options: ["On her desk in classroom 8B", "In locker 14", "In the school library", "At the school entrance"], answer: 0, explain: "She says: “I left it on this desk at lunch.”" },
      { kind: "mcq", q: "What leads Nadia and Bagas out of the classroom?", options: ["A teacher's voice", "A drop of glowing cyan ink", "A ringing bell", "A message on a phone"], answer: 1, explain: "A single drop of cyan ink slides under the door." },
      { kind: "mcq", q: "What does the final note in the library say?", options: ["“Meet me at the gate.”", "“Locker 14, before sunset.”", "“Do not follow me.”", "“The notebook is a lie.”"], answer: 1, explain: "Nadia whispers: “Locker 14, before sunset.”" },
      { kind: "mcq", q: "Who organised the scavenger hunt?", options: ["Bagas", "The school principal", "Ms. Sari", "A student from grade 9"], answer: 2, explain: "Ms. Sari says: “This was my ancient trick: a scavenger hunt.”" },
      { kind: "mcq", q: "Why were all the clues written in English?", options: ["Because the printer was broken", "So the students would practise English", "Because English is the school rule", "To keep the teachers busy"], answer: 1, explain: "Ms. Sari explains: “Every clue was written in English.”" },
      { kind: "tf", q: "The notebook was stolen by another student.", options: ["True", "False"], answer: 1, explain: "False. It was hidden on purpose as part of Ms. Sari's hunt." },
      { kind: "tf", q: "Bagas goes to locker 14 with Nadia when they wait together.", options: ["True", "False"], answer: 0, explain: "True. Bagas grabs a flashlight and says “Together. Always.”" },
      { kind: "tf", q: "The story happens on Monday morning.", options: ["True", "False"], answer: 1, explain: "False. It happens on Friday afternoon at 4:45 p.m." },
      { kind: "vocab", q: "In the story, “sturdy” means…", options: ["weak and thin", "strong and well made", "very expensive", "brightly coloured"], answer: 1, explain: "Sturdy = strong and well made (kokoh)." },
      { kind: "vocab", q: "“Before the trail goes cold” means…", options: ["before it gets dark", "before it becomes hard to follow", "before the weather changes", "before the school closes"], answer: 1, explain: "A “cold” trail is one that is no longer fresh or easy to follow." },
      { kind: "vocab", q: "“Curious” is closest in meaning to…", options: ["angry", "wanting to know something", "tired", "careful"], answer: 1, explain: "Curious = ingin tahu / penasaran." },
      { kind: "infer", q: "Why does Ms. Sari hide a smile when Nadia reports the empty desk?", options: ["She thinks Nadia is joking", "She already knows about the hunt she planned", "She lost the notebook herself", "She is laughing at Bagas"], answer: 1, explain: "Her reaction shows she set the whole thing up and is enjoying it." },
      { kind: "infer", q: "What is the main message of the story?", options: ["English is a difficult subject", "Learning is more powerful when you discover things yourself", "Lockers are not safe", "Notebooks should stay at home"], answer: 1, explain: "Ms. Sari believes students remember words they discover themselves." },
    ],
  },

  {
    slug: "the-missing-school-cat",
    level: "junior",
    no: 2,
    title: "The Missing School Cat",
    subtitle: "Episode 02 · One orange shadow",
    intro:
      "Kuning, the orange school cat, has slept behind the library for six years — until the morning he is not there. Nadia and Bagas follow muddy paw prints into a part of the school nobody uses.",
    image: "/images/j2.jpg",
    focus: ["Present Continuous", "Simple Past", "Can / Could", "Asking for help"],
    minutes: 7,
    difficulty: "A1 – A2",
    badge: "Cat Tracker",
    characters: [nadia, bagas, sari],
    steps: [
      {
        kind: "panel",
        layout: "full",
        caption: "Monday, 6:50 a.m. — the courtyard is still wet from the night rain.",
        bubbles: [
          { kind: "narration", text: "Monday, 6:50 a.m. The courtyard is still wet from the night rain." },
          { kind: "speech", who: "nadia", side: "left", text: "Kuning is not here. He is always here at this time." },
          { kind: "speech", who: "bagas", side: "right", text: "Maybe he is sleeping somewhere warm. Cats do that." },
        ],
      },
      {
        kind: "panel",
        layout: "tl",
        bubbles: [
          { kind: "narration", text: "A small orange shape sits on the roof edge — but it is only a plastic bag." },
          { kind: "speech", who: "bagas", side: "right", text: "I am not saying I miss him. I am saying the courtyard looks weird." },
        ],
      },
      {
        kind: "choice",
        prompt: "Muddy paw prints cross the courtyard and stop at the garden. What will they do?",
        options: [
          { key: "follow", label: "Follow the prints", text: "Into the wet garden behind the science room.", feedback: "The prints are fresh — someone passed here only minutes ago.", xp: 15 },
          { key: "report", label: "Report to the librarian first", text: "Mr. Darto knows every corner of the school.", feedback: "Mr. Darto checks his list. “The janitor's shed,” he says. “Go together.”", xp: 15 },
        ],
      },
      {
        kind: "panel",
        layout: "tr",
        branchBubbles: {
          follow: {
            caption: "The garden behind the science room.",
            bubbles: [
              { kind: "narration", text: "The garden is dark. A flashlight cuts through the mist." },
              { kind: "speech", who: "nadia", side: "right", text: "Look! The prints go under the fence. He did not [[run]] away — somebody carried him." },
            ],
          },
          report: {
            caption: "The library counter.",
            bubbles: [
              { kind: "narration", text: "Mr. Darto writes one word on a card: SHED." },
              { kind: "speech", who: "bagas", side: "right", text: "A shed. Great. Nothing scary ever happens in a shed." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The prints lead into the wet garden." }],
      },
      {
        kind: "challenge",
        type: "predict",
        prompt: "The paw prints stop at the janitor's shed. What do you predict is inside?",
        options: ["A new student", "The missing cat and someone taking care of him", "An empty room", "A science experiment"],
        answer: 1,
        explain: "Good readers use clues: fresh prints + food bowl missing = the cat is nearby, and someone is feeding him.",
      },
      {
        kind: "panel",
        layout: "bl",
        bubbles: [
          { kind: "narration", text: "In the corner: a wooden crate, a blanket, and two glowing amber eyes." },
          { kind: "speech", who: "nadia", side: "left", text: "Kuning! You are [[hungry]], aren't you? We have been looking for you all morning." },
        ],
      },
      {
        kind: "choice",
        prompt: "Behind the crate, Nadia finds a small bag of medicine and a note. What should they do?",
        options: [
          { key: "hide", label: "Say nothing to anyone", text: "Maybe the cat will be taken away.", feedback: "Nadia's hand shakes. Hiding this feels wrong…", xp: 10 },
          { key: "tell", label: "Show Ms. Sari and the librarian", text: "The truth usually helps more than silence.", feedback: "Ms. Sari reads the note aloud. “Someone in this school needs our help too.”", xp: 20 },
        ],
      },
      {
        kind: "panel",
        layout: "br",
        branchBubbles: {
          hide: {
            caption: "A secret kept quietly.",
            bubbles: [
              { kind: "narration", text: "Nadia puts the note back. That night she cannot sleep." },
              { kind: "speech", who: "nadia", side: "right", text: "A secret [[evidence]] of somebody's kindness… and I am hiding it. Is that right?" },
            ],
          },
          tell: {
            caption: "The truth, in daylight.",
            bubbles: [
              { kind: "narration", text: "The note is passed from hand to hand across the staff room." },
              { kind: "speech", who: "sari", side: "right", text: "“Please do not worry. I feed him every morning.” — signed, a student who was [[nervous]] to ask." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "A folded note lies under the crate." }],
      },
      {
        kind: "panel",
        layout: "holo",
        readout: [
          { label: "Missing", value: "1 cat" },
          { label: "Found", value: "Kuning / alive" },
          { label: "Notes", value: "1 unsigned" },
        ],
        bubbles: [
          { kind: "holo", text: "CASE FILE 02 — STATUS: SOLVED. The cat was never lost. He was [[rescued]]." },
          { kind: "speech", who: "bagas", side: "left", text: "So we spent Monday chasing a cat that was being looked after better than we were." },
        ],
      },
      {
        kind: "panel",
        layout: "full",
        caption: "The courtyard, the next morning.",
        bubbles: [
          { kind: "narration", text: "The next morning, Kuning is back in his usual place, purring." },
          { kind: "speech", who: "nadia", side: "left", text: "Okay. Mystery two is closed. But I am [[curious]] who signed the note." },
          { kind: "speech", who: "bagas", side: "right", text: "Mystery three, then. But first — breakfast. I am [[starving]]." },
        ],
      },
    ],
    vocab: [
      { word: "courtyard", ipa: "/ˈkɔːtjaːd/", pos: "n.", en: "an open area surrounded by buildings", id: "halaman sekolah", example: "Kuning always sleeps in the courtyard.", tier: "beginner" },
      { word: "prints", ipa: "/prɪnts/", pos: "n.", en: "marks left by feet or paws", id: "jejak, bekas kaki", example: "Muddy paw prints cross the courtyard.", tier: "beginner" },
      { word: "run away", ipa: "/rʌn əˈweɪ/", pos: "phr. v.", en: "to leave a place in order to escape", id: "kabur, lari", example: "He did not run away — somebody carried him.", tier: "beginner" },
      { word: "hungry", ipa: "/ˈhʌŋɡri/", pos: "adj.", en: "needing food", id: "lapar", example: "You are hungry, aren't you?", syn: "famished", tier: "beginner" },
      { word: "evidence", ipa: "/ˈevɪdəns/", pos: "n.", en: "facts that show something is true", id: "bukti", example: "The note is evidence of somebody's kindness.", tier: "challenge" },
      { word: "nervous", ipa: "/ˈnɜːvəs/", pos: "adj.", en: "worried or a little afraid", id: "gugup", example: "A student who was nervous to ask for help.", tier: "beginner" },
      { word: "rescue", ipa: "/ˈreskjuː/", pos: "v.", en: "to save someone or something from danger", id: "menyelamatkan", example: "The cat was rescued by a student.", syn: "save", tier: "intermediate" },
      { word: "starving", ipa: "/ˈstɑːvɪŋ/", pos: "adj.", en: "very hungry", id: "sangat lapar", example: "I am starving — where is breakfast?", syn: "very hungry", tier: "beginner" },
      { word: "curious", ipa: "/ˈkjʊəriəs/", pos: "adj.", en: "wanting to know something", id: "penasaran", example: "I am curious who signed the note.", tier: "beginner" },
      { word: "forecast", ipa: "/ˈfɔːkɑːst/", pos: "n.", en: "a report about what the weather will be", id: "ramalan cuaca", example: "The forecast said heavy rain all night.", tier: "intermediate" },
    ],
    quiz: [
      { kind: "mcq", q: "What time do Nadia and Bagas first notice the cat is missing?", options: ["6:50 a.m.", "4:45 p.m.", "12:00 noon", "9:00 p.m."], answer: 0, explain: "The narration says: Monday, 6:50 a.m." },
      { kind: "mcq", q: "What do they find crossing the courtyard?", options: ["A broken window", "Muddy paw prints", "A bicycle", "A torn bag"], answer: 1, explain: "Muddy paw prints cross the courtyard and stop at the garden." },
      { kind: "mcq", q: "Where is the cat finally found?", options: ["On the school roof", "Behind the library", "In the janitor's shed", "In the science room"], answer: 2, explain: "The prints lead to the janitor's shed, where Kuning is on a blanket." },
      { kind: "mcq", q: "What else do they find beside the cat?", options: ["A bag of medicine and a note", "A new school bag", "A flashlight", "An English textbook"], answer: 0, explain: "Behind the crate there is a small bag of medicine and a note." },
      { kind: "mcq", q: "What does the note say?", options: ["“I took the cat.”", "“Please do not worry. I feed him every morning.”", "“The cat is dangerous.”", "“Meet me at the gate.”"], answer: 1, explain: "Ms. Sari reads the unsigned note aloud." },
      { kind: "tf", q: "Kuning has slept behind the library for six years.", options: ["True", "False"], answer: 0, explain: "True — he is part of the school's daily life." },
      { kind: "tf", q: "Somebody stole the cat to sell it.", options: ["True", "False"], answer: 1, explain: "False. A student was quietly feeding and caring for him." },
      { kind: "tf", q: "The story ends with the cat back in his usual place.", options: ["True", "False"], answer: 0, explain: "True. The final panel shows him purring in the courtyard." },
      { kind: "vocab", q: "“Courtyard” means…", options: ["a roof", "an open area surrounded by buildings", "a library", "a canteen"], answer: 1, explain: "Courtyard = halaman sekolah, the open area between buildings." },
      { kind: "vocab", q: "If you are “starving”, you are…", options: ["very tired", "very hungry", "very cold", "very angry"], answer: 1, explain: "Starving = sangat lapar." },
      { kind: "vocab", q: "“To rescue” something means to…", options: ["hide it", "save it from danger", "buy it", "photograph it"], answer: 1, explain: "Rescue = menyelamatkan." },
      { kind: "infer", q: "Why does Nadia feel uncomfortable hiding the note?", options: ["She cannot read it", "She realises someone was doing a kind act and deserves thanks", "She is afraid of Mr. Darto", "She wants to keep the cat herself"], answer: 1, explain: "Her line shows she understands the note hides kindness, not guilt." },
      { kind: "infer", q: "What can readers learn from this episode?", options: ["Cats are dangerous at night", "Small acts of kindness often happen quietly around us", "Schools should ban animals", "Notes should never be read"], answer: 1, explain: "The whole episode is built on an unseen, quiet act of care." },
    ],
  },

  {
    slug: "a-journey-to-the-future",
    level: "junior",
    no: 3,
    title: "A Journey to the Future",
    subtitle: "Episode 03 · The door between lockers",
    intro:
      "A humming circle of light opens between two lockers. One step later, Nadia and Bagas are standing in the year 2057 — where their school has become something they do not recognise.",
    image: "/images/j3.jpg",
    focus: ["Future with 'will'", "Imperatives", "There is / There are", "Opinions"],
    minutes: 8,
    difficulty: "A1 – A2",
    badge: "Time Traveller",
    characters: [nadia, bagas, sari],
    steps: [
      {
        kind: "panel",
        layout: "full",
        caption: "Wednesday, between lessons — a sound like a school bell made of glass.",
        bubbles: [
          { kind: "narration", text: "Wednesday, between lessons. A sound like a school bell made of glass." },
          { kind: "speech", who: "nadia", side: "left", text: "Do you hear that? The lockers are [[humming]]." },
          { kind: "speech", who: "bagas", side: "right", text: "Lockers do not hum. Buildings hum. This one is broken." },
        ],
      },
      {
        kind: "panel",
        layout: "tl",
        bubbles: [
          { kind: "narration", text: "Between locker 12 and locker 13, a circle of cyan light opens." },
          { kind: "speech", who: "nadia", side: "right", text: "That is not broken. That is a [[door]]. And it is closing." },
        ],
      },
      {
        kind: "choice",
        prompt: "The circle of light begins to shrink. What will they do?",
        options: [
          { key: "jump", label: "Jump through together", text: "One step. Now or never.", feedback: "The hallway folds like paper — and opens onto a city in the sky.", xp: 20 },
          { key: "photo", label: "Take a photo first", text: "Proof beats a wild story.", feedback: "The camera shows only static. The light waits… politely.", xp: 15 },
        ],
      },
      {
        kind: "panel",
        layout: "tr",
        branchBubbles: {
          jump: {
            caption: "The year 2057.",
            bubbles: [
              { kind: "narration", text: "Glass towers. Sky bridges. Small bright lights moving between them." },
              { kind: "speech", who: "bagas", side: "right", text: "Where is our school? [[There is]] nothing here but towers!" },
            ],
          },
          photo: {
            caption: "Proof, unfortunately.",
            bubbles: [
              { kind: "narration", text: "The photo comes out black. The light shrinks another centimetre." },
              { kind: "speech", who: "nadia", side: "left", text: "No proof, no story. Fine — [[Jump]]. One, two, three!" },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The light waits." }],
      },
      {
        kind: "challenge",
        type: "complete",
        prompt: "Complete the guide's sentence: “Welcome to 2057. You ___ the future.”",
        options: ["will enter", "entered", "entering"],
        answer: 0,
        explain: "For a decision made at this moment we use will: you will enter the future.",
      },
      {
        kind: "panel",
        layout: "bl",
        bubbles: [
          { kind: "narration", text: "A holographic classroom floats where the library used to be." },
          { kind: "speech", who: "nadia", side: "left", text: "Look! [[There are]] screens everywhere, and nobody writes on paper." },
          { kind: "speech", who: "bagas", side: "right", text: "Cool. But where did all the students go?" },
        ],
      },
      {
        kind: "choice",
        prompt: "A holographic teacher appears. She asks: “Why did you come?” What will they answer?",
        options: [
          { key: "truth", label: "Tell the truth", text: "“We came through a door between lockers.”", feedback: "She does not laugh. “Then you are exactly on time,” she says.", xp: 20 },
          { key: "joke", label: "Make a joke", text: "“We are the new teachers.”", feedback: "“Jokes are free in 2057,” she smiles. “Truth is expensive.”", xp: 15 },
        ],
      },
      {
        kind: "panel",
        layout: "br",
        branchBubbles: {
          truth: {
            caption: "Exactly on time.",
            bubbles: [
              { kind: "narration", text: "She moves aside. Behind her: a wall of names." },
              { kind: "speech", who: "sari", side: "right", text: "One of these names is your teacher — [[Ms. Sari]], student number 001 of this school." },
            ],
          },
          joke: {
            caption: "Truth is expensive.",
            bubbles: [
              { kind: "narration", text: "The screens flicker. A name appears: SARI, A. — CLASS OF 2031." },
              { kind: "speech", who: "bagas", side: "right", text: "Wait… Ms. Sari studied here? Then this is [[our]] school after all." },
            ],
          },
        },
        bubbles: [{ kind: "narration", text: "The teacher glows a little brighter." }],
      },
      {
        kind: "panel",
        layout: "holo",
        readout: [
          { label: "Year", value: "2057" },
          { label: "School", value: "SMP Negeri / rebuilt" },
          { label: "Return", value: "3 minutes" },
        ],
        bubbles: [
          { kind: "holo", text: "WARNING: the door will close in 03:00. Please state one thing you [[improve]] about your school." },
          { kind: "speech", who: "nadia", side: "left", text: "I would make English a real adventure — stories, missions, choices." },
        ],
      },
      {
        kind: "challenge",
        type: "predict",
        prompt: "The door is closing. What do you think happens when Nadia and Bagas return?",
        options: ["Nothing changes and they forget everything", "They bring one idea from 2057 back to their own school", "They stay in 2057 forever", "Ms. Sari is angry with them"],
        answer: 1,
        explain: "Clue: the guide asks them to name one thing they would improve — that idea will travel back with them.",
      },
      {
        kind: "panel",
        layout: "full",
        caption: "The hallway, 10:02 a.m.",
        bubbles: [
          { kind: "narration", text: "The hallway. 10:02 a.m. The lockers are silent again." },
          { kind: "speech", who: "bagas", side: "right", text: "Nobody will believe us." },
          { kind: "speech", who: "nadia", side: "left", text: "Then we will show them. [[Start]] with one page in English — and keep going." },
        ],
      },
    ],
    vocab: [
      { word: "humming", ipa: "/ˈhʌmɪŋ/", pos: "v.", en: "making a low continuous sound", id: "berdengung", example: "The lockers are humming.", tier: "intermediate" },
      { word: "door", ipa: "/dɔː/", pos: "n.", en: "a movable barrier that opens and closes", id: "pintu", example: "A circle of light opens into a door.", tier: "beginner" },
      { word: "there is / there are", ipa: "/ðeər ɪz / ðeər ɑː/", pos: "expr.", en: "used to say that something exists", id: "ada", example: "There are screens everywhere.", tier: "beginner" },
      { word: "improve", ipa: "/ɪmˈpruːv/", pos: "v.", en: "to make something better", id: "memperbaiki, meningkatkan", example: "Name one thing you improve about your school.", syn: "better", tier: "intermediate" },
      { word: "tower", ipa: "/ˈtaʊə/", pos: "n.", en: "a very tall building", id: "menara, gedung tinggi", example: "Glass towers rise above the old school.", tier: "beginner" },
      { word: "hologram", ipa: "/ˈhɒləɡræm/", pos: "n.", en: "a 3D image made of light", id: "hologram, gambar tiga dimensi", example: "A holographic teacher appears in the classroom.", tier: "challenge" },
      { word: "opinion", ipa: "/əˈpɪnjən/", pos: "n.", en: "what you think about something", id: "pendapat, opini", example: "In your opinion, what should school be like?", tier: "intermediate" },
      { word: "ancient", ipa: "/ˈeɪnʃənt/", pos: "adj.", en: "very old", id: "kuno", example: "In 2057, paper looks ancient.", tier: "beginner" },
      { word: "entrance", ipa: "/ˈentrəns/", pos: "n.", en: "the way into a place", id: "pintu masuk", example: "The entrance to the future is between two lockers.", tier: "beginner" },
      { word: "curious", ipa: "/ˈkjʊəriəs/", pos: "adj.", en: "wanting to know more", id: "ingin tahu", example: "Stay curious — that is how discoveries begin.", tier: "beginner" },
    ],
    quiz: [
      { kind: "mcq", q: "Where does the circle of light open?", options: ["In the school library", "Between two lockers", "Behind the gym", "At the school entrance"], answer: 1, explain: "It opens between locker 12 and locker 13." },
      { kind: "mcq", q: "What year do Nadia and Bagas travel to?", options: ["2031", "2045", "2057", "2100"], answer: 2, explain: "The holo screen reads: YEAR 2057." },
      { kind: "mcq", q: "What is unusual about the future classroom?", options: ["There are no students", "There are screens everywhere and nobody writes on paper", "The teacher is a robot from the past", "It is underwater"], answer: 1, explain: "Nadia says: “There are screens everywhere, and nobody writes on paper.”" },
      { kind: "mcq", q: "What does the holographic guide ask them to do?", options: ["Sing a song", "State one thing they would improve about their school", "Give their phone numbers", "Draw a map"], answer: 1, explain: "The holo message asks for one improvement idea before the door closes." },
      { kind: "mcq", q: "How much time do they have before the door closes?", options: ["30 seconds", "3 minutes", "3 hours", "3 days"], answer: 1, explain: "The readout says: RETURN — 3 MINUTES." },
      { kind: "tf", q: "Bagas believes lockers can hum.", options: ["True", "False"], answer: 1, explain: "False. He says lockers do not hum — buildings do." },
      { kind: "tf", q: "The camera photo shows the light clearly.", options: ["True", "False"], answer: 1, explain: "False. The photo comes out black." },
      { kind: "tf", q: "Ms. Sari appears on the wall of names as student number 001.", options: ["True", "False"], answer: 0, explain: "True — she is connected to the school's very first class of the future." },
      { kind: "vocab", q: "“Humming” describes a sound that is…", options: ["very loud and sharp", "low and continuous", "completely silent", "like broken glass"], answer: 1, explain: "Hum = a low continuous sound (berdengung)." },
      { kind: "vocab", q: "“There are screens everywhere” means…", options: ["screens are hard to find", "screens exist in many places", "screens are broken", "screens are forbidden"], answer: 1, explain: "There are = ada (used to say something exists)." },
      { kind: "vocab", q: "To “improve” your school means to…", options: ["make it smaller", "make it better", "close it", "move it"], answer: 1, explain: "Improve = memperbaiki / membuat lebih baik." },
      { kind: "infer", q: "Why does the guide say “you are exactly on time”?", options: ["They are late for class", "Their visit was expected and has a purpose", "The guide is joking", "The door always closes at that moment"], answer: 1, explain: "The phrase suggests their arrival is part of a plan." },
      { kind: "infer", q: "What is the episode suggesting about the future of their school?", options: ["Technology will replace everything, including curiosity", "Ideas and English skills travel across time", "The school will be closed", "Students will stop learning"], answer: 1, explain: "Nadia's improvement idea — learning English through adventure — is what she carries home." },
    ],
  },
];
