window.HOMEWORK_CONFIG = {
  title: "A Christmas Carol: Staves 1 & 2",
  subject: "GCSE English Literature",
  yearGroup: "Year 10/11",
  instructions: "Complete this 40-question assessment on the first two staves. Questions range from basic plot recall to quote analysis. Spelling matters for fill-in-the-blank questions.",
  passThreshold: 70,
  teacherPassword: "dickens_marking",

  questions: [
    // --- STAVE 1 QUESTIONS ---

    // Q1: Opening Fact
    {
      id: 1,
      type: "true-false",
      question: "The narrator explicitly states that Jacob Marley was 'dead as a doornail' at the beginning of the book.",
      correctAnswer: true,
      explanation: "Dickens emphasizes Marley's death to make the ghost's appearance later more shocking.",
      points: 2,
      supplementary: {
        type: "multiple-choice",
        question: "Who was Jacob Marley?",
        options: ["Scrooge's clerk", "Scrooge's business partner", "Scrooge's nephew", "The undertaker"],
        correctAnswer: 1,
        explanation: "Marley was Scrooge's sole partner, executor, and friend."
      }
    },

    // Q2: Quote Completion
    {
      id: 2,
      type: "fill-blanks",
      question: "Complete the famous simile describing Scrooge in Stave 1:",
      template: "Hard and sharp as {{blank1}}, from which no steel had ever struck out generous fire.",
      blanks: {
        blank1: {
          answer: "flint",
          acceptAlternatives: ["stone"]
        }
      },
      explanation: "Scrooge is compared to flint—hard, potentially dangerous, but capable of creating a spark (fire/warmth) if struck correctly.",
      points: 3,
      supplementary: {
        type: "multiple-choice",
        question: "What is a 'flint'?",
        options: ["A type of soft wood", "A hard grey rock used to start fires", "A sharp knife", "A cold block of ice"],
        correctAnswer: 1,
        explanation: "Flint is a stone associated with hardness and fire-starting."
      }
    },

    // Q3: Character Analysis - Fred
    {
      id: 3,
      type: "multiple-choice",
      question: "How is Fred (Scrooge's nephew) symbolically contrasted with Scrooge in the opening scene?",
      options: [
        "He is described as poor while Scrooge is rich",
        "He is associated with warmth and a ruddy glow, while Scrooge is associated with cold",
        "He is wearing a ghost costume",
        "He is described as being much older than Scrooge"
      ],
      correctAnswer: 1,
      explanation: "Fred is 'all in a glow' with the cold, symbolizing his inner warmth and Christmas spirit, contrasting Scrooge's internal temperature.",
      points: 3,
      supplementary: {
        type: "true-false",
        question: "Does Scrooge accept Fred's invitation to Christmas dinner in Stave 1?",
        correctAnswer: false,
        explanation: "Scrooge refuses, saying 'Bah! Humbug!' and dismissing Christmas."
      }
    },

    // Q4: The Charity Collectors
    {
      id: 4,
      type: "multiple-response",
      question: "When the charity gentlemen ask for donations, which institutions does Scrooge suggest the poor should go to? (Select ALL that apply)",
      options: ["The Union Workhouses", "The Soup Kitchens", "Prisons", "The Treadmill", "Churches"],
      correctAnswers: [0, 2, 3],
      partialCredit: true,
      explanation: "Scrooge supports the cruel Victorian laws (Poor Law) rather than direct charity: Prisons, Union Workhouses, and the Treadmill.",
      points: 5,
      supplementary: {
        type: "multiple-choice",
        question: "What reason does Scrooge give for not donating?",
        options: ["He has no money", "He pays taxes for prisons and workhouses already", "He gave at the office", "He doesn't like the gentlemen"],
        correctAnswer: 1,
        explanation: "He believes his tax contributions to state institutions are sufficient."
      }
    },

    // Q5: Bob Cratchit's Conditions
    {
      id: 5,
      type: "cloze-dropdown",
      question: "Describe the conditions in the counting-house:",
      template: "Scrooge had a very small fire, but the clerk's fire was so very much {{blank1}} that it looked like {{blank2}}.",
      blanks: {
        blank1: { options: ["larger", "smaller", "hotter", "brighter"], correctIndex: 1 },
        blank2: { options: ["a furnace", "one coal", "a torch", "the sun"], correctIndex: 1 }
      },
      explanation: "Bob Cratchit's fire looked like 'one coal', highlighting Scrooge's miserliness.",
      points: 4,
      supplementary: {
        type: "true-false",
        question: "Scrooge allows Bob to put more coal on the fire.",
        correctAnswer: false,
        explanation: "Scrooge threatens to fire Bob if he approaches the coal-box."
      }
    },

    // Q6: Quote Analysis
    {
      id: 6,
      type: "free-text",
      question: "Scrooge describes himself as 'Solitary as an oyster'. Explain one layer of meaning in this simile.",
      correctAnswer: "Key points: hard shell (protects himself), shut tight (socially isolated), potential for a pearl inside (redemption/goodness hidden within).",
      explanation: "It suggests he is closed off and hard on the outside, but implies there may be something of value (a pearl/soul) hidden inside.",
      points: 5,
      supplementary: {
        type: "multiple-choice",
        question: "What does an oyster have inside it that makes this simile hopeful?",
        options: ["A pearl", "Sand", "Poison", "Teeth"],
        correctAnswer: 0,
        explanation: "The pearl represents the potential for goodness deep inside Scrooge."
      }
    },

    // Q7: The Fog
    {
      id: 7,
      type: "fill-blanks",
      question: "The weather in Stave 1 is a pathetic fallacy. The city is covered in dense {{blank1}}.",
      template: "The city is covered in dense {{blank1}}.",
      blanks: {
        blank1: { answer: "fog", acceptAlternatives: ["mist"] }
      },
      explanation: "The fog represents Scrooge's inability to see the truth or the suffering around him.",
      points: 2,
      supplementary: {
        type: "true-false",
        question: "Pathetic fallacy is when the weather reflects the mood or character.",
        correctAnswer: true,
        explanation: "Dickens uses the cold and fog to mirror Scrooge's cold heart."
      }
    },

    // Q8: The Door Knocker
    {
      id: 8,
      type: "multiple-choice",
      question: "What happens to Scrooge's door knocker when he arrives home?",
      options: ["It falls off", "It turns into solid gold", "It transforms into Marley's face", "It freezes shut"],
      correctAnswer: 2,
      explanation: "This is the first supernatural event: the knocker briefly becomes the face of Jacob Marley.",
      points: 3,
      supplementary: {
        type: "true-false",
        question: "Scrooge screams and runs away when he sees the knocker change.",
        correctAnswer: false,
        explanation: "Scrooge is startled but checks behind the door and maintains his composure (at first)."
      }
    },

    // Q9: Marley's Appearance
    {
      id: 9,
      type: "matching",
      question: "Match the items attached to Marley's chain with what they represent:",
      leftItems: ["Ledgers/Account Books", "Keys", "Money-boxes"],
      rightItems: ["Obsession with business records", "Hoarding access/control", "Greed for wealth"],
      correctPairs: { 0: 0, 1: 1, 2: 2 },
      explanation: "Marley forged his chain in life; every item represents his professional greed and lack of charity.",
      points: 5,
      supplementary: {
        type: "multiple-choice",
        question: "Marley says: 'I wear the chain I...'",
        options: ["...bought in life", "...forged in life", "...found in death", "...stole in life"],
        correctAnswer: 1,
        explanation: "He 'forged' it link by link through his actions."
      }
    },

    // Q10: Marley's Message
    {
      id: 10,
      type: "free-text",
      question: "What is the specific punishment of the ghosts that Scrooge sees out the window at the end of Stave 1?",
      correctAnswer: "They want to help the poor/humans but have lost the power to do so. They are tormented by their inability to interfere for good.",
      explanation: "Their hell is witnessing suffering and wishing to help, but being physically unable to do so.",
      points: 6,
      supplementary: {
        type: "true-false",
        question: "The ghosts outside are happy and free.",
        correctAnswer: false,
        explanation: "They are wailing in misery because they cannot help the living."
      }
    },

    // Q11: The Warning
    {
      id: 11,
      type: "fill-blanks",
      question: "Marley tells Scrooge: 'You will be haunted by {{blank1}} Spirits.'",
      template: "You will be haunted by {{blank1}} Spirits.",
      blanks: {
        blank1: { answer: "three", acceptAlternatives: ["3"] }
      },
      explanation: "This sets the structure for the rest of the novella.",
      points: 2,
      supplementary: {
        type: "multiple-choice",
        question: "When does Marley say the first spirit will arrive?",
        options: ["At midnight", "When the bell tolls one", "At dawn", "Next Christmas"],
        correctAnswer: 1,
        explanation: "The first spirit arrives at 1:00 AM."
      }
    },

    // Q12: Context - The Poor Law
    {
      id: 12,
      type: "true-false",
      question: "The 'Treadmill' mentioned by Scrooge was a device used to grind corn that prisoners were forced to walk on as punishment.",
      correctAnswer: true,
      explanation: "It was a physically exhausting form of punishment in Victorian prisons.",
      points: 3,
      supplementary: {
        type: "multiple-choice",
        question: "Who wrote A Christmas Carol?",
        options: ["Charles Darwin", "Charles Dickens", "William Shakespeare", "Jane Austen"],
        correctAnswer: 1,
        explanation: "Charles Dickens published it in 1843."
      }
    },

    // Q13: Stave 1 Atmosphere
    {
      id: 13,
      type: "categorise",
      question: "Categorise these adjectives based on whether they describe Scrooge or the Setting in Stave 1 (though often they mirror each other).",
      categories: ["Scrooge", "Setting (London)"],
      items: [
        { text: "Tight-fisted", correctCategory: 0 },
        { text: "Covetous", correctCategory: 0 },
        { text: "Foggy", correctCategory: 1 },
        { text: "Palpable brown air", correctCategory: 1 },
        { text: "Squeezing", correctCategory: 0 },
        { text: "Dingy", correctCategory: 1 }
      ],
      explanation: "Dickens uses grimy, dark words for London and harsh, physical words for Scrooge.",
      points: 6,
      supplementary: {
        type: "true-false",
        question: "Scrooge lives in a brand new, modern house.",
        correctAnswer: false,
        explanation: "He lives in chambers that once belonged to Marley, described as old and dreary."
      }
    },

    // Q14: Marley's Bandage
    {
      id: 14,
      type: "multiple-choice",
      question: "Why does Marley's ghost remove the bandage from his head?",
      options: ["To show a wound", "To allow his jaw to drop open", "To hear better", "To scare Scrooge"],
      correctAnswer: 1,
      explanation: "The bandage held his jaw closed (a burial custom). When removed, his jaw drops to his chest, terrifying Scrooge.",
      points: 3,
      supplementary: {
        type: "true-false",
        question: "Marley is transparent.",
        correctAnswer: true,
        explanation: "Scrooge can see the buttons on the back of Marley's coat through his body."
      }
    },

    // Q15: Scrooge's Diet
    {
      id: 15,
      type: "fill-blanks",
      question: "What is Scrooge eating when the ghost appears? A bowl of {{blank1}}.",
      template: "A bowl of {{blank1}}.",
      blanks: {
        blank1: { answer: "gruel", acceptAlternatives: ["porridge", "oatmeal"] }
      },
      explanation: "Gruel is a thin, cheap porridge, emphasizing his miserly nature even toward himself.",
      points: 2,
      supplementary: {
        type: "multiple-choice",
        question: "Why does Scrooge eat gruel?",
        options: ["He loves the taste", "It is cheap and he has a cold", "It is a Christmas tradition", "Bob Cratchit made it"],
        correctAnswer: 1,
        explanation: "It is cheap sustenance and he is nursing a cold."
      }
    },

    // --- STAVE 2 QUESTIONS ---

    // Q16: Ghost of Christmas Past Appearance
    {
      id: 16,
      type: "multiple-response",
      question: "Select ALL features that describe the Ghost of Christmas Past:",
      options: ["It looked like a child", "It looked like an old man", "It held a branch of fresh holly", "It wore a black robe", "A bright light shone from its head"],
      correctAnswers: [0, 1, 2, 4],
      partialCredit: true,
      explanation: "The ghost is a paradox: child-like yet old, holding winter holly but wearing summer flowers, with a light of truth from its head.",
      points: 5,
      supplementary: {
        type: "multiple-choice",
        question: "What does the Ghost hold in its hand?",
        options: ["A scythe", "A cap", "Holly", "A sword"],
        correctAnswer: 2,
        explanation: "It holds a branch of fresh green holly."
      }
    },

    // Q17: Symbolism of the Cap
    {
      id: 17,
      type: "free-text",
      question: "The Ghost carries a cap (extinguisher). What does Scrooge try to do with it at the end of Stave 2 and what does this symbolize?",
      correctAnswer: "He tries to force the cap over the ghost's light. It symbolizes his attempt to suppress painful memories/truths and remain in ignorance/darkness.",
      explanation: "Scrooge cannot handle the truth/emotions (light) so he tries to extinguish it.",
      points: 6,
      supplementary: {
        type: "true-false",
        question: "Scrooge successfully puts out the light forever.",
        correctAnswer: false,
        explanation: "Though he covers the ghost, the light streams out from under the cap; truth cannot be fully hidden."
      }
    },

    // Q18: First Memory
    {
      id: 18,
      type: "multiple-choice",
      question: "Where is the first place the Spirit takes Scrooge?",
      options: ["Fezziwig's warehouse", "His old boarding school", "Belle's house", "The Cratchit house"],
      correctAnswer: 1,
      explanation: "They visit the school where Scrooge was left alone as a boy.",
      points: 2,
      supplementary: {
        type: "true-false",
        question: "Scrooge was surrounded by friends at school.",
        correctAnswer: false,
        explanation: "He was a 'solitary child, neglected by his friends'."
      }
    },

    // Q19: Ali Baba
    {
      id: 19,
      type: "fill-blanks",
      question: "When seeing his younger self reading, Scrooge sees characters from books come to life, such as {{blank1}} Baba.",
      template: "{{blank1}} Baba.",
      blanks: {
        blank1: { answer: "Ali", acceptAlternatives: ["Aly"] }
      },
      explanation: "Imagination and books were Scrooge's only escape from loneliness as a child.",
      points: 3,
      supplementary: {
        type: "multiple-choice",
        question: "What does this reveal about young Scrooge?",
        options: ["He was imaginative", "He was rich", "He was cruel", "He couldn't read"],
        correctAnswer: 0,
        explanation: "It shows he had a vivid imagination to cope with isolation."
      }
    },

    // Q20: Little Fan
    {
      id: 20,
      type: "cloze-dropdown",
      question: "Scrooge's sister, Fan, comes to bring him home. The Ghost reminds Scrooge that she died a woman and had, as the Ghost says, 'one ______'.",
      template: "She had one {{blank1}}.",
      blanks: {
        blank1: { options: ["brother", "child", "husband", "illness"], correctIndex: 1 }
      },
      explanation: "Fan had one child: Fred (Scrooge's nephew).",
      points: 4,
      supplementary: {
        type: "true-false",
        question: "Scrooge was mean to Fan in the vision.",
        correctAnswer: false,
        explanation: "He loved her dearly; she was one of the few people he cared for."
      }
    },

    // Q21: The Change in Scrooge
    {
      id: 21,
      type: "multiple-choice",
      question: "After seeing himself as a lonely boy, what does Scrooge say he wishes he had done the night before?",
      options: ["Given money to the carol singer", "Eaten more gruel", "Paid Bob Cratchit more", "Locked his door better"],
      correctAnswer: 0,
      explanation: "He regrets chasing away the boy singing a carol at his door.",
      points: 4,
      supplementary: {
        type: "true-false",
        question: "This is the first sign of Scrooge's repentance.",
        correctAnswer: true,
        explanation: "It shows he is beginning to connect his memories with his current behavior."
      }
    },

    // Q22: Fezziwig's Ball
    {
      id: 22,
      type: "categorise",
      question: "Contrast Fezziwig and Scrooge as employers.",
      categories: ["Fezziwig", "Scrooge"],
      items: [
        { text: "Spends money to make employees happy", correctCategory: 0 },
        { text: "Complains about time off once a year", correctCategory: 1 },
        { text: "Dances with his employees", correctCategory: 0 },
        { text: "Keeps the office cold", correctCategory: 1 }
      ],
      explanation: "Fezziwig represents the benevolent capitalist, while Scrooge represents the miserly one.",
      points: 5,
      supplementary: {
        type: "multiple-choice",
        question: "Who was Fezziwig?",
        options: ["Scrooge's teacher", "Scrooge's apprentice", "Scrooge's first boss", "Scrooge's father"],
        correctAnswer: 2,
        explanation: "Scrooge was apprenticed to Fezziwig."
      }
    },

    // Q23: Dick Wilkins
    {
      id: 23,
      type: "true-false",
      question: "Dick Wilkins was Scrooge's fellow apprentice at Fezziwig's.",
      correctAnswer: true,
      explanation: "He was Scrooge's friend when they were young men.",
      points: 2,
      supplementary: {
        type: "multiple-choice",
        question: "How does Scrooge react to seeing Dick?",
        options: ["He acts angry", "He confirms he liked Dick very much", "He ignores him", "He laughs at him"],
        correctAnswer: 1,
        explanation: "He says, 'Poor Dick! Dear, dear!'"
      }
    },

    // Q24: Fezziwig Quote
    {
      id: 24,
      type: "fill-blanks",
      question: "Scrooge defends Fezziwig, saying he has the power to render them happy or unhappy; to make their service light or {{blank1}}.",
      template: "Make their service light or {{blank1}}.",
      blanks: {
        blank1: { answer: "burdensome", acceptAlternatives: ["heavy"] }
      },
      explanation: "Scrooge realizes that a boss's power isn't just about money, but about emotional atmosphere.",
      points: 4,
      supplementary: {
        type: "multiple-choice",
        question: "Who is Scrooge speaking to when he defends Fezziwig?",
        options: ["Bob Cratchit", "The Ghost of Christmas Past", "Marley", "Fred"],
        correctAnswer: 1,
        explanation: "The Ghost challenges Fezziwig's generosity because the party didn't cost much money."
      }
    },

    // Q25: The Breakup
    {
      id: 25,
      type: "multiple-choice",
      question: "Why does Belle break her engagement to Scrooge?",
      options: ["He cheated on her", "He became too poor", "He was replaced by a 'Golden Idol' (money)", "Her parents forbade it"],
      correctAnswer: 2,
      explanation: "She says a 'Golden Idol' has displaced her; he loves money more than her.",
      points: 4,
      supplementary: {
        type: "true-false",
        question: "Scrooge fights to keep her.",
        correctAnswer: false,
        explanation: "He lets her go, believing money is more important."
      }
    },

    // Q26: Belle's Description of Scrooge
    {
      id: 26,
      type: "cloze-dropdown",
      question: "Belle tells Scrooge that he fears the world too much, and all his other hopes have merged into the hope of being beyond the chance of its {{blank1}}.",
      template: "Beyond the chance of its {{blank1}}.",
      blanks: {
        blank1: { options: ["sordid reproach", "love", "judgment", "poverty"], correctIndex: 0 }
      },
      explanation: "Scrooge's greed stems from a fear of poverty ('sordid reproach').",
      points: 5,
      supplementary: {
        type: "multiple-choice",
        question: "What does 'sordid reproach' refer to?",
        options: ["The shame of being poor", "The joy of Christmas", "The anger of God", "The love of family"],
        correctAnswer: 0,
        explanation: "It refers to the scorn society places on the poor."
      }
    },

    // Q27: Belle's Later Life
    {
      id: 27,
      type: "ordering",
      question: "Order the events of the vision regarding Belle's later life:",
      items: [
        "The husband comes home with news",
        "Scrooge sees Belle as an older mother",
        "The children swarm around their father",
        "The husband mentions seeing Scrooge alone"
      ],
      correctOrder: [1, 2, 0, 3],
      explanation: "First he sees the happy chaos of the family, then the father arrives, then the mention of Scrooge's loneliness.",
      points: 5,
      supplementary: {
        type: "true-false",
        question: "Belle's family is rich but unhappy.",
        correctAnswer: false,
        explanation: "They are not incredibly rich, but they are full of love and happiness."
      }
    },

    // Q28: "Quite Alone"
    {
      id: 28,
      type: "fill-blanks",
      question: "Belle's husband tells her he saw Scrooge sitting in his office while Marley was dying, describing him as 'Quite {{blank1}} in the world.'",
      template: "Quite {{blank1}} in the world.",
      blanks: {
        blank1: { answer: "alone", acceptAlternatives: ["solitary"] }
      },
      explanation: "This emphasizes the total isolation Scrooge has achieved by choosing money over love.",
      points: 3,
      supplementary: {
        type: "multiple-choice",
        question: "When did Belle's husband see Scrooge?",
        options: ["That very morning", "Seven years ago (when Marley died)", "At Christmas", "At the funeral"],
        correctAnswer: 1,
        explanation: "It was seven years prior, the night Marley died."
      }
    },

    // Q29: The Extinguisher Cap
    {
      id: 29,
      type: "matching",
      question: "Match the Stave 2 symbol to its meaning:",
      leftItems: ["The Light", "The Cap", "The Schoolboy"],
      rightItems: ["Memory/Truth", "Suppression/Repression", "Neglect/Loneliness"],
      correctPairs: { 0: 0, 1: 1, 2: 2 },
      explanation: "Light is truth, the cap is the attempt to hide truth, the boy is the root of the trauma.",
      points: 5,
      supplementary: {
        type: "true-false",
        question: "Scrooge falls into a deep sleep after extinguishing the ghost.",
        correctAnswer: true,
        explanation: "Exhausted by the emotional turmoil, he falls asleep immediately."
      }
    },

    // Q30: Chronology
    {
      id: 30,
      type: "ordering",
      question: "Place these Stave 2 memories in chronological order of Scrooge's life:",
      items: [
        "Fezziwig's Ball",
        "Belle breaking the engagement",
        "Scrooge alone at school",
        "Fan coming to collect him"
      ],
      correctOrder: [2, 3, 0, 1],
      explanation: "Alone at school -> Fan collects him -> Apprenticeship (Fezziwig) -> Adulthood breakup (Belle).",
      points: 5,
      supplementary: {
        type: "multiple-choice",
        question: "Which memory happens last in the Ghost's tour?",
        options: ["Belle's breakup", "Belle as an older woman with her family", "Fezziwig", "School"],
        correctAnswer: 1,
        explanation: "The final vision is Belle's happy life without Scrooge."
      }
    },

    // Q31: The Tuning Fork
    {
      id: 31,
      type: "multiple-choice",
      question: "In Stave 1, the narrator mentions a 'tuning fork'. Who is fleeing in terror from the keyhole when this is mentioned?",
      options: ["A caroller", "Bob Cratchit", "A stray dog", "A policeman"],
      correctAnswer: 0,
      explanation: "Scrooge seizes the ruler with such energy that the singer flees in terror.",
      points: 3,
      supplementary: {
        type: "true-false",
        question: "Scrooge enjoys the carol singing.",
        correctAnswer: false,
        explanation: "He hates it and threatens the singer."
      }
    },

    // Q32: Marley's Face
    {
      id: 32,
      type: "fill-blanks",
      question: "When Marley's face appears on the tiles of the fireplace, it is described as having a 'dismal light about it, like a bad {{blank1}} in a dark cellar.'",
      template: "Like a bad {{blank1}}.",
      blanks: {
        blank1: { answer: "lobster", acceptAlternatives: ["fish"] }
      },
      explanation: "A rotting lobster glows (bioluminescence); a grotesque image used by Dickens.",
      points: 4,
      supplementary: {
        type: "multiple-choice",
        question: "Where does this image appear?",
        options: ["On the door", "On the fireplace tiles", "In the soup", "On the bed"],
        correctAnswer: 1,
        explanation: "The tiles usually depicted scriptures, but now showed Marley's face."
      }
    },

    // Q33: The Ghost's Distance
    {
      id: 33,
      type: "true-false",
      question: "The Ghost of Christmas Past speaks in a loud, booming voice.",
      correctAnswer: false,
      explanation: "It speaks softly and gently, as if it were at a distance.",
      points: 3,
      supplementary: {
        type: "multiple-choice",
        question: "Why might the voice sound distant?",
        options: ["Because the ghost is shy", "Because it represents the past (which is far away)", "Because Scrooge is deaf", "Because it is underwater"],
        correctAnswer: 1,
        explanation: "The past is distant, hence the voice sounds far away."
      }
    },

    // Q34: Countryside
    {
      id: 34,
      type: "multiple-choice",
      question: "When the Ghost of Christmas Past touches Scrooge's heart, they pass through the wall and end up where?",
      options: ["In a graveyard", "On a ship", "On an open country road", "In a coal mine"],
      correctAnswer: 2,
      explanation: "They leave the city for the countryside near where Scrooge grew up.",
      points: 3,
      supplementary: {
        type: "true-false",
        question: "Scrooge recognizes the place immediately.",
        correctAnswer: true,
        explanation: "He remembers every gate, post, and tree."
      }
    },

    // Q35: Fezziwig's Calves
    {
      id: 35,
      type: "fill-blanks",
      question: "Dickens describes Fezziwig's legs as 'shining in his {{blank1}} like moons.'",
      template: "Shining in his {{blank1}}.",
      blanks: {
        blank1: { answer: "stockings", acceptAlternatives: ["socks"] }
      },
      explanation: "This detail highlights Fezziwig's jollity and brightness.",
      points: 3,
      supplementary: {
        type: "true-false",
        question: "Fezziwig wore a wig.",
        correctAnswer: true,
        explanation: "His name suggests it (Fezzi-wig) and he wears a 'Welsh wig'."
      }
    },

    // Q36: The Clock
    {
      id: 36,
      type: "multiple-choice",
      question: "What happens to time before the first Ghost arrives?",
      options: ["It stops completely", "The clock strikes twelve, then runs backward", "The clock strikes twelve, even though it was past two when he went to bed", "It speeds up"],
      correctAnswer: 2,
      explanation: "Scrooge is confused because he went to bed after 2am, but the clock strikes 12, suggesting supernatural time.",
      points: 4,
      supplementary: {
        type: "true-false",
        question: "Scrooge thinks he might have slept through a whole day.",
        correctAnswer: true,
        explanation: "He wonders if he slept through the day and into the next night."
      }
    },

    // Q37: Atmosphere Word Bank
    {
      id: 37,
      type: "fill-blanks",
      question: "Fill in the missing word describing the cold: 'The cold became intense. In the main street... the labourers were repairing the gas-pipes, and had lighted a great fire in a {{blank1}}.'",
      template: "Lighted a great fire in a {{blank1}}.",
      blanks: {
        blank1: { answer: "brazier", acceptAlternatives: ["bin", "fire pit"] }
      },
      explanation: "The brazier provides a rare spot of warmth in the freezing opening chapter.",
      points: 4,
      supplementary: {
        type: "multiple-choice",
        question: "What did the ragged boys do at the fire?",
        options: ["Threw snowballs", "Warmed their hands", "Roasted chestnuts", "Sang songs"],
        correctAnswer: 1,
        explanation: "They warmed their hands before it."
      }
    },

    // Q38: The Ruler
    {
      id: 38,
      type: "true-false",
      question: "Scrooge hits the carol singer with a ruler.",
      correctAnswer: false,
      explanation: "He seizes the ruler to threaten him, but the boy runs away before he is hit.",
      points: 2,
      supplementary: {
        type: "multiple-choice",
        question: "What song was the boy singing?",
        options: ["Jingle Bells", "God Rest Ye Merry Gentlemen", "Silent Night", "Joy to the World"],
        correctAnswer: 1,
        explanation: "He sings 'God bless you, merry gentleman! May nothing you dismay!'"
      }
    },

    // Q39: Gain vs Loss
    {
      id: 39,
      type: "multiple-choice",
      question: "In the breakup scene, Belle says 'You are changed. When our contract was made, you were another man.' What changed him?",
      options: ["Illness", "Greed/Gain", "Grief", "War"],
      correctAnswer: 1,
      explanation: "She notes that the 'master-passion, Gain, engrosses you'.",
      points: 4,
      supplementary: {
        type: "true-false",
        question: "Scrooge admits he has changed.",
        correctAnswer: true,
        explanation: "He admits it but argues he is 'wiser' now (richer)."
      }
    },

    // Q40: Final Reaction Stave 2
    {
      id: 40,
      type: "free-text",
      question: "Why is the vision of Belle's daughter particularly painful for Scrooge?",
      correctAnswer: "He realizes that she could have been his child. He sees the life/family he missed out on and realizes his life is empty.",
      explanation: "It drives home the personal cost of his greed: the loss of family and legacy.",
      points: 6,
      supplementary: {
        type: "true-false",
        question: "Scrooge begs the Ghost to remove him from this place.",
        correctAnswer: true,
        explanation: "He shouts 'Remove me! I cannot bear it!'"
      }
    }
  ]
};