import { Session } from '@/lib/types';

export const day4Sessions: Session[] = [
  {
    id: 13,
    title: 'Inclusive Education: AI for Special Needs',
    programmeRef: 'Programme Session 13: Support for ADHD, dyslexia, ESL learners',
    description: 'How AI can support diverse learners, and the ethical boundaries that matter.',
    body: [
      'Every classroom has students who learn differently. Some have diagnosed conditions like dyslexia or ADHD. Many more have undiagnosed challenges that affect how they process information, maintain attention, or express their understanding. In government schools, where class sizes are large and specialist support is rare, teachers often do their best with limited tools. AI can expand that toolkit, but only if used with clear ethical boundaries.',
      'For students with reading difficulties, including dyslexia, AI-powered text-to-speech tools can read content aloud while highlighting each word on screen. This is not about replacing reading. It is about giving students an alternative way to access content so that a reading difficulty does not become a barrier to learning science, history, or maths. AI can also simplify complex text to a lower reading level while preserving the core meaning, so a student who struggles with the original textbook language can still engage with the same concepts as their classmates.',
      'For students who struggle with attention, AI can help by breaking content into smaller, more manageable chunks. A 20-minute lesson can be restructured into four 5-minute segments, each with a quick interaction or question to re-engage attention. AI can also generate varied representations of the same concept: a text explanation, a visual diagram, a simple analogy, and a practice question. Students who lose focus with one format might re-engage with another.',
      'For students whose first language is not the medium of instruction, a common situation in Indian classrooms where students might think in Telugu, Kannada, or Hindi but study in English, AI translation and bilingual tools can provide significant support. A student can read an explanation in their mother tongue alongside the English version, building both their subject knowledge and their English language skills simultaneously.',
      'For students with visual impairments, AI image description tools can provide text descriptions of diagrams, charts, and photographs in textbooks. This is not perfect technology, and the descriptions are not always as rich as seeing the actual image, but it provides access where previously there was none.',
      'Now for the ethical boundaries, and these are not optional. They are essential. AI should assist, never diagnose. If a tool tells you a student "shows signs of ADHD" based on their interaction patterns, treat that claim with extreme scepticism. Diagnosing learning disabilities is the work of trained professionals, not algorithms. Using AI-generated labels could lead to stigma, incorrect interventions, or harm.',
      'Data privacy is another serious concern. If you are using AI tools that track how students interact with content, that data is sensitive. Which students use text-to-speech, who needs simplified content, how long someone spends on a question, this is personal information about learning challenges. It should never be shared publicly, used to rank students, or stored in systems without proper consent and security.',
      'There is also the risk of over-accommodation. AI makes it easy to simplify everything for everyone. But students grow by engaging with challenge, not by having every difficulty removed. The goal is to remove unnecessary barriers while preserving productive struggle. A student with dyslexia who uses text-to-speech for reading can still be challenged with complex analysis questions. Accessibility and rigour are not opposites.',
      'When you get to the session, you are likely to explore specific AI tools for inclusive education. Walking in with an understanding of both the possibilities and the ethical boundaries will help you engage with those tools critically rather than either dismissing them or adopting them uncritically.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'In a classroom of forty or more students, differentiation for special needs is something most teachers want to do but struggle to achieve consistently. AI tools do not solve this problem entirely, but they can make certain forms of support feasible at scale. Text-to-speech for a student with reading difficulty, bilingual explanations for a student who thinks in a different language, simplified text for a student who needs it: these are interventions that would be impossible for one teacher to provide individually to every student who needs them, but AI can make them available.',
        'The ethical framework, assist but never diagnose, protect data, preserve challenge, is also something you can share with colleagues and administrators. As schools begin adopting AI tools, teachers who understand both the potential and the limits will be the ones who ensure these tools help rather than harm.',
      ],
    },
    quickCheck: [
      {
        question: 'An AI learning platform flags a student as "likely having ADHD" based on their interaction patterns, such as frequently switching between tasks and not completing lessons. As a teacher, how should you respond to this?',
        options: [
          'Accept the diagnosis and adjust the student\'s learning plan accordingly',
          'Ignore the flag since AI cannot be trusted with anything',
          'Treat it as a data point that might warrant observation, but never as a diagnosis, since only trained professionals can diagnose ADHD',
          'Inform the student\'s parents that their child has ADHD',
        ],
        correctIndex: 2,
        explanation: 'AI should never be treated as a diagnostic tool. Interaction patterns might indicate attention challenges, but they could also reflect boredom, personal stress, or simply the student\'s learning style. A teacher can use this as one signal worth observing, but diagnosis requires trained professionals and proper assessment.',
      },
      {
        question: 'A teacher uses AI to create a simplified version of a Class 8 history chapter for a student with reading difficulties. The simplified version removes not just complex language but also all the analytical questions. What is the problem?',
        options: [
          'Nothing, the student needs everything simplified',
          'The tool removed the challenge along with the barrier: simplifying language is appropriate, but removing higher-order thinking is over-accommodation',
          'The student should not study history if they have reading difficulties',
          'AI cannot simplify history content accurately',
        ],
        correctIndex: 1,
        explanation: 'Accessibility means removing unnecessary barriers, not removing challenge. A student with reading difficulties can still analyse, evaluate, and think critically, they just need the content in accessible language. Simplifying the text while preserving the analytical questions maintains both accessibility and rigour.',
      },
    ],
  },
  {
    id: 14,
    title: 'AI Tutors: Build Your Own AI Teaching Assistant',
    programmeRef: 'Programme Session 14: Creating subject-specific teaching assistants without coding',
    description: 'What a custom AI assistant is, how it differs from ChatGPT, and how to design a good one.',
    body: [
      'This is one of the most hands-on sessions in the schedule. You will actually build a custom AI teaching assistant, without writing any code. But before you get to the building, it helps to understand what you are building and why it is different from just using ChatGPT.',
      'When you use ChatGPT or a similar tool, you are working with a general-purpose AI. It knows a little about everything but is not specialised in anything. Ask it about your Class 7 Maths syllabus, and it will give you a reasonable but generic answer. It does not know your specific textbook, your board\'s curriculum framework, your students\' common misconceptions, or the way you prefer to explain things.',
      'A custom AI teaching assistant is different. It is a version of the same underlying AI, but it has been given specific instructions, context, and constraints that make it behave like an expert in your particular domain. Think of it as the difference between asking a random person on the street for directions versus asking a local who has lived in the neighbourhood for twenty years. Both might give you an answer, but the local\'s answer will be more accurate, more relevant, and more useful.',
      'What makes a custom AI assistant "custom" is the system prompt: a set of instructions you write that tells the AI who it is, what it knows, how it should behave, and what it should not do. For example, you might create a Class 9 Science assistant with instructions like: "You are a teaching assistant for Class 9 CBSE Science. You explain concepts in simple English with Indian examples. You follow the NCERT textbook structure. When a student asks a question, you first ask them what they already know about the topic before giving an answer. You never give direct answers to homework questions; instead, you guide students through the thinking process. You flag any topic that is outside the Class 9 syllabus."',
      'Notice what this system prompt does. It defines the subject and level (Class 9 CBSE Science), the communication style (simple English, Indian examples), the pedagogical approach (ask before telling, guide rather than answer), the boundaries (NCERT-aligned, flags off-syllabus content), and the ethical guardrails (no direct homework answers). The AI will follow these instructions in every interaction.',
      'Before the session, think about what your ideal AI teaching assistant would look like. Here are some questions to consider. What subject and class would it cover? What language should it use? Should it be formal or conversational? What should it know about your specific syllabus or textbook? How should it handle questions it cannot answer? Should it give answers directly or guide students to discover the answers themselves? What should it absolutely not do?',
      'The answers to these questions become your system prompt. The more thoughtful your answers, the better your custom assistant will be. This is another place where your expertise as a teacher is the most valuable input. The AI provides the technology. You provide the pedagogy.',
      'A common misconception is that building a custom AI assistant requires programming skills. It does not. Platforms like ChatGPT\'s custom GPTs, Google\'s NotebookLM, and similar tools allow you to create custom assistants by writing instructions in plain language. The session will likely walk you through the exact steps. Your job beforehand is to think about what you want your assistant to be.',
      'One final thought. A good custom AI assistant is not a replacement for teaching. It is an extension of your teaching. It can help students when you are not available, reinforce what you taught in class, and provide practice opportunities. But it works best when it reflects your teaching philosophy and is designed to complement, not replace, the human relationship between teacher and student.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'A well-designed AI teaching assistant can extend your reach beyond the classroom. Students who need extra practice at home, who want to review a concept they did not fully understand in class, or who are absent and need to catch up can interact with an assistant that teaches the way you would. In government schools where tutoring support is often unavailable, this can make a significant difference.',
        'The exercise of designing the assistant also clarifies your own teaching philosophy. When you have to articulate how you want an AI to teach, you end up articulating how you teach, what you value, what approaches you believe in. That reflection alone is valuable, regardless of whether the AI assistant works perfectly.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher creates a custom AI assistant but does not include any instructions about how to handle questions outside the syllabus. A student asks the assistant about a topic from Class 11 Physics. The assistant answers confidently but at a level far above the student\'s understanding. What should the teacher add to the system prompt?',
        options: [
          'A list of every possible off-topic question',
          'An instruction telling the AI to flag or redirect questions that are outside the specified syllabus level',
          'A warning that the AI might make mistakes',
          'Nothing, the student should know what to ask',
        ],
        correctIndex: 1,
        explanation: 'A well-designed system prompt includes boundary instructions. Telling the AI to flag off-syllabus questions and redirect the student (for example, "That is a great question that you will explore in Class 11. For now, let us focus on...") maintains the assistant\'s usefulness while protecting the student from content they are not ready for.',
      },
      {
        question: 'What is the main difference between using general ChatGPT and a custom AI teaching assistant for education?',
        options: [
          'The custom assistant uses a more advanced AI model',
          'The custom assistant has been given specific instructions about the subject, audience, teaching approach, and boundaries',
          'The custom assistant costs more money',
          'The custom assistant can grade papers but ChatGPT cannot',
        ],
        correctIndex: 1,
        explanation: 'The underlying AI technology is typically the same. The difference is the system prompt: the instructions that define who the assistant is, what it knows, how it teaches, and what it should not do. This customisation is what transforms a general tool into a focused teaching assistant.',
      },
    ],
  },
  {
    id: 15,
    title: 'AI Content Creation: Beyond Slides and Videos',
    programmeRef: 'Programme Session 15: Interactive worksheets, simulations, concept explainers',
    description: 'The range of content AI can help create, from worksheets to concept explainers, and how to ensure quality.',
    body: [
      'Most people think of AI content creation as generating text or images. In education, the possibilities are much broader. AI can help you create interactive worksheets, concept explainers, case studies, simulations, and structured learning activities that would take hours to design from scratch. This session is about expanding your sense of what is possible.',
      'Let us start with interactive worksheets. Instead of a static list of questions, you can use AI to generate worksheets with a built-in scaffolding structure. For example, a worksheet on quadratic equations could start with a review problem that activates prior knowledge, move to a guided example with step-by-step hints that the student can reveal one at a time, then present two practice problems with decreasing support, and end with a challenge problem that extends the concept. AI can generate all of this, including the hints and extensions, if you prompt it well.',
      'Concept explainers are another powerful use. Instead of a textbook-style explanation, you can ask AI to create an explanation that builds understanding through a sequence of carefully ordered ideas. For photosynthesis, instead of stating the formula and listing the inputs and outputs, a concept explainer might start with the question "How do plants eat?", build through the analogy of a kitchen (sunlight is the stove, water and carbon dioxide are the ingredients, glucose is the food), then introduce the scientific terminology, and end with a connection to why this matters for all life on Earth. This narrative approach to explanation is something AI does well when prompted specifically.',
      'Case studies grounded in Indian contexts are particularly useful and particularly hard to find in existing textbooks. You can use AI to generate case studies that feel real to your students. A case study about water management for an Environmental Science class could be set in a village in Andhra Pradesh dealing with both monsoon flooding and summer water scarcity. A case study about economics could explore the decision-making of a small business owner in a local market. These contextualised cases make abstract concepts tangible.',
      'AI can also help create materials in formats you might not have considered. Dialogues between characters that illustrate a concept through conversation. "What would happen if" scenarios that encourage speculative thinking. Comparison charts that lay out two approaches side by side. Timelines with explanatory annotations. Graphic organiser templates with pre-filled examples. Each of these is a different way of presenting information, and AI can generate them quickly once you know how to ask.',
      'The quality control principle from the assessment session applies here too. AI-generated content needs review. The facts need checking. The language level needs to match your students. The examples need to resonate with their context. But the first-draft speed of AI means you can spend your time refining rather than creating from scratch, and that is a significant shift in how you allocate your preparation time.',
      'There is one more thing worth noting. AI-generated content can sometimes feel generic or formulaic, especially if you use simple prompts. The antidote is specificity. The more you tell the AI about your students, your classroom constraints, and your pedagogical preferences, the more original and useful the output becomes. A prompt that says "create a worksheet on fractions" will give you something forgettable. A prompt that says "create a worksheet on adding fractions for Class 6 students who understand the concept but keep making errors with unlike denominators, using examples from a school tuck shop where items cost fractions of rupees" will give you something your students will actually engage with.',
      'When you get to the session, you will likely have time to create several types of content using AI. Think in advance about what type of content you most need for your next week of teaching. That way, you leave the session with something you can actually use.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'The biggest constraint on good teaching is often not knowledge or skill but time. You know that a case study would be more engaging than a lecture. You know that a scaffolded worksheet would help struggling students more than a list of problems. But creating those materials from scratch, for every lesson, is not realistic when you are teaching five periods a day. AI shifts this equation. Creating a first draft of a contextualised case study or a scaffolded worksheet takes minutes, not hours. You still need to review and refine it, but the total time is dramatically less.',
        'This also means you can experiment more. If you have always wanted to try a dialogue-based lesson or a "what would happen if" scenario but never had time to create one, AI removes that barrier. You can try new formats, see what works with your students, and iterate quickly.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher asks AI to "create a worksheet on the digestive system." The result is a list of ten recall questions like "Name the enzyme that breaks down starch." How could the teacher improve the prompt to get a more engaging worksheet?',
        options: [
          'Ask for twenty questions instead of ten',
          'Specify the worksheet structure: start with a review question, include a guided example with hints, add practice problems with decreasing support, and end with a challenge question',
          'Ask a different AI tool',
          'Add "make it interesting" to the prompt',
        ],
        correctIndex: 1,
        explanation: 'Specifying the structure, scaffolding approach, question types, and cognitive levels transforms the output from a generic recall exercise into a thoughtful learning tool. The AI follows your structure. If you do not specify one, it defaults to the simplest format.',
      },
      {
        question: 'A teacher wants to create a case study about environmental pollution for Class 8, set in a context their rural students would recognise. Which prompt approach would work best?',
        options: [
          '"Write a case study about pollution"',
          '"Write a case study about a village near a river where a new factory has started releasing waste into the water. The village students use the river for drinking and bathing. Explore the conflict between jobs and health, and end with discussion questions"',
          '"Write about pollution in India"',
          '"Make a PowerPoint about pollution"',
        ],
        correctIndex: 1,
        explanation: 'The second prompt provides a specific, relatable setting (village, river, factory), a clear conflict (jobs vs health), and a defined output structure (case study with discussion questions). This gives the AI enough context to produce something that will resonate with the students\' actual experience.',
      },
    ],
  },
  {
    id: 16,
    title: 'Data-Informed Teaching: Google Looker Studio (Part 1)',
    programmeRef: 'Programme Session 16: Reading learning analytics, spotting patterns',
    description: 'What learning analytics means, what data can and cannot tell you, and preparing for Looker Studio.',
    body: [
      'This session and the next are about something that sounds technical but is actually deeply practical: using data to make better decisions about your teaching. The session will likely use Google Looker Studio, a data visualisation tool, to help you see patterns in student data. But before you touch any tool, it helps to understand what "data-informed teaching" actually means.',
      'You are already data-informed, whether you realise it or not. When you notice that seven students got the same question wrong on a test, you are using data. When you observe that attendance drops every Friday afternoon, you are using data. When you remember that a particular student always struggles with word problems but does well with equations, you are using data. The difference between informal observation and formal data analysis is scale and visibility. You can hold maybe twenty or thirty patterns in your head. A tool can hold thousands.',
      'Learning analytics is the formal term for collecting and analysing data about how students learn. In its simplest form, this means looking at test scores, attendance records, assignment completion rates, and similar metrics to identify patterns. Which topics are most students struggling with? Which students are consistently falling behind? Is there a relationship between attendance and performance? These are questions that data can help answer.',
      'But here is an important point that the session is likely to cover and that is worth understanding before you walk in: data tells you what is happening, not why. If the data shows that thirty percent of students failed the unit test on fractions, it does not tell you why. Was the teaching unclear? Was the test too hard? Did those students miss the key lesson? Were they distracted by something happening outside school? Data identifies the pattern. You, the teacher, interpret it.',
      'Google Looker Studio is a tool that connects to data sources (like spreadsheets) and creates visual dashboards: bar charts, line graphs, tables with filters. You do not need to be a spreadsheet expert to use it. You need to understand what questions to ask. If you give Looker Studio a spreadsheet with student names, test scores across three units, and attendance data, it can show you a chart of score trends over time, highlight students whose scores dropped between units, and let you filter by attendance to see if there is a pattern.',
      'Before the session, think about what data you already have access to. Most teachers have test scores, attendance records, and assignment completion data, even if it is in a register rather than a spreadsheet. Think about what questions you would ask if you could see all that data laid out visually. Which students are improving? Which are declining? Is there a subject or topic where the whole class struggled? Are there patterns you suspect but have never been able to confirm?',
      'There is also an important caution. Data can be misleading if you are not careful. A student who scores well on tests might still not be understanding deeply, they might just be good at memorising. A student with low attendance might be dealing with family responsibilities, not disengagement. Numbers do not capture context, and context is what makes your interpretation as a teacher essential. Data-informed teaching is not about letting numbers make decisions. It is about letting numbers inform the decisions you make.',
      'The schedule allocates two sessions to this topic, which tells you it is important and that there will be hands-on practice. Coming in with a clear sense of what questions you want to answer with data will make the hands-on work much more productive.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'Most teachers have a general sense of how their class is doing, but data visualisation can reveal patterns you would miss. Maybe the top ten students are improving but the middle group is stagnating. Maybe scores in one unit are consistently lower across all sections, suggesting the content or assessment needs rethinking. Maybe a particular group of students always dips after a school break. These patterns are invisible in raw numbers but become obvious in a well-designed chart.',
        'Data also helps you have more productive conversations with parents, administrators, and colleagues. Instead of "I think some students are struggling," you can say "twelve out of forty students scored below the class average on all three unit tests, and nine of those twelve also have attendance below seventy percent." That specificity changes the nature of the conversation and makes it easier to advocate for the interventions your students need.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher looks at a Looker Studio dashboard and sees that a student\'s test scores have dropped steadily over three months. The data alone tells the teacher:',
        options: [
          'The student is not studying enough',
          'The student has a learning disability',
          'That the student\'s scores have dropped, but not why, so further investigation is needed',
          'The teaching quality has declined',
        ],
        correctIndex: 2,
        explanation: 'Data tells you what is happening (scores are dropping) but not why. The reasons could range from personal issues to a gap in foundational skills to disengagement. The teacher needs to investigate further, possibly by talking to the student, reviewing their work, or checking other data points like attendance.',
      },
      {
        question: 'A school has test score data for five hundred students across three terms, stored in a spreadsheet. What would be the most valuable first step in a Looker Studio dashboard?',
        options: [
          'Creating a leaderboard ranking all students from highest to lowest score',
          'Visualising score trends over the three terms to identify which students are improving, stable, or declining',
          'Calculating the average score for the whole school',
          'Printing all the data in a table format',
        ],
        correctIndex: 1,
        explanation: 'Trend analysis is the most actionable visualisation. A single average hides all the variation. A leaderboard ranks but does not inform teaching decisions. Seeing trends lets you identify students who need intervention (declining), students who are thriving (improving), and topics where the whole class struggled.',
      },
    ],
  },
  {
    id: 17,
    title: 'Data-Informed Teaching: Google Looker Studio (Part 2)',
    programmeRef: 'Programme Session 17: Spotting patterns, designing interventions',
    description: 'Moving from data patterns to classroom action, and the principles of good educational data use.',
    body: [
      'The first Looker Studio session is about seeing patterns. This second session is about acting on them. Data is only as useful as the decisions it informs. A beautiful dashboard that nobody uses to change anything is just a decoration.',
      'The bridge between data and action is a simple question: "Now that I see this pattern, what will I do differently?" If the data shows that twenty percent of your class consistently scores below average on application questions but does fine on recall questions, the action might be to spend more class time on application activities. If the data shows a cluster of students whose attendance is above ninety percent but whose scores are below average, the action might be to check whether those students have a foundational gap that regular attendance is not fixing.',
      'There is a concept called "data-driven" teaching that sounds good but can be harmful. Data-driven implies that data makes the decisions. It does not. You make the decisions. Data informs them. This distinction matters because data can be incomplete, biased, or misleading. A data-driven approach that automatically places students into tracks based on test scores might miss the student who tests poorly due to anxiety but understands deeply. A data-informed approach uses the test scores as one input alongside teacher observation, student conversations, and professional judgement.',
      'Here are some practical patterns to look for when you work with educational data. First, look for divergence between attendance and performance. Students with high attendance and low performance may need a different kind of support than students with low attendance and low performance. Second, look for topic-specific patterns. If most students score well overall but struggle on one specific topic, the issue might be with how that topic was taught or assessed, not with the students. Third, look for changes over time. A student who was performing well but has started declining is a different situation from a student who has been struggling consistently.',
      'When designing interventions based on data, keep them specific and time-bound. "I will give extra support to struggling students" is not an intervention. "I will run a 20-minute remedial session on fractions every Tuesday for the next four weeks for the eight students who scored below 40 on the fractions unit test" is an intervention. It is specific (fractions), time-bound (four weeks), targeted (eight specific students), and measurable (you can re-test after four weeks to see if it worked).',
      'One of the most valuable things data can do is help you evaluate your own teaching. If you taught the same topic to two sections and one section scored significantly lower, the data is telling you something about the delivery, not the students. This is not comfortable, but it is useful. The willingness to let data challenge your assumptions, about which students are "smart," about which topics are "easy," about how effective your teaching methods are, is what makes data-informed teaching genuinely powerful.',
      'When you get to the session, you might work with sample datasets and practice building dashboards. Think of the data you wish you had about your own classroom. What would help you teach better? That question will guide you toward building dashboards that are actually useful rather than just visually impressive.',
      'The goal by the end of these two sessions is not to make you a data scientist. It is to make you comfortable reading a chart, asking the right questions about what it shows, and translating patterns into classroom actions. Those are skills that compound over time. Every term, every year, you get better at seeing patterns and acting on them.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'The real value of learning analytics is not in the technology. It is in the habit of looking at evidence before making decisions. Once you develop this habit, you start noticing patterns everywhere, even without a dashboard. But the dashboard makes it faster, more systematic, and shareable. You can show your principal evidence that a programme is working or that certain students need support. You can show parents concrete trends rather than vague impressions.',
        'This is also a skill that positions you for leadership. As schools increasingly adopt data tools, teachers who can interpret data and translate it into action will be the ones shaping how those tools are used. You will not just be a user of the system. You will be the person who decides what the system should measure and what actions should follow.',
      ],
    },
    quickCheck: [
      {
        question: 'Data shows that 80% of a class passed the unit test, so the school declares the topic "successfully taught." A teacher notices that most of the 20% who failed also failed the same topic last term. What does this suggest?',
        options: [
          'The teaching is fine since 80% passed',
          'The 20% are not capable of learning this topic',
          'There may be a persistent foundational gap in a specific group of students that passing rates alone do not reveal, and targeted intervention is needed',
          'The test was too easy for the 80% and too hard for the 20%',
        ],
        correctIndex: 2,
        explanation: 'Aggregate passing rates can mask persistent gaps for specific students. The fact that the same students failed the same topic twice suggests a foundational gap that regular classroom instruction is not addressing. This group needs targeted intervention, not just more of the same teaching.',
      },
      {
        question: 'A teacher designs an intervention: "I will help struggling students." What is missing from this plan?',
        options: [
          'Nothing, the intention is clear',
          'Specificity: which students, what topic, what format, how often, for how long, and how they will measure if it worked',
          'A budget for extra resources',
          'Approval from the principal',
        ],
        correctIndex: 1,
        explanation: 'Good interventions are specific (which students, what topic), time-bound (how long), structured (what format, how often), and measurable (how will you know if it worked). Without these details, an intervention is just a good intention that is hard to execute or evaluate.',
      },
    ],
  },
];
