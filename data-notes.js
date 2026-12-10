// SWAYAM Exam Prep - Handy Revision Notes (Units 1-4 + Last-Minute Memory Sheet)
// Written in simple, beginner-friendly English with point-wise flowcharts

window.SWAYAM_NOTES = {
  howToUse: [
    "Read the bold topic headings first, then revise comparison tables and examples.",
    "Practice explaining each topic out loud in 3 to 5 simple sentences without looking.",
    "Follow the exam formulas: define the term first, write clear points, add one real example, and end with a 1-line conclusion."
  ],
  formulas: {
    m5: "Definition + 3-4 clear explained points + 1 simple example + 1-line conclusion (~150-200 words).",
    m6: "Short intro + 5-6 explained points + 1 comparison or example + 1-line conclusion (~200-250 words).",
    m8: "Organized headings + deep explanation + school/text comparison + real examples + honest strengths & limits (~300-350 words)."
  },
  units: {
    "unit-1": {
      id: "unit-1",
      number: "Unit 1",
      shortTitle: "Genesis & History of IKS",
      title: "Unit 1: Genesis and History of IKS",
      subtitle: "From Harappan cities and India's geography to monsoon trade, cyclic time, and the long timeline of Indian knowledge.",
      readTime: "7 min fast revision",
      chips: ["Harappan 3 Phases", "Geography & Coasts", "Monsoon & Trade", "Yuga Time", "History Timeline"],
      answerAnchor: "In any analytical Unit 1 answer, follow this chain: Environment -> Practical Human Needs -> Observation & Testing -> Crafts & Institutions -> Trade Exchange & Continuity. Always mention real examples like Harappan drainage, monsoon farming, and sea navigation.",
      topics: [
        {
          id: "u1-what-is-iks",
          kicker: "Topic 1.1 | Core Meaning",
          title: "What is Indian Knowledge Systems (IKS)?",
          lead: "IKS means the long-standing mix of science, art, philosophy, ethics, and everyday life skills built in India over thousands of years.",
          flowchart: {
            caption: "How IKS Connects Different Parts of Life",
            branches: [
              {
                color: "navy",
                title: "Knowledge of Nature & Science",
                steps: ["Math & Astronomy", "Medicine (Ayurveda)", "Water & Farming"]
              },
              {
                color: "amber",
                title: "Practical Crafts & Society",
                steps: ["Tools & Metalwork", "Languages & Grammar", "Towns & Governance"]
              },
              {
                color: "coral",
                title: "Inner Growth & Values",
                steps: ["Philosophy & Logic", "Ethics & Right Action", "Self-Realization"]
              }
            ]
          },
          groups: [
            {
              heading: "Key Exam Points",
              pts: [
                "IKS covers all useful knowledge grown in the Indian subcontinent and passed down across generations.",
                "It includes study of nature, society, language, math, medicine, crafts, agriculture, rule/governance, and inner self-growth.",
                "Practical living and deep thinking grew side by side rather than staying separate."
              ]
            }
          ]
        },
        {
          id: "u1-harappa",
          kicker: "Topic 1.2 | Earliest Urban Roots",
          title: "Harappan Civilization: Phases and Evidence",
          lead: "India's earliest planned cities show strong engineering, measurement rules, and skilled crafts that survived even after large cities shrank.",
          flowchart: {
            caption: "Three Stages of Harappan Growth & Change",
            steps: [
              { color: "navy", text: "Early Harappan (~6000-2600 BCE): Farming villages, herding, early pottery" },
              { color: "amber", text: "Mature Harappan (~2600-1900 BCE): Planned cities, covered drains, standard bricks & weights" },
              { color: "coral", text: "Late Harappan (~1900-1500 BCE): Cities decline -> shift to villages, crafts & farming continue" }
            ]
          },
          table: {
            headers: ["Phase", "Broad Period", "Main Features"],
            rows: [
              ["Early Harappan", "c. 6000-2600 BCE", "Farming, taming animals, villages, early pottery, and specialized crafts."],
              ["Mature Harappan", "c. 2600-1900 BCE", "Big cities, straight grid streets, drainage, standard weights & bricks, metalwork, long-distance trade."],
              ["Late Harappan", "c. 1900-1500 BCE", "Decline of huge cities, move to smaller villages, local styles grow, craft skills continue."]
            ]
          },
          groups: [
            {
              heading: "Must-Remember Sites & Skills",
              pts: [
                "Key sites to quote in exams: Harappa, Mohenjo-daro, Dholavira (water reservoirs), and Lothal (dockyard & port).",
                "Proven technology: baked-brick drains, water tanks, bead-making, shell work, metallurgy, and uniform measuring weights."
              ]
            }
          ],
          callout: {
            title: "Exam Trap to Avoid",
            text: "City decline in the Late Harappan phase did NOT mean total destruction. Crafts, farming habits, and local communities kept going in new rural forms."
          }
        },
        {
          id: "u1-geography",
          kicker: "Topic 1.3 | Land & Water",
          title: "How India's Geography Shaped Knowledge",
          lead: "Mountains, river plains, plateaus, and sea coasts directly shaped where people lived, what they grew, and how they shared ideas.",
          flowchart: {
            caption: "Geography -> Local Needs -> Practical Knowledge",
            branches: [
              {
                color: "navy",
                title: "Himalayas & Passes",
                steps: ["Feed big rivers & block cold winds", "Khyber & Bolan passes", "Link India with Central & West Asia"]
              },
              {
                color: "amber",
                title: "Plains & Plateau",
                steps: ["Indo-Gangetic Plain: rich river silt", "Dense farming & big towns", "Deccan Plateau: regional farming & minerals"]
              },
              {
                color: "coral",
                title: "Long Coastlines",
                steps: ["Ports on West & East coasts", "Shipbuilding & star navigation", "Trade with West & Southeast Asia"]
              }
            ]
          },
          table: {
            headers: ["Geographical Region", "Contribution to Civilization & Knowledge"],
            rows: [
              ["Himalayas and Passes", "Origin of big rivers, shapes climate, gives trade & travel routes via Khyber and Bolan passes."],
              ["Indo-Gangetic Plain", "Rich soil (alluvium) and year-round rivers support steady farming, cities, and high population."],
              ["Peninsular India", "Deccan Plateau, Western & Eastern Ghats provide minerals, local crop styles, and coastal commerce."],
              ["Coastal Regions", "Active seaports and ship navigation connect India with West Asia and Southeast Asia."]
            ]
          }
        },
        {
          id: "u1-climate-trade",
          kicker: "Topic 1.4 | Seasons & Travel",
          title: "Climate, Agriculture, Transport and Trade",
          lead: "The annual monsoon wind cycle was the engine behind both Indian farming calendars and ancient ocean trade.",
          flowchart: {
            caption: "Monsoon Cycle Controls Both Land & Sea",
            steps: [
              { color: "navy", text: "Southwest Monsoon Winds arrive -> Rain fills soil, rivers, and tanks -> Farmers time sowing & harvest" },
              { color: "amber", text: "Steady Ocean Winds & Currents -> Sailors plan safe ship voyages across seas" },
              { color: "coral", text: "Roads + River Boats + Caravans + Ports -> Goods, crafts, and ideas travel across regions" }
            ]
          },
          groups: [
            {
              heading: "Farming & Trade Highlights",
              pts: [
                "Soil quality, local rain, flood cycles, and irrigation systems decided which crops worked best in each area.",
                "Internal and foreign trade used roads, animal caravans, river boats, and seaports.",
                "Merchants and sailors relied on practical science: reading wind changes, ocean currents, stars, and seasonal calendars."
              ]
            }
          ]
        },
        {
          id: "u1-cosmology",
          kicker: "Topic 1.5 | Concepts of Time",
          title: "Cosmology and Historical Time",
          lead: "Ancient Indian thinkers used huge repeating cycles for the universe, while also using straight-line timelines for kings and history.",
          flowchart: {
            caption: "The Four Yugas = One Mahayuga (4,320,000 Years)",
            steps: [
              { color: "navy", text: "1. Satya / Krita Yuga (Age of Truth)" },
              { color: "amber", text: "2. Treta Yuga -> 3. Dvapara Yuga" },
              { color: "coral", text: "4. Kali Yuga (Present cycle) -> Cycle repeats" }
            ]
          },
          groups: [
            {
              heading: "Cyclic vs Linear Time",
              pts: [
                "One Mahayuga adds up all four Yugas and is traditionally counted as 4,320,000 (4.32 million) years.",
                "Cosmic (universe) stories mostly use cyclic time that repeats again and again.",
                "At the same time, royal family lists (genealogies) and historical accounts use linear (straight-line) time sequences."
              ]
            }
          ]
        },
        {
          id: "u1-timeline",
          kicker: "Topic 1.6 | Long Journey",
          title: "Historical Evolution of IKS (Harappan to Modern)",
          lead: "Instead of staying frozen in the past, Indian knowledge kept growing across six broad historical phases.",
          flowchart: {
            caption: "Step-by-Step Timeline of Indian Knowledge",
            steps: [
              { color: "navy", text: "Harappan: Town planning, water & crafts -> Vedic: Oral hymns & early philosophy" },
              { color: "amber", text: "Upanishads: Deep inquiry into self & reality -> Classical: Grammar, logic, math, astronomy & medicine" },
              { color: "coral", text: "Medieval: Commentaries & cultural exchange -> Colonial Changes -> Modern Study & Revival" }
            ]
          },
          groups: [
            {
              heading: "What Changed in Each Phase",
              pts: [
                "Harappan & Vedic: Moved from planned material towns to sacred oral chanting and philosophical ideas.",
                "Upanishadic & Classical: Saw deep questioning of reality plus formal rules in grammar (Panini), logic, math, astronomy, and medicine.",
                "Medieval to Modern: Brought scholarly commentary writing, fresh exchanges with outside cultures, colonial disruptions, and modern academic revival."
              ]
            }
          ]
        }
      ]
    },

    "unit-2": {
      id: "unit-2",
      number: "Unit 2",
      shortTitle: "Nature, Philosophy & Epistemology",
      title: "Unit 2: Nature, Philosophy and Epistemology",
      subtitle: "Core Sanskrit terms, the 6 Pramanas (ways of knowing), 9 Indian philosophical schools, Nyaya 5-step logic, Vaisheshika categories, and ethics.",
      readTime: "8 min fast revision",
      chips: ["Para vs Apara Vidya", "6 Pramanas", "9 Darshanas", "Nyaya 5 Steps", "Vaisheshika 6+1", "Ethics"],
      answerAnchor: "For top marks in Unit 2: Define Pramana + give an everyday example + name which schools accept it + explain why critical checking (not blind belief) matters. Always compare at least TWO schools instead of just listing names.",
      topics: [
        {
          id: "u2-vocab",
          kicker: "Topic 2.1 | Key Words",
          title: "Essential Terms & Two Types of Knowledge",
          lead: "Before studying philosophy schools, remember these 7 easy Sanskrit words and the difference between Para Vidya and Apara Vidya.",
          flowchart: {
            caption: "Para Vidya vs Apara Vidya (Two Sides of Knowledge)",
            branches: [
              {
                color: "navy",
                title: "Para Vidya (Higher Knowledge)",
                steps: ["Realizing ultimate reality (Brahman)", "Direct inner self-understanding", "Leads toward Moksha (liberation)"]
              },
              {
                color: "amber",
                title: "Apara Vidya (Worldly Knowledge)",
                steps: ["Texts, grammar, arts & sciences", "Skills for life & society", "Essential base before deeper study"]
              }
            ]
          },
          table: {
            headers: ["Term", "Simple Meaning"],
            rows: [
              ["Darshana", "A philosophical viewpoint or way of seeing truth and reality."],
              ["Jnana / Gyan", "Knowledge or the act of knowing clearly."],
              ["Vidya", "Organized subject knowledge or a structured discipline."],
              ["Para Vidya", "Higher spiritual knowledge about ultimate reality / Brahman."],
              ["Apara Vidya", "Practical & book knowledge of texts, science, grammar, and daily life."],
              ["Pramana", "A valid, reliable method for getting true knowledge."],
              ["Moksha", "Liberation or freedom from suffering and ignorance."]
            ]
          }
        },
        {
          id: "u2-pramanas",
          kicker: "Topic 2.2 | Tools of Truth",
          title: "Six Major Pramanas (Ways of Valid Knowing)",
          lead: "Epistemology asks 'How do we know something is true?' Indian philosophy compares six main methods called Pramanas.",
          flowchart: {
            caption: "How We Prove Something Is True",
            branches: [
              {
                color: "navy",
                title: "Direct & Logical Ways",
                steps: ["1. Pratyaksha: See with senses (see a tree)", "2. Anumana: Logical reason (smoke -> fire)", "3. Upamana: Compare (new wild cow looks like home cow)"]
              },
              {
                color: "coral",
                title: "Word, Guess & Absence",
                steps: ["4. Shabda: Trusted teacher or text", "5. Arthapatti: Must-be-true guess (not eating by day yet fat -> eats at night)", "6. Anupalabdhi: Knowing absence (empty table = no pot here)"]
              }
            ]
          },
          table: {
            headers: ["Pramana", "Simple Meaning", "Easy Exam Example"],
            rows: [
              ["Pratyaksha", "Direct sensory observation", "Seeing a green tree with your own eyes."],
              ["Anumana", "Logical inference (reasoning)", "Seeing smoke on a hill and inferring fire."],
              ["Shabda", "Reliable verbal testimony", "Learning safely from a qualified teacher or trusted book."],
              ["Upamana", "Comparison / similarity", "Recognizing an unfamiliar wild ox because someone said it looks like a cow."],
              ["Arthapatti", "Presumption to solve a puzzle", "Assuming an unseen fact needed to explain known puzzling facts."],
              ["Anupalabdhi", "Non-perception / knowing absence", "Looking at an empty table in good light and knowing no pot is on it."]
            ]
          },
          callout: {
            title: "Important Exam Distinction",
            text: "Not every school accepts all six Pramanas! Charvaka accepts only Pratyaksha; Buddhists & Vaisheshika mainly use Pratyaksha and Anumana; Advaita Vedanta & Bhatta Mimamsa use all six."
          }
        },
        {
          id: "u2-schools",
          kicker: "Topic 2.3 | 9 Darshanas",
          title: "Schools of Indian Philosophy (6 + 3)",
          lead: "Indian philosophy divides into 6 Astika schools (accept Vedic authority) and 3 Nastika schools (reject Vedic authority).",
          flowchart: {
            caption: "Two Main Groups of Indian Philosophy",
            branches: [
              {
                color: "navy",
                title: "6 Orthodox (Astika) Schools",
                steps: ["Pairs: Nyaya + Vaisheshika (logic & matter)", "Pairs: Samkhya + Yoga (mind-matter & practice)", "Pairs: Mimamsa + Vedanta (Vedic action & Brahman)"]
              },
              {
                color: "amber",
                title: "3 Heterodox (Nastika) Schools",
                steps: ["Buddhist: Impermanence & perception/inference", "Jain: Nonviolence & many-sided truth", "Charvaka: Materialist, senses only"]
              }
            ]
          },
          table: {
            headers: ["School", "Core Focus in One Simple Line"],
            rows: [
              ["Nyaya", "Rules of clear logic, debate, valid knowledge (4 Pramanas), and inference."],
              ["Vaisheshika", "Six/seven categories of reality, substances, qualities, actions, and atoms."],
              ["Samkhya", "Splits reality into Purusha (pure awareness) and Prakriti (active nature/matter)."],
              ["Yoga", "Practical training, meditation, ethics, and self-control to calm the mind."],
              ["Mimamsa", "Careful rules for interpreting Vedic texts, duties (dharma), and rituals."],
              ["Vedanta", "Inquires into Brahman, Atman, world appearance, and liberation (different sub-schools)."],
              ["Buddhist Traditions", "Focuses on suffering, change (impermanence), cause-effect, perception, and inference."],
              ["Jain Traditions", "Anekantavada (many-sided truth), careful partial viewpoints, and strict nonviolence."],
              ["Charvaka", "Materialist view holding direct sensory perception as the main reliable proof."]
            ]
          }
        },
        {
          id: "u2-nyaya-vaisheshika",
          kicker: "Topic 2.4 | Step-by-Step Logic & Atoms",
          title: "Nyaya 5-Step Inference & Vaisheshika Categories",
          lead: "Nyaya gives a foolproof 5-step proof format, while Vaisheshika maps everything in the universe into clear categories.",
          flowchart: {
            caption: "Nyaya's Five-Step Proof (The Hill Has Fire)",
            steps: [
              { color: "navy", text: "1. Pratijna (Claim): 'The hill has fire.'" },
              { color: "navy", text: "2. Hetu (Reason): 'Because the hill has smoke.'" },
              { color: "amber", text: "3. Udaharana (Rule + Example): 'Wherever there is smoke, there is fire, just like in a kitchen.'" },
              { color: "amber", text: "4. Upanaya (Apply): 'This hill has that exact kind of smoke.'" },
              { color: "coral", text: "5. Nigamana (Conclusion): 'Therefore, the hill definitely has fire.'" }
            ]
          },
          groups: [
            {
              heading: "Vaisheshika's 6 Classical Categories (+1 Later)",
              pts: [
                "1. Dravya (Substance): Earth, water, fire, air, space, time, direction, self, and mind — the base of qualities and actions.",
                "2. Guna (Quality): Properties that live inside a substance, like color, weight, or taste (cannot act alone).",
                "3. Karma (Action/Motion): Physical movement or activity taking place inside a substance.",
                "4. Samanya (Generality): Shared group trait (e.g., 'cowness' shared by all cows).",
                "5. Vishesha (Particularity): What makes one eternal atom unique from another.",
                "6. Samavaya (Inherence): Permanent inseparable bond (e.g., cloth and its threads, or rose and its red color).",
                "+ 7. Abhava (Absence): Added by later Vaisheshika thinkers to explain non-existence (like no pot on a table)."
              ]
            }
          ]
        },
        {
          id: "u2-transmission",
          kicker: "Topic 2.5 | Verification & Doubt",
          title: "Knowledge Transmission, Doubt (Samsaya) & The Triangle",
          lead: "Indian scholars checked truth using texts, logic, and personal testing, using healthy doubt to improve ideas through debate.",
          flowchart: {
            caption: "The Knowledge Triangle (Three Legs of Learning)",
            branches: [
              { color: "navy", title: "1. Shruti (Testimony)", steps: ["Learn carefully from teachers & texts"] },
              { color: "amber", title: "2. Yukti (Reasoning)", steps: ["Test it with logic, debate & doubt"] },
              { color: "coral", title: "3. Anubhava (Experience)", steps: ["Verify it in real life & practice"] }
            ]
          },
          groups: [
            {
              heading: "How Knowledge Stayed Alive & Accurate",
              pts: [
                "Oral Mastery: Recitation, memory tricks, and close Guru-Shishya guidance preserved texts without printing.",
                "Panini's Ashtadhyayi: Famous model showing how huge grammar knowledge can be packed into short exact rules (sutras).",
                "Tika-parampara (Commentaries): Each new generation wrote explanations so old texts stayed meaningful.",
                "Vada-parampara (Fair Debate) & Samsaya (Doubt): Doubt is not bad — Nyaya treats healthy doubt as the starting spark for inquiry, argument, and solid proof."
              ]
            }
          ]
        },
        {
          id: "u2-ethics",
          kicker: "Topic 2.6 | Values in Action",
          title: "Ethics, Life Goals (Purusharthas) & Discipline",
          lead: "In IKS, smart thinking without good behavior is incomplete; knowledge must improve human conduct and reduce suffering.",
          flowchart: {
            caption: "Four Life Goals (Purusharthas) & Yoga Restraints",
            branches: [
              {
                color: "navy",
                title: "4 Purusharthas (Life Goals)",
                steps: ["Dharma: Ethical duty & fairness", "Artha: Honest wealth & living", "Kama: Joy & art within ethics", "Moksha: Inner freedom & peace"]
              },
              {
                color: "amber",
                title: "5 Yamas (Social Ethics)",
                steps: ["Ahimsa (nonviolence), Satya (truth)", "Asteya (non-stealing), Brahmacharya (moderation)", "Aparigraha (non-greed)"]
              },
              {
                color: "coral",
                title: "5 Niyamas (Self Discipline)",
                steps: ["Saucha (cleanliness), Santosha (contentment)", "Tapas (effort), Svadhyaya (self-study)", "Ishvara-pranidhana (devotion/humility)"]
              }
            ]
          },
          groups: [
            {
              heading: "Why Ethics Ties to Knowledge",
              pts: [
                "Truthful inquiry needs mental clarity, honesty, and freedom from greed or bias.",
                "Dharma keeps Artha (wealth) and Kama (desire) balanced so society stays fair while seeking Moksha."
              ]
            }
          ]
        }
      ]
    },

    "unit-3": {
      id: "unit-3",
      number: "Unit 3",
      shortTitle: "Sacred Texts & Traditions",
      title: "Unit 3: Sacred Texts and Knowledge Traditions",
      subtitle: "Shruti vs Smriti, Four Vedas & their 4 layers, Six Vedangas with a memory trick, Upanishads, Epics, Sutras, plus Buddhist & Jain canons.",
      readTime: "8 min fast revision",
      chips: ["Shruti vs Smriti", "4 Vedas & 4 Layers", "6 Vedangas", "Upanishads", "Epics & Sutras", "Tripitaka & Agamas"],
      answerAnchor: "When comparing Unit 3 texts, always break your answer into 3 points: (1) Type / Genre (hymns, inquiry, story, short rule), (2) Main Purpose (ritual, philosophy, moral life, social rules), and (3) How it was passed down (oral tradition vs written/commentary).",
      topics: [
        {
          id: "u3-shruti-smriti",
          kicker: "Topic 3.1 | Main Division",
          title: "Shruti vs Smriti Literature",
          lead: "Traditional Sanskrit texts split into two main shelves: Shruti (what sages originally 'heard') and Smriti (human-remembered guides explaining and applying it).",
          flowchart: {
            caption: "Two Categories of Sacred & Cultural Texts",
            branches: [
              {
                color: "navy",
                title: "Shruti ('What Was Heard')",
                steps: ["Seen as primary revealed sacred knowledge", "Includes the 4 Vedas & Upanishads", "Kept intact word-for-word by strict chanting"]
              },
              {
                color: "amber",
                title: "Smriti ('What Is Remembered')",
                steps: ["Composed by sages to explain & apply truth", "Includes Epics (Ramayana, Mahabharata), Puranas, Dharmashastras", "Can change or adapt over different times and communities"]
              }
            ]
          },
          table: {
            headers: ["Feature", "Shruti", "Smriti"],
            rows: [
              ["Meaning", "Traditionally seen as heard / revealed sacred truth.", "Traditionally remembered and composed by authors."],
              ["Role", "Foundational authority; philosophical & ritual base.", "Explains, teaches via stories, and gives social guidance."],
              ["Key Examples", "Rigveda, Yajurveda, Samaveda, Atharvaveda, Upanishads.", "Ramayana, Mahabharata, Puranas, Manusmriti, Sutras."]
            ]
          }
        },
        {
          id: "u3-vedas-layers",
          kicker: "Topic 3.2 | Vedic Core",
          title: "The Four Vedas and Their Four Layers",
          lead: "There are four Vedic collections, and each Veda grows from outer action/rituals toward inner philosophical questioning across four layers.",
          flowchart: {
            caption: "Four Layers Inside Vedic Literature (Outer Ritual -> Inner Inquiry)",
            steps: [
              { color: "navy", text: "1. Samhitas: Core hymns, prayers, and sacred chants" },
              { color: "navy", text: "2. Brahmanas: Prose rules explaining how to perform rituals" },
              { color: "amber", text: "3. Aranyakas: 'Forest texts' shifting focus to inner symbol meaning" },
              { color: "coral", text: "4. Upanishads: Philosophical inquiry into Self (Atman), Reality (Brahman) & Liberation" }
            ]
          },
          table: {
            headers: ["Veda", "Main Focus in Simple Words"],
            rows: [
              ["Rigveda", "Oldest collection of hymns praising nature/deities plus early creation questions."],
              ["Yajurveda", "Action formulas and step-by-step chants used during sacrificial ceremonies."],
              ["Samaveda", "Musical melodies (saman) setting Rigvedic verses to liturgical tunes."],
              ["Atharvaveda", "Practical hymns for healing, health protection, peace, and daily household life."]
            ]
          }
        },
        {
          id: "u3-vedangas",
          kicker: "Topic 3.3 | Study Toolkit",
          title: "Six Vedangas ('Limbs of the Veda')",
          lead: "To protect exact sound, rhythm, grammar, meaning, timing, and ritual practice, six helper sciences called Vedangas were created.",
          flowchart: {
            caption: "Easy Memory Trick: Sound, Meter, Grammar, Meaning, Ritual, Time",
            steps: [
              { color: "navy", text: "Sound -> Shiksha (Pronunciation) & Meter -> Chandas (Verse Rhythm)" },
              { color: "amber", text: "Grammar -> Vyakarana (Word Structure) & Meaning -> Nirukta (Word Origins)" },
              { color: "coral", text: "Ritual -> Kalpa (Procedure Rules) & Time -> Jyotisha (Astronomy & Calendars)" }
            ]
          },
          table: {
            headers: ["Vedanga", "Memory Key", "What It Teaches"],
            rows: [
              ["Shiksha", "Sound", "Phonetics — clear speech, breath, and exact pronunciation."],
              ["Chandas", "Meter", "Poetic rhythm and syllable counting so verses are not altered."],
              ["Vyakarana", "Grammar", "Strict rules for building and reading Sanskrit words and sentences."],
              ["Nirukta", "Meaning", "Word roots and why tricky older Vedic words mean what they do."],
              ["Kalpa", "Ritual", "Practical manuals for public rituals, home ceremonies, and altar geometry."],
              ["Jyotisha", "Time", "Watching sun, moon, and stars to pick the exact day and time."]
            ]
          }
        },
        {
          id: "u3-upanishads",
          kicker: "Topic 3.4 | Deep Inquiry",
          title: "Upanishadic Teachings (Vedanta Core)",
          lead: "At the end of the Vedas sit the Upanishads, which replace external ceremonies with dialogue about who we really are.",
          flowchart: {
            caption: "Core Upanishadic Ideas",
            steps: [
              { color: "navy", text: "Atman (Inner True Self) <-> Brahman (Ultimate Universal Reality)" },
              { color: "amber", text: "True Wisdom (Para Vidya, Mundaka Upanishad) + Disciplined Living" },
              { color: "coral", text: "Moksha: Freedom from ignorance and the cycle of rebirth" }
            ]
          },
          groups: [
            {
              heading: "Key Facts to Include in Answers",
              pts: [
                "Atman is the inner self; Brahman is ultimate reality — different Vedanta schools explain their exact bond differently (oneness vs distinction).",
                "Moksha means freedom from bondage and ignorance through knowledge and steady ethical practice.",
                "Important selected Upanishads to name: Brihadaranyaka, Chandogya, Taittiriya, Mundaka (explains Para & Apara Vidya), and Mandukya."
              ]
            }
          ]
        },
        {
          id: "u3-epics-puranas",
          kicker: "Topic 3.5 | Stories for Everyone",
          title: "Epics (Itihasas), Puranas, Agamas and Tantras",
          lead: "Epics and Puranas turned hard philosophical ideas into gripping stories so ordinary people could learn ethics and dharma.",
          flowchart: {
            caption: "How Narrative & Practice Texts Work",
            branches: [
              {
                color: "navy",
                title: "Two Great Epics (Itihasa)",
                steps: ["Ramayana: Duty, family loyalty, ideal leadership", "Mahabharata: Real-world grey dharma choices", "Includes Bhagavad Gita: Action, knowledge & devotion"]
              },
              {
                color: "amber",
                title: "Puranas",
                steps: ["Stories of universe creation & royal trees", "Myths, sacred places & devotion (Bhakti)", "Shared cultural memory across India"]
              },
              {
                color: "coral",
                title: "Agamas & Tantras",
                steps: ["Guides for temple design & worship", "Meditation, mantra & spiritual disciplines", "Diverse Shaiva, Vaishnava & Shakta streams"]
              }
            ]
          }
        },
        {
          id: "u3-sutras-nonvedic",
          kicker: "Topic 3.6 | Short Rules & Other Canons",
          title: "Sutras, Smritis, Buddhist & Jain Sacred Texts",
          lead: "India's textual wealth also includes super-short Sutra codes plus vast Buddhist and Jain libraries with their own viewpoints.",
          flowchart: {
            caption: "Beyond Vedic Texts: Compression & Diverse Paths",
            branches: [
              {
                color: "navy",
                title: "Sutras & Smritis",
                steps: ["Sutras: Ultra-short rule lines easy to memorize", "Used in grammar, logic, yoga & law", "Smritis: Social guidance that adapted by time & region"]
              },
              {
                color: "amber",
                title: "Buddhist Tripitaka ('3 Baskets')",
                steps: ["Vinaya Pitaka: Monastic rules & behavior", "Sutta/Sutra Pitaka: Buddha's core sermons", "Abhidhamma Pitaka: Deep systematic psychology/analysis"]
              },
              {
                color: "coral",
                title: "Jain Agamas & Texts",
                steps: ["Teach strict nonviolence (Ahimsa) & self-control", "Anekantavada: Truth has many sides", "Later commentaries keep discipline alive"]
              }
            ]
          }
        }
      ]
    },

    "unit-4": {
      id: "unit-4",
      number: "Unit 4",
      shortTitle: "Education, Science & Consciousness",
      title: "Unit 4: Ancient Education, Science and Consciousness",
      subtitle: "Aims of learning, Guru-Shishya bonding, 5 teaching methods, Takshashila & Nalanda, women & access limits, objective vs subjective science, and modern lessons.",
      readTime: "8 min fast revision",
      chips: ["Holistic Aims", "Guru-Shishya", "5 Teaching Methods", "Takshashila & Nalanda", "Women & Access", "Science & Consciousness"],
      answerAnchor: "For 8-mark Unit 4 answers, use this 7-step outline: Aims -> Curriculum -> Centers -> Teaching Methods -> Strengths -> Honest Limitations (access gaps) -> Modern Value. Cite Nalanda, close mentoring, shastrartha debate, and skill apprenticeships.",
      topics: [
        {
          id: "u4-aims",
          kicker: "Topic 4.1 | Purpose of Study",
          title: "Aims of Ancient Indian Education",
          lead: "Learning was meant to build a whole human being — wise, ethical, skilled, and self-aware — not just to get a job.",
          flowchart: {
            caption: "Whole-Person Goals of Ancient Education",
            branches: [
              { color: "navy", title: "Mind & Job Skills", steps: ["Clear knowledge", "Practical crafts, farming, medicine", "Earn a worthy living"] },
              { color: "amber", title: "Character & Ethics", steps: ["Self-discipline", "Fair moral judgment", "Service to community"] },
              { color: "coral", title: "Inner Awareness", steps: ["Calm mind & curiosity", "Self-understanding", "Lifelong growth"] }
            ]
          },
          groups: [
            {
              heading: "Important Nuance for Exams",
              pts: [
                "There was NO single frozen syllabus across all of ancient India — subjects differed across regions, eras, centers, and traditions."
              ]
            }
          ]
        },
        {
          id: "u4-guru-shishya",
          kicker: "Topic 4.2 | Teacher-Student Bond",
          title: "The Guru-Shishya Tradition",
          lead: "Education focused on personal guidance where the teacher watched each student closely and the student practiced in three stages.",
          flowchart: {
            caption: "3-Stage Learning Cycle of a Student (Shishya)",
            steps: [
              { color: "navy", text: "1. Shravana (Careful Listening): Guru explains, shows, and asks questions" },
              { color: "amber", text: "2. Manana (Deep Reflection): Student thinks critically and removes doubts" },
              { color: "coral", text: "3. Abhyasa (Repeated Practice): Applying learning daily with disciplined conduct" }
            ]
          },
          groups: [
            {
              heading: "How It Worked in Real Life",
              pts: [
                "Teachers guided students through direct explanation, questioning, hands-on demos, observation, and instant gentle correction.",
                "Some students stayed in residential ashram settings (close mentoring), while other towns had day-schools and artisan workshops — it was not one uniform system everywhere."
              ]
            }
          ]
        },
        {
          id: "u4-methods",
          kicker: "Topic 4.3 | Classroom Methods",
          title: "Five Major Teaching Methods",
          lead: "Instead of only silent reading, ancient classrooms combined sharp memory, fearless debate, and hands-on doing.",
          flowchart: {
            caption: "Active Learning Toolkit in Ancient India",
            steps: [
              { color: "navy", text: "Oral Memory (Chanting) + Question Dialogue -> Fix core words & understand meaning" },
              { color: "amber", text: "Debate / Shastrartha -> Test ideas safely against tough opposing arguments" },
              { color: "coral", text: "Hands-on Apprenticeship + Quiet Reflection -> Master real crafts, medicine & ethics" }
            ]
          },
          table: {
            headers: ["Teaching Method", "How It Helped Students Learn"],
            rows: [
              ["Oral Recitation & Memorization", "Protected exact verses and kept core formulas ready in memory."],
              ["Dialogue & Questioning", "Cleared confusion, built logic, and created deep understanding."],
              ["Debate (Shastrartha)", "Forced students to defend claims against rivals and test weak points."],
              ["Demonstration & Apprenticeship", "Taught carpentry, surgery/medicine, music, and art by real practice."],
              ["Contemplation & Reflection", "Turned facts into personal wisdom and ethical behavior."]
            ]
          }
        },
        {
          id: "u4-centers",
          kicker: "Topic 4.4 | Famous Places",
          title: "Institutions and Great Learning Centers",
          lead: "Education happened in small home-style Gurukulas as well as huge international universities.",
          flowchart: {
            caption: "From Local Mentoring to International Hubs",
            steps: [
              { color: "navy", text: "Gurukulas & Guilds: Close family-like learning & craft apprenticeships" },
              { color: "amber", text: "Takshashila (Taxila): Multi-subject hub with specialist masters (medicine, politics, arts)" },
              { color: "coral", text: "Nalanda (plus Vikramashila & Vallabhi): Huge residential Buddhist monastic centers with foreign scholars" }
            ]
          },
          groups: [
            {
              heading: "Key Centers to Cite",
              pts: [
                "Gurukulas: Teacher-led settings focused on close personal guidance and daily discipline.",
                "Takshashila (Taxila): Famous early northwestern center linked with master teachers across many subjects.",
                "Nalanda: World-famous Buddhist monastic university attracting international scholars across multiple fields.",
                "Vikramashila and Vallabhi: Major centers that strengthened India's larger network of debate and scholarship."
              ]
            }
          ]
        },
        {
          id: "u4-women",
          kicker: "Topic 4.5 | Balanced History",
          title: "Learners and Women in Ancient Education",
          lead: "History preserves inspiring examples of learned women scholars, yet education was NOT equally open to everyone in every period.",
          callout: {
            title: "Crucial Exam Balance (Do Not Overgeneralize)",
            text: "Examples of brilliant women joining philosophical debates (like Gargi or Maitreyi) show what was possible in certain contexts, NOT that all women or social groups had equal access everywhere. Access changed sharply by region, time period, community, and social rules."
          },
          groups: [
            {
              heading: "How to Write a Smart Balanced Answer",
              pts: [
                "Mention positive evidence: early texts record educated women scholars, composers, and participants in debates.",
                "Also state the historical limits honestly: social barriers grew in later phases and opportunities varied widely across regions and communities."
              ]
            }
          ]
        },
        {
          id: "u4-sciences",
          kicker: "Topic 4.6 | Science & Inner Experience",
          title: "Objective vs Subjective Knowledge & Consciousness",
          lead: "Indian traditions studied both the outer measurable world and inner human awareness, while keeping clear lines between them.",
          flowchart: {
            caption: "Two Ways of Exploring Reality",
            branches: [
              {
                color: "navy",
                title: "Objective Knowledge (Outer)",
                steps: ["Can be observed, measured & tested publicly", "Math, astronomy, grammar, surgery, metals", "Stands on shared physical evidence"]
              },
              {
                color: "coral",
                title: "Subjective Knowledge (Inner)",
                steps: ["First-person experience & awareness", "Focus, peace, consciousness & self-insight", "Understood through guided inner practice"]
              }
            ]
          },
          callout: {
            title: "Academic Caution in SWAYAM Course",
            text: "Objective and subjective views can support each other in understanding human life. HOWEVER, traditional ideas like 'prana' or inner states are philosophical and experiential concepts — never carelessly claim they are identical to modern lab-tested physics or biology."
          }
        },
        {
          id: "u4-modern",
          kicker: "Topic 4.7 | Today's Classrooms",
          title: "Relevance of Ancient Ideas to Modern Education",
          lead: "Modern schools can borrow the best strengths of IKS while firmly making education fair and open to every student.",
          flowchart: {
            caption: "Building a Better Modern Education System",
            steps: [
              { color: "navy", text: "Keep Strengths: Personal mentoring + Curiosity questioning + Hands-on practical skills" },
              { color: "amber", text: "Keep Values: Critical reasoning + Evidence + Ethics & self-reflection" },
              { color: "coral", text: "Fix Historical Limits: Guarantee inclusive, equal access for all genders & backgrounds" }
            ]
          },
          groups: [
            {
              heading: "Strong Concluding Points",
              pts: [
                "Blending outer evidence-based science with inner emotional awareness helps prevent one-sided stress.",
                "Honoring past achievements while fixing past social exclusions creates a truly just modern classroom."
              ]
            }
          ]
        }
      ]
    }
  },

  memorySheet: {
    title: "Last-Minute Memory Sheet",
    subtitle: "Everything from Page 9 of the SWAYAM Handy Revision Notes — high-yield facts, 10 rapid self-test cards with hidden answers, and exam mark formulas.",
    table: [
      {
        unit: "Unit 1",
        facts: "Harappan 3 phases (Early, Mature, Late); grid urban planning & drainage; Himalayas/passes, Indo-Gangetic plains, Deccan plateau & coasts; monsoon & sea trade; cyclic Yuga time & linear king lists."
      },
      {
        unit: "Unit 2",
        facts: "Six Pramanas (Pratyaksha, Anumana, Shabda, Upamana, Arthapatti, Anupalabdhi); 6 Orthodox + 3 Heterodox schools; Nyaya 5-step smoke/fire proof; Vaisheshika 6+1 categories; Para vs Apara Vidya; oral & commentary chains."
      },
      {
        unit: "Unit 3",
        facts: "Four Vedas (Rig, Yajur, Sama, Atharva); 4 layers (Samhitas, Brahmanas, Aranyakas, Upanishads); Six Vedangas (Sound, Meter, Grammar, Meaning, Ritual, Time); Shruti vs Smriti; Epics; Buddhist Tripitaka; Jain Agamas."
      },
      {
        unit: "Unit 4",
        facts: "Whole-person education aims; Guru-Shishya (Shravana-Manana-Abhyasa); 5 teaching methods; Takshashila, Nalanda, Vikramashila, Vallabhi; uneven women's access nuance; objective vs subjective science caution."
      }
    ],
    rapidTest: [
      {
        q: "1. Name the three Harappan phases and one feature of each.",
        hint: "Early (6000-2600 BCE): farming & villages | Mature (2600-1900 BCE): planned grid cities, drains & standard weights | Late (1900-1500 BCE): city decline, rural shift & craft continuity."
      },
      {
        q: "2. How do geography and monsoon patterns influence knowledge and trade?",
        hint: "Himalayan rivers & passes shaped farming & links; rich plains grew surpluses; coasts built ports; SW monsoon winds timed both crop sowing and ocean ship voyages."
      },
      {
        q: "3. List all six Pramanas with one quick example each.",
        hint: "Pratyaksha (seeing a tree), Anumana (smoke -> fire), Shabda (trusted teacher), Upamana (matching wild ox to cow), Arthapatti (presuming night-eating), Anupalabdhi (no pot on empty table)."
      },
      {
        q: "4. Explain the Nyaya five-step inference using smoke and fire.",
        hint: "Pratijna (hill has fire) -> Hetu (because smoke) -> Udaharana (where smoke, there fire, like kitchen) -> Upanaya (hill has that smoke) -> Nigamana (therefore hill has fire)."
      },
      {
        q: "5. Distinguish Para Vidya from Apara Vidya.",
        hint: "Para Vidya = higher knowledge of ultimate reality (Brahman) for liberation | Apara Vidya = worldly & textual knowledge of science, grammar, arts, and practical living."
      },
      {
        q: "6. Name the four Vedas, four Vedic layers, and six Vedangas.",
        hint: "Vedas: Rig, Yajur, Sama, Atharva | Layers: Samhitas, Brahmanas, Aranyakas, Upanishads | Vedangas: Shiksha (sound), Chandas (meter), Vyakarana (grammar), Nirukta (meaning), Kalpa (ritual), Jyotisha (time)."
      },
      {
        q: "7. Compare Shruti and Smriti with examples.",
        hint: "Shruti = seen as heard/revealed primary knowledge (Vedas, Upanishads) | Smriti = remembered human texts explaining/applying dharma (Ramayana, Mahabharata, Puranas, Manusmriti)."
      },
      {
        q: "8. What are the main themes of the Upanishads?",
        hint: "Inquiry into inner Self (Atman), ultimate reality (Brahman), overcoming ignorance through wisdom & discipline, Para/Apara Vidya, and reaching liberation (Moksha)."
      },
      {
        q: "9. How do Buddhist and Jain sacred texts differ from Vedic literature?",
        hint: "They do NOT accept Vedic authority: Buddhist Tripitaka (Vinaya, Sutta, Abhidhamma) focuses on suffering, impermanence & monastic code; Jain Agamas focus on strict Ahimsa (nonviolence), Anekantavada (many-sided truth) & self-effort."
      },
      {
        q: "10. Describe three teaching methods and two ancient centers of learning.",
        hint: "Methods: Oral memorization, Dialogue/questioning, Debate (shastrartha), Apprenticeship, Reflection | Centers: Takshashila (early multi-subject hub) and Nalanda (large Buddhist residential university)."
      }
    ],
    formulas: [
      {
        marks: "5-Mark Formula (~150-200 words)",
        pattern: "1. Simple Definition -> 2. Three or four neat points -> 3. One real example -> 4. Short 1-line Conclusion."
      },
      {
        marks: "6-Mark Formula (~200-250 words)",
        pattern: "1. Clear Intro -> 2. Five or six explained points -> 3. One table/comparison or example -> 4. Clear Conclusion."
      },
      {
        marks: "8-Mark Formula (~300-350 words)",
        pattern: "1. Clear Headings -> 2. Deep concept explanation -> 3. Compare 2+ schools/texts -> 4. Real examples -> 5. Balanced strengths & limits evaluation."
      }
    ]
  }
};
