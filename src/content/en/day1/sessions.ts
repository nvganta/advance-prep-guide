import { Session } from '@/lib/types';

export const day1Sessions: Session[] = [
  {
    id: 1,
    title: 'Overview of AI: Defining AI, GenAI, Agentic AI',
    programmeRef: 'Programme Session 1: Exploring the fundamentals of AI',
    description: 'What AI actually means, and why it is not one thing but a family of technologies.',
    body: [
      'Artificial intelligence is not a single technology. It is a family of technologies that allow machines to do things that would normally require human intelligence. Things like understanding language, recognising images, making predictions, and generating new content.',
      'Think of it this way. You already use AI every day, even if you do not know it. When your phone suggests the next word as you type a message, that is AI. When YouTube recommends a video based on what you watched before, that is AI. When Google Translate converts an English sentence into Telugu, that is AI. These are all different types of AI doing different things.',
      'The sessions you are preparing for will use three terms a lot: AI, Generative AI, and Agentic AI. Here is what each one means.',
      'AI, in the broadest sense, refers to any system that can perform tasks that usually require human thinking. A calculator is not AI, because it follows fixed rules. But a system that can look at a student\'s essay and estimate what grade it deserves? That requires something closer to judgement. That is AI.',
      'Generative AI, often shortened to GenAI, is a specific type of AI that creates new content. It can write text, generate images, compose music, or produce code. ChatGPT is the most well-known example. When you ask ChatGPT to "write a lesson plan for Class 7 Science on photosynthesis," it does not search the internet for an existing lesson plan. It generates a new one, word by word, based on patterns it learned from vast amounts of text. That generation, that ability to create something new, is what makes it "generative."',
      'Agentic AI is the newest term in this family, and it refers to AI systems that can take actions on their own. Instead of just answering a question, an agentic AI can plan a sequence of steps, use different tools, and complete a task with minimal human guidance. Imagine asking an AI not just to "write a quiz" but to "create a quiz, check it against the syllabus, format it as a PDF, and email it to my students." That multi-step, tool-using, goal-directed behaviour is what makes it "agentic."',
      'Now, here is the part that matters most for you as a teacher. AI is not magic. It is pattern recognition at massive scale. Every AI system, no matter how impressive, works by finding patterns in data. It does not understand things the way you do. It does not care about your students the way you do. It is a tool, and like every tool, its value depends entirely on how it is used.',
      'There is a fear that comes up in almost every training like this, and it is worth addressing directly. Will AI replace teachers? No. AI cannot do what you do. It cannot read the room when a student is struggling. It cannot adjust a lesson on the fly because it noticed half the class looks confused. It cannot build the trust that makes a student willing to ask a question they are embarrassed about. What AI can do is handle some of the repetitive, time-consuming parts of teaching, giving you more time for the parts that actually need a human being.',
      'The session is likely to explore these three categories in more detail, with demonstrations and examples. The goal of this prep is just to make sure you walk in knowing the basic vocabulary. You know what AI means. You know what GenAI means. You know what Agentic AI means. That is already more than most people know, and it is enough to start.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'Understanding these three categories helps you evaluate AI tools when you encounter them. If someone tells you "this app uses AI to grade essays," you can now ask: is it using pattern matching to check grammar, or is it using generative AI to provide written feedback? Those are very different things with very different reliability.',
        'It also helps you talk about AI with your colleagues and students honestly. Instead of either fearing it or treating it as magical, you can say: "This is a tool that finds patterns in data. Let me show you what it does well and where it falls short." That kind of grounded, honest framing is exactly what students need from their teachers right now.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher asks ChatGPT to write five multiple-choice questions on the water cycle for Class 6. The tool creates brand new questions that did not exist before. This is an example of:',
        options: [
          'Traditional AI, because it is answering a question',
          'Generative AI, because it is creating new content',
          'Agentic AI, because it is completing a task',
          'Not AI at all, since teachers can do this too',
        ],
        correctIndex: 1,
        explanation: 'This is Generative AI. The key feature of GenAI is that it creates new content rather than retrieving existing content. The fact that a teacher can also do this does not change what the tool is doing.',
      },
      {
        question: 'An AI system automatically identifies students who are falling behind in maths, creates personalised practice worksheets for each of them, and sends the worksheets to their parents via SMS, all without the teacher having to do each step manually. This is closest to:',
        options: [
          'Traditional AI',
          'Generative AI',
          'Agentic AI',
          'None of the above',
        ],
        correctIndex: 2,
        explanation: 'This is Agentic AI. The system is not just generating content or making a single prediction. It is planning a multi-step workflow (identify, create, send) and executing it with minimal human intervention. That goal-directed, multi-step behaviour is the hallmark of agentic AI.',
      },
    ],
  },
  {
    id: 2,
    title: 'Solving Problems Using AI: Different Areas of AI',
    programmeRef: 'Programme Session 2: Learning the technologies behind AI',
    description: 'The four main areas of AI and what each one does, with examples from your classroom.',
    body: [
      'Now that you know AI is a family of technologies, the natural next question is: what are the members of this family? The session is likely to cover four main areas, and getting a rough mental map of them before you walk in will make the sessions much easier to follow.',
      'The four areas are Natural Language Processing (NLP), Computer Vision, Machine Learning, and Data Science. Think of them as four different capabilities that AI systems can have. Some systems use one. Some use several. But understanding what each one does gives you a vocabulary for thinking about any AI tool you encounter.',
      'Natural Language Processing, or NLP, is how machines work with human language. When you type a message in English and Google Translate converts it to Hindi, that is NLP. When a chatbot answers your question about a bank balance, that is NLP. When an AI tool reads a student\'s essay and suggests improvements, that is NLP. The "language" in NLP covers text and speech in any language, not just English.',
      'For your classroom, NLP is probably the most immediately relevant area. It powers tools that can help with grading essays, generating questions from a textbook chapter, translating content between languages, and creating personalised feedback for students. We cover this in more detail in the Session 3 prep.',
      'Computer Vision is how machines interpret images and videos. When your phone unlocks by recognising your face, that is computer vision. When Google Photos groups all your photos by the people in them, that is computer vision. In education, computer vision can recognise handwritten text, analyse diagrams students have drawn, or even track engagement by reading facial expressions in a classroom video, though that last use raises serious ethical questions we will get to later.',
      'Machine Learning, often shortened to ML, is the engine that powers most modern AI. It is how machines learn from examples instead of being told explicit rules. Day 2 covers this in depth, so for now, just understand the core idea: instead of a programmer writing rules like "if the score is below 40, the student has failed," a machine learning system looks at thousands of examples of student performance and figures out its own patterns. Sometimes those patterns are better than anything a human could write. Sometimes they are worse. The quality depends entirely on the data.',
      'Data Science is the practice of collecting, cleaning, analysing, and interpreting data to find useful insights. It is not always AI in the strict sense, but it is deeply connected. In education, data science is what happens when you look at attendance records, test scores, and assignment completion rates and try to understand which students need extra support. AI tools can make this process faster and more powerful, but the core skill is asking the right questions of your data.',
      'Here is the important thing: these four areas overlap constantly. A tool that reads a student essay (NLP) and predicts their exam score (ML) is using both NLP and Machine Learning. A tool that analyses classroom video (Computer Vision) and generates a report on student engagement (NLP + Data Science) is using three areas at once. Real AI tools are rarely just one thing.',
      'You do not need to become an expert in any of these areas. You need to know enough to have a working mental map. When someone shows you an AI tool and says "it will transform your teaching," you should be able to ask: what kind of AI does this use? What data does it need? What are its limitations? Those questions come from knowing the territory, and now you know the territory.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'Knowing these four areas helps you evaluate any AI tool someone recommends to you. If a vendor says "our AI tool improves student learning," you can ask: does it use NLP to give feedback on writing? Does it use ML to predict which students need help? Does it use Computer Vision to analyse lab work? The more specific your questions, the better you can judge whether a tool is genuinely useful or just using "AI" as a marketing term.',
        'It also helps you see opportunities. When you are spending three hours writing personalised feedback on forty essays, you might think: "NLP tools could help me draft this feedback faster, so I can spend more time actually talking to students about their writing." That is not replacing your job. That is using the right tool for the right task.',
      ],
    },
    quickCheck: [
      {
        question: 'A school uses a tool that reads handwritten answer sheets and converts the text into typed format for easier grading. Which two areas of AI is this tool most likely using?',
        options: [
          'Data Science and Machine Learning',
          'Computer Vision and Natural Language Processing',
          'Machine Learning and Computer Vision only',
          'NLP and Data Science',
        ],
        correctIndex: 1,
        explanation: 'The tool first uses Computer Vision to "see" and interpret the handwritten text in the image. Then it uses NLP to process the handwritten words into typed text. This is a common example of two AI areas working together.',
      },
      {
        question: 'A teacher notices that a new app claims to "use AI to identify at-risk students." Based on what you have read, which area of AI is this most likely relying on?',
        options: [
          'Computer Vision, because it watches students',
          'NLP, because it reads student essays',
          'Machine Learning, because it finds patterns in student data to make predictions',
          'Generative AI, because it creates student profiles',
        ],
        correctIndex: 2,
        explanation: 'Identifying at-risk students by analysing patterns in data, such as grades, attendance, and assignment submissions, is a classic Machine Learning task. The system learns from historical data what patterns are associated with students who struggle, and then applies those patterns to current students.',
      },
    ],
  },
  {
    id: 3,
    title: 'NLP: How Machines Understand Text',
    programmeRef: 'Programme Session 3: NLP Advanced for Educators',
    description: 'How machines process language, and what this means for grading, feedback, and question generation.',
    body: [
      'Natural Language Processing is probably the area of AI that will be most useful to you as a teacher. It is the technology behind every AI tool that works with text, from chatbots to essay graders to translation apps. Understanding how it works, even at an intuitive level, will help you use these tools better and spot their limitations.',
      'Here is the core idea. Machines do not understand language the way you do. When you read a sentence like "The student struggled with fractions," you understand what "struggled" means because you have years of experience with students, with learning, with the feeling of not getting something. A machine has none of that. What it has is patterns.',
      'NLP systems work by processing enormous amounts of text and finding statistical patterns. They learn that the word "struggled" often appears near words like "difficult," "challenge," "failed," and "frustration." They learn that "fractions" appears near "maths," "denominator," "numerator," and "half." By mapping these associations across billions of words, the system builds a mathematical model of how language works. Not a true understanding, but a remarkably useful approximation of one.',
      'Think of it like this. Imagine a person who has never eaten food but has read every restaurant review ever written. They could tell you which restaurants are good, what dishes are popular, and even write a convincing review of a meal they have never had. They would sound like they understand food. But they have never tasted anything. NLP systems are like that person. They are extraordinarily good at working with the patterns of language without actually understanding meaning the way humans do.',
      'For education, NLP powers several types of tools. Question generation tools can read a chapter from your textbook and generate quiz questions, comprehension questions, or discussion prompts. Essay feedback tools can read student writing and suggest improvements to grammar, structure, and clarity. Translation tools can convert content between languages, making resources available to students who learn better in their mother tongue. Summarisation tools can take a long document and create a shorter version that captures the key points.',
      'But here is where honesty matters. NLP tools make mistakes, and the mistakes can be subtle. A question generator might create a question that is grammatically perfect but factually wrong. An essay grader might give high marks to a well-structured response that contains incorrect information, because it is evaluating language patterns, not truth. A translation tool might produce text that is technically accurate but sounds unnatural in the target language, because it does not understand the cultural context.',
      'The pattern you should remember is this: NLP tools are good at form but unreliable on content. They can tell you if a sentence is well-written. They struggle to tell you if a sentence is true. This means they are useful as first-pass tools, things that help you draft, review, or generate starting points, but they always need a human (you) checking the actual substance.',
      'The session is likely to include live demonstrations of NLP tools working with educational content, and you may get to experiment with them yourself. The goal of this prep is to help you walk in with realistic expectations: these tools are genuinely powerful, but they are not infallible, and knowing their limits makes you a better user of them.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'If you teach forty-five students and each one submits an essay, reading all of them carefully takes hours. An NLP tool can give you a first pass, flagging grammar issues, noting structural problems, and even suggesting feedback. This does not replace your reading. It gives you a starting point so you can focus your time on the substantive feedback that only a teacher can provide.',
        'Understanding that NLP works on patterns, not understanding, also helps you teach your students about AI literacy. When they see an AI-generated answer that sounds confident but is wrong, you can explain why: the machine is good at sounding right, but it does not actually know things. That is a lesson that goes far beyond these sessions.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher uses an AI tool to generate five comprehension questions from a Class 8 Hindi chapter. The questions are well-phrased but one of them asks about a character who does not appear in the chapter. This mistake happened because:',
        options: [
          'The AI is poorly designed and should be avoided',
          'The AI works on language patterns and can generate plausible-sounding but factually incorrect content',
          'The AI was trained on the wrong data',
          'Hindi is harder for AI to process than English',
        ],
        correctIndex: 1,
        explanation: 'NLP systems generate text based on language patterns, not factual understanding. A question about a non-existent character can be perfectly grammatical and structurally similar to correct questions. The AI does not "know" what is in the chapter. This is why teacher review of AI-generated content is essential.',
      },
      {
        question: 'An NLP tool reads student essays and highlights sentences with grammatical errors. A colleague says this proves AI understands language just like humans do. How would you respond?',
        options: [
          'Yes, grammar checking shows true language understanding',
          'No, the AI recognises patterns in correct grammar without understanding meaning the way humans do',
          'It depends on which language the essay is written in',
          'The AI understands grammar but not vocabulary',
        ],
        correctIndex: 1,
        explanation: 'Grammar checking is pattern recognition: the AI has learned statistical patterns of correct grammar from billions of sentences. It can spot deviations from those patterns without understanding what the words mean. This is useful but fundamentally different from human comprehension.',
      },
    ],
  },
  {
    id: 4,
    title: 'Computer Vision: Seeing and Understanding Images',
    programmeRef: 'Programme Session 4: How AI reads images/videos; classroom uses',
    description: 'How AI processes images pixel by pixel, and what that means for handwriting, diagrams, and accessibility.',
    body: [
      'Computer Vision is the area of AI that deals with images and videos. If NLP is about how machines handle language, Computer Vision is about how machines handle what they "see." And just like NLP, the way machines see is fundamentally different from the way you do.',
      'When you look at a photograph of a student\'s handwritten answer, you instantly see letters, words, diagrams, maybe even the student\'s mood from how rushed the handwriting looks. A machine sees none of that. It sees a grid of tiny coloured squares called pixels. Each pixel has a number representing its colour. A machine learning system trained on millions of images has learned which patterns of pixels correspond to the letter "A," which patterns look like a circle, and which patterns suggest a human face.',
      'The process works in layers. The first layer might detect simple edges, places where the colour changes sharply. The next layer combines edges into shapes like lines and curves. The next layer combines shapes into recognisable objects like letters or faces. Each layer builds on the one before it, moving from simple patterns to complex recognition. This layered approach is what makes modern computer vision so powerful.',
      'In education, Computer Vision has some practical applications. Handwriting recognition can convert handwritten student work into typed text, which is useful for documentation and for making student work searchable. Diagram analysis can evaluate whether a student has drawn a circuit diagram or a biological cell correctly. Accessibility tools can describe images aloud for students with visual impairments.',
      'But there is an important concept that Computer Vision helps illustrate, and it applies to all of AI: bias in training data. A computer vision system learns to recognise things from the images it was trained on. If the training data mostly contains images of fair-skinned faces, the system will be less accurate at recognising darker-skinned faces. This is not a theoretical concern. It has happened in real products, with real consequences.',
      'For handwriting recognition, the same principle applies. If a system was trained mostly on English handwriting, it will struggle with Telugu or Hindi scripts. If it was trained on neat, careful handwriting, it will struggle with the rushed handwriting of a student writing under exam pressure. The training data shapes what the system can and cannot do.',
      'This concept of bias through training data is one of the most important ideas in this whole area. It applies to every AI system you will ever use. When an AI tool does not work well for your students or your context, it is often because your context was not well-represented in the data the system was trained on. Understanding this helps you evaluate tools critically rather than assuming the tool is always right.',
      'The session is likely to include demonstrations of computer vision tools in action. As you watch, keep the training data question in mind: what images was this system trained on, and does that include images from my kind of classroom?',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'If your school starts using a tool that scans and grades handwritten answer sheets, you now know to ask: was this trained on handwriting samples from students like mine? Does it handle Telugu script? Does it work with the kind of rough paper and pencils my students use? These are not technical nitpicks. They are the difference between a tool that actually helps and one that creates more problems than it solves.',
        'The concept of training data bias also gives you a powerful teaching tool. You can show students how AI "sees" differently from humans, and use that as a starting point for conversations about fairness, representation, and the importance of diverse data. These are lessons that prepare students for a world where AI systems increasingly affect their lives.',
      ],
    },
    quickCheck: [
      {
        question: 'A school buys a handwriting recognition tool trained mostly on English handwriting. When used on Telugu answer sheets, its accuracy drops significantly. The most likely reason is:',
        options: [
          'Telugu is an inherently harder language for computers',
          'The tool was not trained on enough Telugu handwriting samples, so it does not recognise the patterns well',
          'Computer vision cannot work with non-English scripts',
          'The students\' handwriting is too poor for any tool',
        ],
        correctIndex: 1,
        explanation: 'Computer Vision systems learn from the data they are trained on. If the training data did not include sufficient Telugu handwriting, the system has not learned the patterns specific to Telugu script. This is a training data problem, not a language problem. A system trained on Telugu handwriting would work well with Telugu.',
      },
      {
        question: 'A teacher hears that "AI can now grade diagrams." Knowing what you know about how computer vision works, which of these is the most realistic expectation?',
        options: [
          'AI can perfectly grade any diagram a student draws',
          'AI can check if a diagram matches a reference pattern, but may struggle with creative or unconventional approaches',
          'AI cannot evaluate diagrams at all',
          'AI grades diagrams by reading the labels only',
        ],
        correctIndex: 1,
        explanation: 'Computer vision compares patterns. It can check whether a student\'s diagram has the expected components in roughly the right arrangement. But it works by matching against patterns it has seen before, which means it may not handle creative, unusual, or unconventional responses well. Teacher judgement remains essential for evaluating thinking, not just structure.',
      },
    ],
  },
];
