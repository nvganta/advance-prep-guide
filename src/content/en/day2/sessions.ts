import { Session } from '@/lib/types';

export const day2Sessions: Session[] = [
  {
    id: 5,
    title: 'Machine Learning: The World of Prediction Machines',
    programmeRef: 'Programme Session 5: How machines learn from examples',
    description: 'How machines learn from examples instead of rules, and why this changes everything.',
    body: [
      'Machine Learning is the engine that drives most of modern AI. Understanding it, even at an intuitive level, will change how you think about every AI tool you use. And the core idea is simpler than it sounds.',
      'Traditional programming works like this: a human writes rules, and the computer follows them. If a student scores below 40, mark them as "fail." If attendance is below 75 percent, flag them for intervention. The rules come from the programmer. The computer just executes.',
      'Machine Learning flips this. Instead of a human writing rules, the machine looks at thousands of examples and figures out the rules on its own. You give it data, lots of it, and it finds patterns. This is the fundamental shift. The rules are not written by humans. They are learned from data.',
      'Think of it this way. Imagine you are a new teacher and someone hands you the mark sheets and attendance records of five hundred students from the last three years, along with information about which students dropped out, which ones excelled, and which ones needed extra support. If you studied this data carefully, you would start noticing patterns. Maybe students who miss more than ten days in the first term and score below 50 in the first unit test are much more likely to need intervention later. You did not start with that rule. You discovered it from the data.',
      'That is exactly what machine learning does, except it can process millions of records instead of hundreds, and it can detect patterns too subtle for humans to notice. This is why people call ML systems "prediction machines." Given enough historical data, they can predict what is likely to happen next.',
      'In education, this has some genuinely useful applications. Adaptive learning platforms use ML to predict which topics a student will struggle with and adjust the difficulty accordingly. Early warning systems use ML to identify students who are at risk of falling behind, often before teachers notice the warning signs. Personalised recommendation systems suggest resources based on what has worked for similar students in the past.',
      'But here is the honest part. ML systems are only as good as the data they learn from. If the historical data is biased, the predictions will be biased. If a school\'s data shows that girls historically score lower in maths (perhaps because of societal factors, not ability), an ML system trained on that data might predict that current girls will also score lower, reinforcing a bias that should be challenged, not automated.',
      'The phrase to remember is "garbage in, garbage out." If the data going into a machine learning system is incomplete, biased, or poorly collected, the patterns the system learns will be flawed. Good data leads to useful predictions. Bad data leads to harmful ones.',
      'When you get to the session on Machine Learning, you might work with simple examples of how ML systems are trained. The prep you have done here means you already understand the core concept: machines learn from data instead of being told rules. That understanding is the foundation everything else builds on.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'You are already a prediction machine. Every experienced teacher looks at a student and thinks, "this student might struggle with the next unit, based on what I have seen so far." ML formalises that intuition and scales it. The question is not whether prediction is useful in education. It is whether the predictions are fair, accurate, and transparent.',
        'When your school introduces an AI tool that "predicts student performance," you can now ask the right questions. What data was it trained on? Were students from schools like mine included? Does it account for the specific challenges my students face? Knowing how ML works gives you the ability to be a critical, informed user rather than a passive one.',
      ],
    },
    quickCheck: [
      {
        question: 'A traditional grading system uses fixed rules: below 40 is fail, 40-59 is pass, 60 and above is merit. A machine learning approach would instead:',
        options: [
          'Use the same rules but apply them faster',
          'Learn patterns from past student data to predict outcomes, without being given explicit rules',
          'Replace the teacher in the grading process entirely',
          'Only work with multiple-choice tests',
        ],
        correctIndex: 1,
        explanation: 'The key difference between traditional programming and ML is where the rules come from. In traditional programming, humans write the rules. In ML, the system discovers patterns from data. It does not replace grading. It finds patterns that fixed rules might miss.',
      },
      {
        question: 'A school uses an ML system to predict which students might drop out. The system was trained on data from urban English-medium schools. When used in a rural Telugu-medium school, its predictions are inaccurate. Why?',
        options: [
          'ML systems do not work in rural areas',
          'Telugu-medium students are harder to predict',
          'The training data did not represent the patterns of the rural school, so the learned rules do not apply well',
          'The system needs more computing power',
        ],
        correctIndex: 2,
        explanation: 'ML systems learn patterns from their training data. If that data comes from urban English-medium schools, the patterns it learned (which factors predict dropout) may not apply to a rural Telugu-medium context where the factors are different. This is a core limitation of ML: it works best when the new situation resembles the training data.',
      },
    ],
  },
  {
    id: 6,
    title: 'Process of Training Machines',
    programmeRef: 'Programme Session 6: Training simple models; understanding accuracy and bias',
    description: 'The four steps of training an ML model, and why data quality matters more than anything else.',
    body: [
      'Now that you understand what machine learning is, the next question is: how does it actually work? The session is likely to involve training simple models yourself, so understanding the process beforehand will make that hands-on experience much smoother.',
      'Training a machine learning model follows four basic steps: collect data, train the model, test the model, and evaluate the results. Each step matters, and getting any one of them wrong can ruin the entire process.',
      'Step one is collecting data. This is the foundation. If you want to build a model that predicts which students need extra support, you need data about past students: their attendance, test scores, assignment completion, maybe even how often they asked questions in class. The more relevant data you have, the better the model can learn. But relevance matters more than volume. A million rows of irrelevant data are less useful than a hundred rows of carefully collected, relevant data.',
      'Step two is training the model. This is where the machine actually learns. You feed the data into an algorithm, and the algorithm adjusts its internal parameters until it finds patterns that match the data. Think of it like tuning a radio. You keep adjusting until the signal comes in clearly. The algorithm keeps adjusting until its predictions match the reality in the training data.',
      'Step three is testing the model. This is critical, and it is the step people most often skip or undervalue. You take data that the model has never seen before, data you held back from training, and you see how well the model performs on it. If a model performs brilliantly on its training data but poorly on new data, it has "memorised" the training examples instead of learning general patterns. This is called overfitting, and it is one of the most common problems in ML.',
      'Think of it like a student who memorises answers to specific questions but cannot apply the concepts to new problems. The student looks great on practice tests (training data) but fails the actual exam (new data). A good ML model, like a good student, learns principles, not just answers.',
      'Step four is evaluation. You look at the model\'s performance and ask: is this good enough? Are the predictions accurate? Are they fair? Does the model make more mistakes for some groups of students than others? This is where bias can creep in, and this is where human judgement is essential. An ML system cannot evaluate its own fairness. That requires someone who understands the context, someone like you.',
      'The principle that runs through all four steps is simple: data quality determines model quality. This is often summarised as "garbage in, garbage out." If your data is incomplete (missing records for students who transferred), biased (only includes data from certain types of schools), or poorly labelled (incorrect grades in the records), the model will learn flawed patterns.',
      'When you get to the session, you are likely to train a simple model using a visual tool and see these four steps in action. Knowing the steps beforehand means you can focus on the experience of training rather than trying to understand the process and do the activity at the same time.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'Even if you never train a machine learning model yourself, understanding this process helps you evaluate any AI system that claims to predict things about your students. You can ask: what data was it trained on? How was it tested? Was it evaluated for fairness across different student groups? These are not questions that require a computer science degree. They are questions any informed teacher should be asking.',
        'The "garbage in, garbage out" principle also applies to your own data practices. If your school starts using AI tools that rely on student data, the quality of that data matters enormously. Accurate attendance records, consistent grading, complete student profiles: these are not just administrative tasks. They are the foundation on which useful AI tools are built.',
      ],
    },
    quickCheck: [
      {
        question: 'A school trains an AI model to predict exam performance using only data from the last two months. The model does well on that data but fails to predict performance for the upcoming term. This is most likely because:',
        options: [
          'AI cannot predict exam performance',
          'Two months of data is not enough to learn general patterns, and the model may have overfitted to short-term trends',
          'The model was tested correctly but needs a faster computer',
          'Exam performance is completely random and unpredictable',
        ],
        correctIndex: 1,
        explanation: 'With limited data, a model often learns patterns specific to that narrow period (overfitting) rather than general trends that apply across terms. This is like a student who only studies one chapter and does well on questions from that chapter but fails when asked about other topics.',
      },
      {
        question: 'In the four-step ML training process, which step is specifically designed to catch overfitting?',
        options: [
          'Data collection, by gathering more data',
          'Training, by running the algorithm longer',
          'Testing, by evaluating the model on data it has never seen before',
          'Evaluation, by checking for bias',
        ],
        correctIndex: 2,
        explanation: 'Testing with unseen data is specifically designed to catch overfitting. If the model performs well on training data but poorly on test data, it has memorised rather than learned. This is why holding back some data for testing is a crucial part of the process.',
      },
    ],
  },
  {
    id: 7,
    title: 'Different ML Approaches: Supervised, Unsupervised, Reinforcement',
    programmeRef: 'Programme Session 7: Learning Supervised, Unsupervised, Reinforcement ML',
    description: 'Three ways machines learn, explained through analogies that make sense.',
    body: [
      'Machine Learning is not one approach. There are three main types, and each one learns differently. Understanding these three types will give you a framework for thinking about any ML system you encounter.',
      'The first type is Supervised Learning. This is the most common and the easiest to understand. In supervised learning, you give the machine examples that already have the right answers attached. Think of it like giving a student a set of solved problems. The student studies the problems and the solutions, learns the patterns, and then tries to solve new problems on their own.',
      'For example, imagine you want to build a system that can tell whether a student essay is "excellent," "good," or "needs improvement." You would collect hundreds of essays that have already been graded by teachers. The machine studies these essays and their grades, learns what patterns are associated with each grade level, and then tries to grade new essays it has never seen. The "supervision" is the human-provided labels, the grades, that guide the learning.',
      'In education, supervised learning powers grade prediction systems, essay scoring tools, and student risk identification models. Anywhere you have historical data with known outcomes, supervised learning can try to predict those outcomes for new cases.',
      'The second type is Unsupervised Learning. Here, there are no labels, no right answers. The machine just looks at data and tries to find natural groupings or patterns. Think of it like handing a student a box of one hundred mixed objects and saying "sort these into groups." You have not told them what groups to create. They have to figure out the categories on their own, maybe grouping by colour, by size, or by material.',
      'In education, unsupervised learning can be used to group students by learning behaviour without predefined categories. Instead of sorting students into "good" and "struggling" based on grades, an unsupervised system might discover that there are actually five distinct learning patterns in your classroom: students who are consistent, students who are improving, students who do well on tests but not assignments, students who participate actively but score low, and students who are disengaged. These are patterns a teacher might sense intuitively but would be hard to define precisely enough for a rule-based system.',
      'The third type is Reinforcement Learning. This is how machines learn by trial and error, getting rewards for good actions and penalties for bad ones. Think of how a child learns to ride a bicycle. Nobody gives them a manual. They try, they fall, they adjust, they try again. Over time, they learn what works, not from instructions but from the consequences of their attempts.',
      'Reinforcement Learning is behind some of the most impressive AI achievements, like AlphaGo beating the world champion at Go, and self-driving cars learning to navigate traffic. In education, it is used in adaptive learning platforms that adjust the difficulty and type of content based on how a student responds. If a student gets a question right, the system increases the difficulty. If they struggle, it provides simpler examples or a different explanation. The system learns the optimal teaching strategy through trial and error.',
      'You do not need to remember the technical details of each approach. The mental model is what matters: supervised learning uses labelled examples (like an answer key), unsupervised learning finds patterns without labels (like sorting without categories), and reinforcement learning learns through trial and error (like learning by doing). When you encounter an AI tool, asking "which of these three approaches does it use?" gives you a starting point for understanding how it works.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'These three approaches map to different kinds of educational questions. Want to predict which students might fail? That is supervised learning, and it needs historical data with known outcomes. Want to discover hidden patterns in how your students learn? That is unsupervised learning, and it might reveal groupings you never expected. Want a platform that adapts to each student in real time? That is reinforcement learning.',
        'Knowing the type also tells you what the system needs. Supervised learning needs labelled data (graded examples). Unsupervised learning needs lots of data but no labels. Reinforcement learning needs a way to measure success and failure. Matching the approach to the need is what separates useful AI from AI that sounds impressive but does not help.',
      ],
    },
    quickCheck: [
      {
        question: 'A tool groups students by learning behaviour without being told what groups to look for. It discovers that some students do well on homework but poorly on exams, while others show the opposite pattern. This tool is most likely using:',
        options: [
          'Supervised Learning, because it is analysing student data',
          'Unsupervised Learning, because it is finding patterns without predefined categories',
          'Reinforcement Learning, because it is learning from student behaviour',
          'NLP, because it is processing student records',
        ],
        correctIndex: 1,
        explanation: 'This is Unsupervised Learning. The key indicator is that the system was not told what groups to look for. It discovered the patterns on its own. Supervised learning would require labelled examples of each group. Reinforcement learning would involve trial-and-error actions.',
      },
      {
        question: 'An adaptive maths app gives a student a problem. If the student solves it correctly, the app makes the next problem harder. If the student gets it wrong, the app provides a simpler version. Over time, the app learns the optimal difficulty level for each student. This is an example of:',
        options: [
          'Supervised Learning',
          'Unsupervised Learning',
          'Reinforcement Learning',
          'Computer Vision',
        ],
        correctIndex: 2,
        explanation: 'This is Reinforcement Learning. The app learns through a feedback loop: it takes an action (presents a problem at a certain difficulty), observes the result (correct or incorrect), and adjusts its strategy. Over time, it learns the optimal approach through trial and error, just like learning to ride a bicycle.',
      },
    ],
  },
  {
    id: 8,
    title: 'GenAI Mindset Shift: From AI User to AI Designer',
    programmeRef: 'Programme Session 8: From AI User to AI Designer',
    description: 'The difference between using AI casually and designing AI interactions intentionally.',
    body: [
      'This session marks a shift. Days 1 and 2 have been about understanding AI. From here, the focus moves to using AI skillfully. And that starts with a change in mindset.',
      'Most people who have tried ChatGPT or similar tools use them as question-answering machines. They type a question, get an answer, and move on. That is using AI. It is the equivalent of using a search engine. You get results, and you take whatever comes.',
      'Designing AI interactions is fundamentally different. Instead of asking a question and hoping for a good answer, you think carefully about how to frame your request so the AI gives you exactly what you need. You specify the format, the audience, the level of detail, the tone. You iterate. You refine. You treat the AI as a collaborator, not an oracle.',
      'Here is an analogy that might help. Think about the difference between how a new teacher and an experienced teacher use a textbook. A new teacher might follow the textbook page by page, teaching whatever comes next. An experienced teacher uses the textbook as a resource. They skip sections that are not relevant, rearrange the order to match their students\' needs, supplement with their own examples, and adapt the content for their specific classroom context.',
      'The new teacher is a textbook user. The experienced teacher is a textbook designer. They are using the same resource, but the outcomes are completely different because of how they approach it.',
      'The same principle applies to AI. An AI user types "explain photosynthesis" and gets a generic explanation. An AI designer types something like: "Explain photosynthesis for Class 7 students in a government school in Andhra Pradesh. The students are familiar with farming but have not studied chemistry yet. Use the analogy of a kitchen where the plant cooks its own food using sunlight, water, and carbon dioxide. Keep it under 200 words and end with a question that connects photosynthesis to something the students see in their daily lives."',
      'The second approach gives the AI constraints, context, and direction. It tells the AI who the audience is, what they already know, what analogy to use, how long the response should be, and how to end. The result will be dramatically more useful than the generic response, not because the AI is smarter but because the human was more intentional.',
      'This is the key mindset shift. The goal is not just to use an AI tool. It is to design AI interactions that serve your specific students in your specific context. The tool is the same for everyone. The design, the thinking about how to use it, is where your expertise as a teacher makes all the difference.',
      'Here is an exercise to try before the session. Think of one task you do regularly that takes a lot of time. Writing lesson plans, creating question papers, preparing study materials, giving feedback on assignments. Now think about how you would describe that task to an intelligent assistant who has never been to your classroom. What would they need to know about your students, your subject, your constraints, and your goals to do the task well? That description is the beginning of a well-designed AI interaction.',
    ],
    whyItMatters: {
      heading: 'Why This Matters for Your Classroom',
      content: [
        'The difference between a generic AI output and a useful one almost always comes down to how the request was framed. As you start using AI tools in your teaching, the quality of your results will depend more on your skill in designing interactions than on the tool itself. This is actually good news for teachers, because it means your professional expertise, your knowledge of your students, your subject, and your context, becomes the most valuable part of the equation.',
        'This also means that "AI skills" are not really technical skills. They are thinking skills. The ability to be specific, to anticipate what information the AI needs, to iterate when the first result is not right. These are the same skills that make a good teacher: clarity of thought, attention to context, and willingness to refine.',
      ],
    },
    quickCheck: [
      {
        question: 'Teacher A asks an AI: "Give me a lesson plan on fractions." Teacher B asks: "Create a 40-minute lesson plan on adding fractions for Class 6, assuming students already understand what fractions are but have not added them before. Include two examples using food-sharing scenarios and end with a 5-question practice set." Which teacher is demonstrating the AI designer mindset?',
        options: [
          'Teacher A, because they are keeping it simple',
          'Teacher B, because they are providing specific context, constraints, and audience information',
          'Both are equally effective approaches',
          'Neither, because AI cannot create good lesson plans',
        ],
        correctIndex: 1,
        explanation: 'Teacher B is designing the AI interaction. By specifying the class, the time constraint, the students\' prior knowledge, the type of examples, and the desired output structure, they are shaping the AI\'s response to match their specific classroom need. Teacher A will get a generic result that may need significant rework.',
      },
      {
        question: 'The textbook analogy in this session compares a new teacher who follows the textbook page by page with an experienced teacher who adapts it. In the context of AI, "adapting" means:',
        options: [
          'Modifying the AI\'s code to work differently',
          'Thoughtfully framing your requests with context about your students, goals, and constraints',
          'Using a more expensive AI tool',
          'Ignoring the AI\'s output and doing everything manually',
        ],
        correctIndex: 1,
        explanation: 'Just as an experienced teacher adapts a textbook for their context, an AI designer adapts their interactions with AI by providing rich context. This does not require any technical skills. It requires the same professional expertise you already use in your teaching.',
      },
    ],
  },
];
