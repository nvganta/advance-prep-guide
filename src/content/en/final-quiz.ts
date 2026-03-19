import { FinalQuizQuestion } from '@/lib/types';

export const finalQuizQuestions: FinalQuizQuestion[] = [
  // Day 1 questions
  {
    question: 'A school administrator says "We are using AI in our classrooms" but the only technology in use is a simple spell-checker that flags misspelled words using a built-in dictionary of correct spellings. Is this AI?',
    options: [
      'Yes, because it helps with language tasks',
      'No, because a fixed dictionary lookup follows predetermined rules without learning or pattern recognition, which is not AI',
      'Yes, because all software is AI',
      'It depends on which spell-checker it is',
    ],
    correctIndex: 1,
    explanation: 'A spell-checker that simply looks up words in a fixed dictionary is not AI. It follows predetermined rules without any learning, pattern recognition, or adaptation. AI systems learn patterns from data rather than following hardcoded rules.',
    dayRef: 1,
  },
  {
    question: 'A teacher wants to use AI to convert handwritten Telugu answer sheets into typed text. The tool works well for English but struggles with Telugu. Why?',
    options: [
      'Telugu is too complex for any AI system',
      'The Computer Vision system was likely trained on mostly English handwriting and lacks sufficient Telugu training data',
      'AI cannot process non-Latin scripts',
      'The teacher needs a more expensive tool',
    ],
    correctIndex: 1,
    explanation: 'Computer Vision systems learn from training data. If the training data did not include enough Telugu handwriting samples, the system will not recognise Telugu script patterns well. This is a training data representation problem, not a language limitation.',
    dayRef: 1,
  },
  {
    question: 'NLP tools are described as being "good at form but unreliable on content." What does this mean in practice?',
    options: [
      'NLP tools only work with forms and documents',
      'NLP tools can produce grammatically correct, well-structured text that is factually wrong, because they recognise language patterns without understanding truth',
      'NLP tools are unreliable and should not be used',
      'NLP tools only work in English',
    ],
    correctIndex: 1,
    explanation: 'NLP systems learn statistical patterns of language from billions of words. They can generate text that sounds confident and reads well, but they do not verify facts. This is why AI-generated content always needs human review for accuracy.',
    dayRef: 1,
  },

  // Day 2 questions
  {
    question: 'A Machine Learning model trained to predict student exam scores uses historical data from the past ten years. The model consistently predicts lower scores for students from rural areas. What is the most likely issue?',
    options: [
      'Rural students are inherently weaker',
      'The model is broken and needs to be replaced',
      'The historical data reflects systemic inequities in resources and support, and the model has learned to reproduce those patterns',
      'Machine Learning cannot work with educational data',
    ],
    correctIndex: 2,
    explanation: 'Machine Learning models learn patterns from historical data. If that data reflects real-world inequities (like rural schools having fewer resources), the model will reproduce those patterns as predictions. The model is not detecting ability. It is reflecting systemic disadvantage.',
    dayRef: 2,
  },
  {
    question: 'A teacher builds a model to predict which students need extra help. The model performs perfectly on past data but fails on new students. What has likely happened?',
    options: [
      'The new students are too different from past students',
      'The model has overfitted, memorising the specific details of past data instead of learning generalisable patterns',
      'Machine Learning does not work for prediction',
      'The teacher did not use enough features',
    ],
    correctIndex: 1,
    explanation: 'Overfitting occurs when a model memorises the training data rather than learning the underlying patterns. It performs brilliantly on data it has seen but fails on new data because it learned noise rather than signal. This is one of the most common problems in Machine Learning.',
    dayRef: 2,
  },
  {
    question: 'What is the core difference between supervised and unsupervised learning?',
    options: [
      'Supervised learning requires a teacher to watch the computer',
      'Supervised learning uses labelled data with correct answers, while unsupervised learning finds patterns in unlabelled data without being told what to look for',
      'Unsupervised learning is more advanced and always better',
      'Supervised learning only works for classification tasks',
    ],
    correctIndex: 1,
    explanation: 'In supervised learning, the model trains on examples where the correct answer is provided (like labelled student work). In unsupervised learning, the model explores data without labels to find natural groupings and patterns on its own.',
    dayRef: 2,
  },

  // Day 3 questions
  {
    question: 'A teacher asks ChatGPT: "Give me some questions for my class." The response is generic and unhelpful. What went wrong?',
    options: [
      'ChatGPT is not capable of generating questions',
      'The prompt lacked specificity: it did not mention the subject, class level, topic, question type, or difficulty level',
      'The teacher should have used a different AI tool',
      'AI cannot generate educational content',
    ],
    correctIndex: 1,
    explanation: 'The quality of AI output depends heavily on the quality of the prompt. A vague prompt produces a vague response. Specifying the subject, class level, topic, Bloom\'s taxonomy level, and question format would produce much more useful results.',
    dayRef: 3,
  },
  {
    question: 'An AI tool generates a beautifully structured lesson plan for Class 8 Science, but it includes a "fact" that is scientifically incorrect. This is an example of:',
    options: [
      'A software bug that the developers need to fix',
      'AI hallucination, where the model generates plausible-sounding but factually wrong content',
      'Proof that AI should not be used for science teaching',
      'A problem unique to this particular AI tool',
    ],
    correctIndex: 1,
    explanation: 'Hallucination is when AI generates content that sounds confident and reads well but is factually wrong. This happens because AI produces text based on language patterns, not factual understanding. This is why every piece of AI-generated content needs teacher verification.',
    dayRef: 3,
  },
  {
    question: 'When designing AI-assisted assessments, why is it important to create questions at different levels of Bloom\'s Taxonomy?',
    options: [
      'Because Bloom\'s Taxonomy is required by all education boards',
      'Because testing only recall-level knowledge misses whether students can apply, analyse, or evaluate, and AI is especially good at generating varied cognitive-level questions when prompted correctly',
      'Because AI cannot generate simple questions',
      'Because parents expect to see Bloom\'s Taxonomy mentioned in assessments',
    ],
    correctIndex: 1,
    explanation: 'Bloom\'s Taxonomy provides a framework for testing different levels of thinking, from remembering facts to creating new ideas. AI tools can generate questions at each level when prompted with the specific taxonomy level, helping teachers create more comprehensive assessments.',
    dayRef: 3,
  },

  // Day 4 questions
  {
    question: 'A teacher creates an AI tutor using a custom system prompt. A student asks the AI tutor a question about an unrelated topic (like cricket scores). What should the AI tutor do?',
    options: [
      'Answer the cricket question to keep the student engaged',
      'Redirect the student back to the subject matter, because a well-designed system prompt sets boundaries on what the AI tutor should discuss',
      'Shut down and refuse to respond',
      'Report the student to the teacher',
    ],
    correctIndex: 1,
    explanation: 'A well-designed system prompt defines the AI tutor\'s role and boundaries. It should politely redirect off-topic questions back to the subject matter, maintaining focus while keeping the interaction friendly. This is a key advantage of custom AI tutors over general-purpose chatbots.',
    dayRef: 4,
  },
  {
    question: 'A teacher uses Looker Studio to create a dashboard showing student performance data. They notice that one class has much higher average scores but also much higher variance. What might this suggest?',
    options: [
      'The teacher of that class is better at teaching',
      'The data is wrong and should be discarded',
      'There may be a wide gap between high-performing and struggling students in that class, which the average alone would hide',
      'The dashboard is displaying the data incorrectly',
    ],
    correctIndex: 2,
    explanation: 'High average with high variance means some students are doing very well while others are struggling significantly. Looking only at the average would mask this gap. Data dashboards help teachers see beyond simple averages to understand the distribution of student performance.',
    dayRef: 4,
  },
  {
    question: 'When designing AI-powered learning materials for inclusive education, which of these is the most important consideration?',
    options: [
      'Making the materials look visually impressive',
      'Ensuring the AI-generated content works for students with different learning needs, including those with visual impairments, reading difficulties, or language barriers',
      'Using the most advanced AI models available',
      'Making sure all students use AI tools equally',
    ],
    correctIndex: 1,
    explanation: 'Inclusive education means designing for the diversity of learners in your classroom. AI tools can help by generating content in multiple formats (text, audio, simplified language), but only if the teacher intentionally designs for different needs rather than assuming one format works for everyone.',
    dayRef: 4,
  },

  // Day 5 questions
  {
    question: 'A vendor offers your school a free AI tutoring platform. The privacy policy states that student data may be used to "improve products and services" and shared with "partners." What should the school do?',
    options: [
      'Accept immediately since it is free and saves money',
      'Investigate exactly what data is collected, who the "partners" are, whether parents can opt out, and whether data can be deleted before making a decision',
      'Reject it because free tools are always bad',
      'Accept it but tell students not to share personal information',
    ],
    correctIndex: 1,
    explanation: 'Vague privacy language is a red flag. "Partners" could mean anyone, and "improve products" could mean extensive data collection. The school should understand exactly what data flows where, ensure genuine informed consent, and verify data deletion rights. A free tool is not free if it costs students their privacy.',
    dayRef: 5,
  },
  {
    question: 'A student submits an essay that is clearly written by AI. What is the most constructive response?',
    options: [
      'Give the student a zero and report them for cheating',
      'Ignore it since AI is now part of life',
      'Use it as a teaching moment to discuss responsible AI use, understand why the student used AI instead of writing themselves, and design future assessments that are meaningful even when AI is available',
      'Ban all students from using AI tools',
    ],
    correctIndex: 2,
    explanation: 'Punitive responses and blanket bans are neither practical nor educational. The constructive approach is to understand why the student relied on AI, teach responsible use, and redesign assessments so they test genuine understanding rather than just the ability to produce text.',
    dayRef: 5,
  },
  {
    question: 'After completing a five-day AI training, a teacher feels excited but has not identified a specific tool or use case to try next week. What is the biggest risk?',
    options: [
      'No risk, the excitement will naturally lead to action',
      'The enthusiasm will likely fade without a concrete plan, and the training may not translate into classroom practice',
      'The teacher needs to take another training first',
      'They should wait until they feel fully confident before trying anything',
    ],
    correctIndex: 1,
    explanation: 'Enthusiasm without a specific plan is the most common reason professional development does not lead to practice change. Identifying one small, concrete action (like "I will use AI to generate quiz questions for Monday\'s test") makes it far more likely the learning translates into actual classroom use.',
    dayRef: 5,
  },
];
