import { Session } from '@/lib/types';

export const day3Sessions: Session[] = [
  {
    id: 9,
    title: 'AI Literacy: How AI Really Works Without the Maths',
    programmeRef: 'Programme Session 9: Model limitations, hallucinations, bias, reliability',
    description: 'Why AI says wrong things confidently, and how to read its outputs critically.',
    body: [
      'This might be the most important session of the lot. Not because it teaches you a new tool or technique, but because it teaches you when not to trust the tools. Everything you learn about prompting, curriculum design, and assessment with AI in the sessions that follow depends on your ability to read AI output critically. And that starts with understanding why AI makes mistakes.',
      'Here is the core problem. AI systems, especially large language models like ChatGPT, are designed to produce text that sounds confident and fluent. They are trained on billions of words of human writing, and they have learned to mimic the patterns of authoritative, well-structured prose. The result is that when an AI tool gives you an incorrect answer, it delivers that incorrect answer with the same polished confidence as a correct one. There is no stammer, no hesitation, no "I am not sure about this." The wrong answer sounds just as good as the right one.',
      'This phenomenon is called hallucination, and the name is worth understanding. When an AI hallucinates, it generates information that is plausible-sounding but factually wrong. It might tell you that a historical event happened in 1947 when it actually happened in 1952. It might attribute a quote to Mahatma Gandhi that was actually said by someone else. It might describe a scientific process with one step subtly wrong. In each case, the text reads perfectly. The grammar is fine. The structure is logical. The only problem is that the facts are incorrect.',
      'Why does this happen? Because language models do not have a database of verified facts that they check against. They generate text by predicting the most likely next word, based on the patterns in their training data. If a particular combination of words is statistically likely, the model will produce it, regardless of whether it is factually accurate. The model does not know what is true. It knows what sounds true.',
      'For teachers, this has a very specific implication. If you use AI to generate quiz questions, lesson plans, or explanations for your students, you cannot simply copy and paste the output. You must verify it. Every fact, every date, every name, every scientific claim needs to be checked against a source you trust. This is not because AI tools are bad. It is because they are designed to generate fluent text, not to be encyclopaedias.',
      'There is a second issue that is equally important: bias. AI models learn from data that was created by humans, and humans have biases. If the training data contains more examples of men in leadership roles and women in supporting roles, the model will reproduce that pattern. If the training data over-represents certain cultures, religions, or perspectives, the model\'s outputs will reflect that imbalance. In an Indian educational context, this can show up in subtle ways. An AI tool might consistently suggest examples that feel urban and English-medium, because that is what most of its training data looks like. It might not naturally think of examples from a government school in a small town in Telangana.',
      'The third concept to understand is the difference between confidence and correctness. When you talk to a knowledgeable person, their confidence usually correlates with their knowledge. If they are uncertain, they say so. AI does not work this way. An AI model is equally confident whether it is right or wrong. It has no internal measure of "I am sure about this" versus "I am guessing." This means you cannot use the tone of the response to judge its accuracy. You need to evaluate the content itself.',
      'Here is a practical framework for reading AI output critically. First, check the facts independently, especially dates, names, statistics, and specific claims. Second, look for internal consistency: does the response contradict itself anywhere? Third, consider what is missing. AI tends to give confident answers that might leave out important nuances or alternative viewpoints. Fourth, be especially cautious with topics you do not know well, because that is exactly when you are least equipped to catch errors.',
      'When you get to this session, you are likely to see examples of AI hallucinations and bias in educational content. You will probably practice identifying errors in AI-generated material. The goal is not to make you distrust AI. It is to make you a skilled, critical user who knows exactly when to trust and when to verify.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'If you start using AI to help with your teaching, and you will be encouraged to, you need this skill more than any other. The teacher who uses AI without critical evaluation will occasionally give students incorrect information and not even know it. The teacher who reads AI output critically will catch those errors and use AI as what it actually is: a powerful first-draft tool that always needs human review.',
        'This is also a lesson you can pass on to your students. As they grow up in a world full of AI-generated content, the ability to distinguish confident-sounding text from accurate text becomes one of the most important skills they can have. You can model this skill every time you use an AI tool in your classroom.',
      ],
    },
    quickCheck: [
      {
        question: 'You use an AI tool to generate a summary of the Indian independence movement for Class 8. The summary is well-written, flows logically, and reads confidently. A colleague says it must be accurate because it sounds so professional. What is the right response?',
        options: [
          'Agree, because AI tools have access to vast knowledge and are rarely wrong',
          'Disagree, because AI generates text based on language patterns, not factual verification, so confident tone does not indicate accuracy',
          'Check only the dates, since everything else should be fine',
          'Use it as-is but add a disclaimer that it was AI-generated',
        ],
        correctIndex: 1,
        explanation: 'AI models produce equally confident text regardless of accuracy. The professional tone comes from language patterns, not from factual verification. Every claim in AI-generated educational content should be verified independently, especially for student-facing material.',
      },
      {
        question: 'A teacher asks AI to create a story problem for Class 7 maths. The AI generates a problem set in a shopping mall. In a government school where most students have never visited a mall, what should the teacher do?',
        options: [
          'Use it as-is because the maths is what matters, not the setting',
          'Reject AI entirely since it does not understand Indian classrooms',
          'Recognise this as a bias in the training data and adapt the context to something familiar to their students, like a local market or ration shop',
          'Ask the AI to generate the problem in Hindi instead',
        ],
        correctIndex: 2,
        explanation: 'This is an example of training data bias. The AI likely learned from content that over-represents urban, Western contexts. The maths itself might be correct, but the context matters for student engagement. The best approach is to keep the mathematical structure and adapt the setting to your students\' reality.',
      },
    ],
  },
  {
    id: 10,
    title: 'Advanced Prompting: Prompt Frameworks for Teaching',
    programmeRef: 'Programme Session 10: Role-based, rubric-based, Socratic, differentiated prompts',
    description: 'How to design prompts that give you exactly the output you need for your classroom.',
    body: [
      'As we covered in the Session 8 prep, there is a difference between using AI and designing AI interactions. This session is where that idea becomes practical. Prompt design is the skill of writing instructions to an AI system in a way that gets you useful, specific, and relevant output. It is arguably the single most practical skill in this entire course.',
      'A prompt is simply the instruction you give to an AI tool. "Write a lesson plan" is a prompt. "Explain photosynthesis" is a prompt. But as you saw in the AI designer session, the quality of the output depends almost entirely on the quality of the prompt. A vague prompt gives you a generic answer. A well-designed prompt gives you something you can actually use in your classroom tomorrow.',
      'There are several prompt frameworks worth knowing. Here are the ones worth understanding before you walk in.',
      'The Role-Based Prompt assigns the AI a specific role before asking it to do anything. Instead of "write a quiz," you say: "You are an experienced Class 9 Science teacher in a CBSE government school. Your students are comfortable in Telugu but study in English medium. Write a 10-question quiz on the chapter on Force and Laws of Motion, using language that is clear and simple." By giving the AI a role, you shape the voice, complexity, and context of its response.',
      'The Rubric-Based Prompt tells the AI exactly what criteria to follow. This is particularly useful for generating assessments. For example: "Create five short-answer questions on the water cycle for Class 6. Each question should test application, not memorization. The answers should require 3 to 4 sentences. Include one question that connects the water cycle to a real situation students might observe in their village or town." The rubric (application-focused, specific length, real-world connection) constrains the AI and makes the output dramatically better.',
      'The Socratic Prompt asks the AI to generate questions rather than answers. Instead of "explain democracy," you might say: "Generate a series of five questions that would guide a Class 8 student to discover the key principles of democracy through their own thinking. Start with a concrete question about their own experience of rules and fairness, and gradually move toward abstract principles." This is powerful because it produces teaching tools, not content dumps.',
      'The Differentiated Prompt asks the AI to create multiple versions of the same content for different levels. For example: "Explain how the digestive system works. Create three versions: one for a student who is struggling with the basics (use very simple language and a food analogy), one for a student at grade level (standard explanation with proper terminology), and one for an advanced student who needs a challenge (include connections to the circulatory system and a question that requires deeper thinking)." This saves enormous time if you are trying to differentiate instruction for a mixed-ability classroom.',
      'There are two principles that run across all these frameworks. The first is specificity. The more specific your prompt, the more useful the output. Tell the AI the class, the subject, the board (CBSE, state board), the language level of your students, the type of exercise you want, and any constraints. The second principle is iteration. Your first prompt will rarely give you exactly what you want. Read the output, identify what is missing or wrong, and refine your prompt. Good prompt design is a conversation, not a single command.',
      'Here is a practical exercise to try before the session. Pick a topic you teach regularly. Write a prompt using one of the frameworks above. Be as specific as you can about your students, your constraints, and what you want the output to look like. You do not need to actually run the prompt through an AI tool right now. Just writing it is the practice. The session will likely give you a chance to test your prompts live.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'Prompt design is the bridge between knowing about AI and actually using it in your daily teaching. A teacher who masters even two or three of these frameworks can save hours each week on lesson planning, question paper creation, and generating differentiated materials. The key insight is that prompt design is not a technical skill. It is a teaching skill. You are doing what good teachers already do: being specific about what you want, knowing your students, and adapting your approach based on context.',
        'The frameworks also protect you from one of the biggest risks of AI in education: generic, context-free output. A well-designed prompt forces the AI to consider your specific students, your specific syllabus, and your specific constraints. The result is output that actually fits your classroom, not someone else\'s.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher wants to create a worksheet that challenges advanced students while also supporting struggling learners, all on the same topic. Which prompt framework is most appropriate?',
        options: [
          'Role-Based, because the AI needs to act as a teacher',
          'Socratic, because questions work for all levels',
          'Differentiated, because it creates multiple versions for different levels',
          'Rubric-Based, because it sets clear criteria',
        ],
        correctIndex: 2,
        explanation: 'The Differentiated Prompt is designed exactly for this purpose. It asks the AI to produce multiple versions of the same content at different complexity levels, making it the most efficient approach for mixed-ability classrooms.',
      },
      {
        question: 'A teacher writes this prompt: "Make a quiz on history." The output is generic and not useful for their Class 7 state board students. What would improve this prompt the most?',
        options: [
          'Adding "make it good" to the prompt',
          'Using a different AI tool',
          'Adding specifics: the class, board, chapter, question type, language level, and number of questions',
          'Running the same prompt again, since AI gives different answers each time',
        ],
        correctIndex: 2,
        explanation: 'Specificity is the most important factor in prompt quality. Telling the AI the class (7), the board (state board), the chapter, the question types (MCQ, short answer), the language level, and the number of questions transforms a vague prompt into one that produces usable output.',
      },
    ],
  },
  {
    id: 11,
    title: 'Curriculum Co-Creation: AI as Curriculum Co-Designer',
    programmeRef: 'Programme Session 11: Designing lesson plans, units, assessments aligned to Bloom\'s taxonomy',
    description: 'How to collaborate with AI to build lesson plans and units that actually match your syllabus.',
    body: [
      'This session takes the prompting skills you learned and applies them to one of the most time-consuming parts of teaching: curriculum design. Lesson plans, unit plans, assessments, learning objectives. Every teacher knows these are important. Every teacher also knows they take a lot of time to do well. AI can be a genuine co-designer here, not by replacing your judgement but by handling the structural work so you can focus on the pedagogical decisions.',
      'The key concept for this session is Bloom\'s Taxonomy, and it is worth understanding before you walk in. Bloom\'s Taxonomy is a framework that classifies learning objectives by cognitive complexity. There are six levels, from simplest to most complex: Remember, Understand, Apply, Analyse, Evaluate, and Create. A well-designed lesson or assessment should include activities at multiple levels, not just remembering facts.',
      'Here is why Bloom\'s matters for AI-assisted curriculum design. When you ask AI to help you build a lesson plan, you can use Bloom\'s levels as a structure. Instead of "create a lesson plan on fractions," you say: "Create a 40-minute lesson plan on adding fractions for Class 6. Include one activity at the Remember level (recalling what fractions are), one at the Understand level (explaining why we need a common denominator), one at the Apply level (solving practice problems), and one at the Analyse level (comparing two different methods of adding fractions to see which is more efficient)." This structure ensures the lesson has depth, not just coverage.',
      'The collaboration between you and AI in curriculum design works best when you bring the what and the AI helps with the how. You know what your students need to learn (from the syllabus), what they already know (from your experience with them), and what challenges they typically face (from your classroom reality). The AI can help generate specific activities, examples, explanations, and assessments that fit the framework you provide.',
      'Here is a worked example. Suppose you teach Class 8 Science and you need a lesson plan for the chapter on Light. You might prompt the AI like this: "I teach Class 8 Science in a government school. The chapter is on Light: reflection and refraction. My students are comfortable with basic concepts of light travelling in straight lines. I have 45 minutes, a blackboard, and a few mirrors from the lab. Help me design a lesson plan that includes a 5-minute warm-up connecting light to something they see daily, a 15-minute explanation of reflection with a demonstration, a 10-minute guided activity where students predict what they will see in different mirror arrangements, a 10-minute wrap-up with three quick check questions at different Bloom\'s levels, and a 5-minute preview of what comes next."',
      'Notice what the teacher brought to this prompt: knowledge of the students, the constraints (45 minutes, blackboard, mirrors), the structure they want, and the pedagogical approach (prediction, demonstration, multiple Bloom\'s levels). The AI fills in the specific content within that teacher-defined framework. This is co-design. Neither the teacher nor the AI could produce as good a result alone.',
      'One important caution. AI-generated lesson plans need the same critical review as any AI output. Check that the content is accurate, that the examples are appropriate for your students\' context, and that the timing is realistic. AI tends to be optimistic about how much can fit into a class period. If the AI suggests covering five topics in 45 minutes and your experience says three is more realistic, trust your experience.',
      'The session is likely to involve designing actual lesson plans with AI. Coming in with an understanding of Bloom\'s Taxonomy and the co-design approach means you can jump straight into the creative part instead of spending the first half of the session understanding the framework.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'Curriculum design is where most teachers spend their invisible hours: the work that happens after school, on weekends, during holidays. AI co-design does not eliminate this work, but it can significantly reduce the time spent on the structural parts. Generating a first draft of a lesson plan, creating aligned assessments, producing differentiated activities: these are tasks where AI can save you real time, freeing you to focus on the parts that require your professional judgement.',
        'The Bloom\'s alignment approach also helps you elevate the cognitive demand of your lessons. Many teachers, under time pressure, default to activities at the Remember and Understand levels. With AI helping to generate activities at the Apply, Analyse, and Create levels, you can consistently push your students toward deeper thinking without spending extra hours on preparation.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher asks AI to "create a lesson plan on photosynthesis." The output is a generic 60-minute plan that does not match their 40-minute period or their students\' level. What went wrong?',
        options: [
          'The AI tool is not good enough for curriculum design',
          'The teacher did not provide enough specifics: time constraint, student level, available resources, or desired structure',
          'Lesson planning cannot be done with AI',
          'The teacher should have used a different prompt framework',
        ],
        correctIndex: 1,
        explanation: 'The prompt lacked specifics. AI produces generic output when given generic input. Adding the time constraint, student level, available resources, Bloom\'s levels to target, and desired lesson structure would have produced a much more usable result.',
      },
      {
        question: 'In Bloom\'s Taxonomy, which level is demonstrated by this activity: "Compare two methods of solving a quadratic equation and explain which is more efficient for different types of problems"?',
        options: [
          'Remember, because students need to recall the methods',
          'Apply, because students are solving equations',
          'Analyse, because students are comparing and evaluating methods',
          'Create, because students are generating new solutions',
        ],
        correctIndex: 2,
        explanation: 'Comparing methods and evaluating their efficiency requires breaking down the approaches, examining their components, and making a judgement. This is the Analyse level of Bloom\'s Taxonomy, which goes beyond simply applying a procedure to examining why and how it works.',
      },
    ],
  },
  {
    id: 12,
    title: 'Assessment Design and Feedback at Scale',
    programmeRef: 'Programme Session 12: AI-powered assessments and personalized feedback',
    description: 'Using AI to generate assessments and personalized feedback, and why teacher review remains essential.',
    body: [
      'Assessment is one of the areas where AI can save teachers the most time and also cause the most harm if used carelessly. This session is about using AI to generate assessments and provide personalised feedback, while maintaining the quality control that students deserve.',
      'Let us start with what AI can do well. It can generate multiple-choice questions quickly and in large quantities. Given a chapter from a textbook, a well-prompted AI can produce twenty MCQs in minutes, something that might take a teacher an hour or more. It can create questions at different difficulty levels, generate distractors (the wrong options in an MCQ) that test common misconceptions, and align questions to specific learning objectives.',
      'AI can also generate rubrics for evaluating open-ended responses. If you need to grade fifty essays on "Why is democracy important?", you can ask AI to create a rubric with clear criteria: argument quality, use of evidence, structure, and language. The AI can even suggest sample responses at different grade levels so you have anchors for your grading.',
      'For personalised feedback, AI opens possibilities that were simply not feasible before. Instead of writing the same comment on twenty papers ("needs more detail"), you can use AI to generate specific, personalised feedback for each student. "Your argument about voting rights is strong, but you haven\'t addressed the counterargument that not all citizens are equally informed. Consider adding a paragraph about how democracies handle this challenge." This level of specificity, for every student, is what AI enables.',
      'Now for the cautious part. AI-generated assessments need teacher review, every time. Here is why. MCQ generators sometimes produce questions with ambiguous wording, where more than one answer could be justified. They sometimes generate factually incorrect distractors. They sometimes create questions that test recall when you wanted application. The AI does not know the difference between a good assessment question and a mediocre one in the same way an experienced teacher does.',
      'There is a specific risk with AI-generated MCQs that is worth knowing. AI tends to follow patterns that make the correct answer predictable. The correct answer might consistently be longer than the others, or it might always be option C, or it might be the only option that uses precise technical language. Students who are test-savvy can sometimes identify the correct answer from these patterns without actually knowing the content. A teacher reviewing the questions would catch this. An unreviewed AI output would not.',
      'For feedback, the risk is different. AI-generated feedback can sound personalised without actually being accurate. It might praise a student for an insight they did not actually demonstrate, or suggest an improvement that does not align with what the student wrote. This happens because the AI is generating plausible feedback, not reading the student\'s work with genuine comprehension.',
      'The practical approach is to treat AI as a first-draft tool for assessments and feedback. Let it generate the raw material. Then review, edit, and refine using your professional judgement. This hybrid approach gives you the speed of AI and the quality of human expertise. Neither alone is as good as both together.',
      'When you get to the session, you are likely to practice generating assessments with AI and reviewing them critically. You might also explore how AI can help with the analysis of assessment data, identifying patterns across your class that help you decide what to reteach, which students need support, and whether your assessment was actually measuring what you intended.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'Assessment creation and feedback are two of the most time-intensive parts of teaching. If you teach multiple sections and each has forty or more students, the hours spent creating question papers and writing feedback can be staggering. AI does not eliminate this work, but it can reduce the time from hours to minutes for the first draft. The time you save on generating assessments can be redirected to the work that matters most: actually reviewing student understanding and adjusting your teaching accordingly.',
        'The critical review habit you develop with AI-generated assessments also makes you better at assessment design overall. When you review AI output for ambiguity, bias, and alignment with learning objectives, you are practising the same skills that improve your own assessment writing.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher uses AI to generate 20 MCQs for a Class 9 test. They notice that the correct answer is consistently the longest option. What should they do?',
        options: [
          'Use the questions as-is because the content is correct',
          'Edit the options so all choices are similar in length, preventing students from guessing based on patterns',
          'Regenerate all questions with a new prompt',
          'Switch to short-answer questions instead',
        ],
        correctIndex: 1,
        explanation: 'Pattern-based guessing is a real risk with AI-generated MCQs. The fix is straightforward: edit the options so the correct answer does not stand out by length, specificity, or language. This is exactly the kind of quality control that makes the teacher\'s review essential.',
      },
      {
        question: 'AI generates personalised feedback for a student\'s essay that praises "the excellent use of historical evidence." But the student\'s essay actually had no historical evidence at all. This is an example of:',
        options: [
          'The AI being confused by the student\'s handwriting',
          'A hallucination, where the AI generates plausible-sounding but inaccurate feedback',
          'The AI grading a different student\'s essay',
          'A technical error that can be fixed by updating the AI tool',
        ],
        correctIndex: 1,
        explanation: 'This is a hallucination in the context of feedback. The AI generated feedback that sounds specific and personalised but does not match the actual content of the student\'s work. This is why AI-generated feedback must be reviewed against the student\'s actual submission before being shared.',
      },
    ],
  },
];
