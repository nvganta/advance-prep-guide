import { Session } from '@/lib/types';

export const day5Sessions: Session[] = [
  {
    id: 18,
    title: 'AI Policy and Governance: Ethics in Real Classrooms',
    programmeRef: 'Programme Session 18: Bias, consent, data privacy, student misuse scenarios',
    description: 'The ethical landscape of AI in education: data privacy, bias, consent, and institutional policies.',
    body: [
      'This session moves from the practical to the principled. You have spent four days learning what AI can do and how to use it. Today you confront a different set of questions: what should AI do? What should it not do? And who decides?',
      'These are not abstract philosophical questions. They are decisions that will affect your students directly. When a school adopts an AI tool that tracks student behaviour, someone decided that was acceptable. When an AI system uses student data to make predictions about their future performance, someone decided what data to collect and who gets to see the results. As a teacher, you are often the person closest to where these decisions land. Understanding the ethical landscape helps you advocate for your students.',
      'Let us start with data privacy, because it is the most immediate concern. Every AI tool that interacts with students collects data. A chatbot records conversations. An adaptive learning platform tracks every click, every wrong answer, every time a student pauses. A grading tool processes student writing. This data is valuable for improving the tools, but it is also sensitive. It reveals learning difficulties, knowledge gaps, behavioural patterns, and sometimes personal information that students share without realising it is being recorded.',
      'The fundamental question is: who owns student data? In India, the legal framework around educational data is still evolving. But the ethical principle is clear. Student data belongs to the student and their family, not to the school and certainly not to the technology company that built the tool. Before using any AI tool with students, you should understand what data it collects, where that data is stored, who has access to it, and whether it can be deleted. If you cannot answer these questions, that is a reason for caution.',
      'Algorithmic bias is the second major concern. As we covered in the computer vision prep, this concept applies to every AI system. If an AI tool was trained on data that over-represents certain demographics, its outputs will be biased. An AI system that predicts student success might systematically underestimate students from disadvantaged backgrounds, because its training data reflects historical inequities rather than student potential. Using such a system without understanding its biases can reinforce the very inequalities education is supposed to address.',
      'Consent is a concept that sounds simple but becomes complicated in practice. In theory, students and parents should give informed consent before their data is used by AI systems. In practice, consent forms are often filled with jargon that parents do not understand, and saying "no" might mean the student cannot use the tool at all, which creates its own inequity. Genuine consent means explaining in plain language what data is collected, how it is used, and what the alternatives are.',
      'Student misuse is another important topic. As AI tools become more accessible, students will use them too, and not always in ways that support learning. Students might use ChatGPT to write their assignments, use AI to generate answers during assessments, or rely on AI explanations instead of developing their own understanding. These are not hypothetical scenarios. They are happening in schools right now. The response should not be to ban AI, because that is neither practical nor honest. It should be to develop clear policies about acceptable use, teach students to use AI as a thinking tool rather than a thinking replacement, and design assessments that are meaningful even when AI is available.',
      'Here are some scenarios worth thinking about before the session. A vendor offers your school a free AI tutoring platform. The platform is genuinely good, but its privacy policy states that student data may be used to "improve products and services." Should the school adopt it? A student submits an essay that is clearly AI-generated. How should you respond? An AI system identifies a group of students as "high risk for dropout." Do you tell the students? Their parents? Does knowing the prediction change how you treat those students?',
      'There are no easy answers to these questions, and nobody should pretend there are. The goal is to develop a framework for thinking about them: who benefits, who is harmed, what information is being used, who gave consent, and what are the alternatives. That framework, applied consistently, is what responsible AI use in education looks like.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'You are the last line of defence between AI systems and your students. Administrators make policy, technology companies build tools, but you are the one who decides what happens in your classroom. Understanding the ethical landscape means you can push back when a tool feels wrong, advocate for better privacy protections, and model responsible AI use for your students.',
        'It also means you can have honest conversations with your students about AI. Instead of pretending AI does not exist or banning it without explanation, you can say: "Here is what this tool does well. Here is where it falls short. Here is how to use it responsibly." That honest, grounded approach is far more effective than either prohibition or uncritical adoption.',
      ],
    },
    quickCheck: [
      {
        question: 'A school is offered a free AI learning platform. The platform collects detailed data on student interactions and its privacy policy says data may be shared with "partners for research purposes." What should the school consider before adopting it?',
        options: [
          'Nothing, since it is free and saves money',
          'Whether the platform works on slow internet connections',
          'What specific data is collected, who the "partners" are, whether parents can opt out, and whether data can be deleted',
          'Whether teachers need training to use it',
        ],
        correctIndex: 2,
        explanation: 'Vague privacy language like "partners for research purposes" is a red flag. The school should understand exactly what data is collected, who has access, whether consent is genuine and informed, and whether data can be deleted. A free tool is not free if it costs students their privacy.',
      },
      {
        question: 'An AI system predicts that certain students are "at risk of failing." A teacher notices that the system disproportionately flags students from lower-income families. What is the most likely explanation?',
        options: [
          'Lower-income students are inherently less capable',
          'The AI system is broken and should be discarded',
          'The system may have learned from historical data that reflects socioeconomic inequities, and is reproducing those patterns as predictions',
          'The teacher is misreading the data',
        ],
        correctIndex: 2,
        explanation: 'This is algorithmic bias. If historical data shows that lower-income students have lower outcomes (often due to systemic factors, not ability), an AI trained on that data will predict the same pattern. The system is not detecting inability. It is reflecting inequality. Using such predictions without this context risks reinforcing the very problem education should be solving.',
      },
    ],
  },
  {
    id: 19,
    title: 'Capstone Project: AI-Enabled Teaching Solution',
    programmeRef: 'Programme Session 19: Design and document a full AI-powered teaching workflow',
    description: 'How to plan your capstone project: identifying a problem, choosing tools, and designing a workflow.',
    body: [
      'The capstone project is where everything comes together. Over the past four days, you have learned what AI is, how it works, how to use it for teaching, and what ethical guardrails matter. Now you design something of your own: an AI-enabled teaching solution that addresses a real problem in your classroom.',
      'This is not an exam. There is no single right answer. The capstone is an exercise in thinking like an AI designer, using the mindset shift we discussed in the Session 8 prep, applied to your own professional reality. The goal is to leave with something concrete, a plan, a workflow, a prototype, that you can actually implement when you return to your school.',
      'Here is a framework for planning your capstone. It has four parts: identify the problem, choose the AI approach, design the workflow, and anticipate challenges.',
      'Start with the problem. Think about your day-to-day teaching. What takes too much time? What do you wish you could do but cannot because of scale? Where are students consistently struggling? Where do you see the biggest gap between what you want to do and what you actually have time to do? The best capstone projects start with genuine frustrations, not impressive-sounding ideas.',
      'For example, maybe you spend four hours every weekend writing individualised comments on forty Class 9 English essays, and you know the feedback would be better if you had more time. Maybe you teach three sections of the same class and waste time recreating slightly different worksheets for each. Maybe you notice that a group of students consistently falls behind after school breaks, and you wish you had a way to keep them engaged during holidays. These are real problems, and they are exactly the right starting point.',
      'Next, choose the AI approach. Based on what you have learned this week, which AI capability matches your problem? If your problem is about feedback, you are probably looking at NLP tools and prompt frameworks. If your problem is about identifying struggling students early, you might be thinking about data analytics with Looker Studio. If your problem is about differentiated content, you might design a custom AI assistant for your subject. You do not need to use every tool you learned. Pick the one or two that fit.',
      'Then, design the workflow. This is where you get specific. What exactly will you do, step by step? Who uses what tool, when? What does the input look like? What does the output look like? How long does each step take? For the essay feedback example, the workflow might be: (1) collect student essays, (2) run each essay through an AI tool with a specific prompt that generates first-draft feedback aligned to your rubric, (3) review and edit the AI-generated feedback for accuracy and personalisation, (4) add your own observations that only a human teacher would notice, (5) share the feedback with students. That is a complete workflow, clear enough that someone else could follow it.',
      'Finally, anticipate challenges. What could go wrong? What if the AI generates inaccurate feedback? What if students start relying on AI for their writing instead of developing their own skills? What if the school does not have reliable internet? What if parents object to AI being used? Thinking through these challenges shows that you are not just enthusiastic about AI. You are thoughtful about it.',
      'Here is a brainstorming exercise to do before the session. Write down three problems from your teaching that you find genuinely frustrating. For each one, note which AI tool or approach from this week might help. Pick the one that feels most realistic, most achievable with the resources you actually have, and sketch out a rough four-step workflow. Bring this to the session. You might have time to develop it further with feedback from facilitators and peers.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'The capstone is not just a training requirement. It is your plan for what happens after the training ends. Most professional development workshops have a follow-through problem: teachers learn new ideas, feel inspired, and then return to the same constraints that made change difficult in the first place. The capstone addresses this by asking you to design something that fits within your actual constraints, something you can realistically do with the time, technology, and support you actually have.',
        'If you design your capstone well, you leave with more than knowledge. You leave with a plan. And a plan, even a modest one, is worth more than ambition without a path forward.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher wants to build a capstone project that "uses AI to transform education in India." A facilitator suggests narrowing the scope. Why?',
        options: [
          'Because the facilitator does not believe in big ideas',
          'Because a narrow, specific project with a clear problem, workflow, and success criteria is more likely to actually be implemented than a grand vision',
          'Because AI cannot transform education',
          'Because the training only allows small projects',
        ],
        correctIndex: 1,
        explanation: 'The best capstone projects solve one specific, real problem well. "Transform education" is an aspiration, not a project. "Reduce the time I spend on essay feedback from 4 hours to 1 hour while maintaining quality" is a project. It has a clear problem, a measurable goal, and a realistic scope.',
      },
      {
        question: 'In the capstone planning framework, why is "anticipate challenges" included as a step?',
        options: [
          'To discourage teachers from attempting their projects',
          'To show the facilitator that you have thought carefully about the project',
          'Because identifying potential problems in advance helps you design solutions that are robust and realistic, not just optimistic',
          'Because all AI projects fail eventually',
        ],
        correctIndex: 2,
        explanation: 'Anticipating challenges is a sign of mature design thinking, not pessimism. A workflow that accounts for unreliable internet, AI inaccuracies, or student misuse is more likely to survive contact with reality than one that assumes everything will work perfectly.',
      },
    ],
  },
  {
    id: 20,
    title: 'Showcase and Reflection',
    programmeRef: 'Programme Session 20: Capstone demo, peer feedback, future roadmap',
    description: 'Presenting your project, reflecting on what changed, and planning what comes next.',
    body: [
      'This final session has two parts: presenting your capstone project and reflecting on the entire week. Both are worth preparing for, because how you close this week shapes what you carry forward.',
      'For the presentation, keep it simple and honest. You do not need slides or a polished demo. You need to clearly communicate four things: the problem you chose, why it matters in your teaching context, the AI-enabled solution you designed, and what you think will be the hardest part of actually implementing it. That last point, the honest acknowledgement of difficulty, is often the most interesting part of any presentation because it invites genuine conversation.',
      'When watching your peers present, listen for ideas you can adapt. Someone teaching a different subject might have designed a workflow that, with small changes, could work for yours. Someone in a different kind of school might have solved a constraint you share. The value of the showcase is not just presenting your own work. It is seeing twenty different applications of the same set of tools and finding the three or four that spark something for your own practice.',
      'Peer feedback during the showcase should be specific and constructive. "This is great" is kind but not useful. "I like how you built in a verification step for AI-generated content. Have you thought about how you would handle it if the AI generates something that is culturally inappropriate for your students?" is specific, constructive, and shows engagement with the work.',
      'The reflection part of this session is, in some ways, more important than the showcase. These five days cover an enormous amount of ground. You have gone from possibly never having used ChatGPT to understanding machine learning, prompt design, curriculum co-creation, data analytics, and AI ethics. That is a significant journey, and it is worth pausing to notice what has changed in how you think.',
      'Here are some reflection prompts worth considering before the session. What is one thing you believed about AI before this week that you no longer believe? What is one thing you learned that surprised you? If you had to explain AI to a colleague who was not at the training, what would you say first? What is the one AI tool or approach you are most likely to actually use in your classroom next week? What questions do you still have?',
      'That last question, about remaining questions, is perhaps the most important. A good training does not answer all your questions. It gives you better questions to ask. If you leave the week with a clearer sense of what you do not yet know, and a framework for finding out, that is a real win.',
      'There is also the question of what comes after. The training ends today, but your learning about AI does not have to. Consider finding one or two colleagues from the week who teach similar subjects and forming an informal support group. Share what works, discuss what does not, and keep each other accountable for actually implementing what you learned. The teachers who get the most value from professional development are the ones who do not treat it as a one-time event but as the beginning of an ongoing practice.',
      'Finally, remember something that was true on Day 1 and is still true on Day 5. AI is a tool. A powerful one, but a tool nonetheless. The value it adds to education depends entirely on the judgement, creativity, and care of the teachers who use it. You bring something to this equation that no AI system can replicate: knowledge of your students as human beings, not data points. That knowledge is your irreplaceable contribution, and everything you have learned this week is in service of making that contribution more effective.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'The transition from training to practice is where most professional development fails. The enthusiasm of the training room fades, the constraints of daily teaching reassert themselves, and the new ideas slowly get filed away as "things I learned once." The reflection and planning you do in this session is your bridge across that gap. A clear sense of what you will do first (one specific tool, one specific use case, next week) is the difference between a week that changed your thinking and a week that changed your practice.',
        'The peer connections you make today also matter more than you might think. Teaching can be isolating, especially when you are trying something new. Having colleagues who understand what you are attempting, who have the same vocabulary, and who can offer honest feedback is a support system that extends well beyond this week.',
      ],
    },
    quickCheck: [
      {
        question: 'A teacher finishes the training feeling excited about AI but has not identified a specific tool or use case to try in their classroom next week. What is the risk?',
        options: [
          'No risk, the excitement will naturally lead to action',
          'The enthusiasm is likely to fade without a concrete plan, and the learning may not translate into practice',
          'They should wait until they feel fully confident before trying anything',
          'They need to take another training programme first',
        ],
        correctIndex: 1,
        explanation: 'Enthusiasm without a specific plan is the most common reason professional development does not lead to practice change. Identifying one specific, small action ("I will use AI to generate quiz questions for my Class 8 Science test on Monday") makes it far more likely that the learning translates into actual classroom use.',
      },
      {
        question: 'During the showcase, a colleague presents a capstone project that is impressive but assumes reliable high-speed internet, which your school does not have. What is the most productive response?',
        options: [
          'Point out that the project is impractical',
          'Ignore it since it does not apply to your context',
          'Ask whether the core idea could be adapted for low-connectivity contexts, perhaps by using offline-capable tools or pre-generating content',
          'Suggest the colleague transfers to a school with better internet',
        ],
        correctIndex: 2,
        explanation: 'The most productive peer feedback looks for adaptable ideas rather than dismissing projects that do not match your context. Many AI workflows can be adapted for low-connectivity environments by pre-generating content, using offline tools, or batching online tasks. The core idea might still be valuable even if the specific implementation needs adjustment.',
      },
    ],
  },
];
