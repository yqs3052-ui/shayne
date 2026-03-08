import { GoogleGenAI, Type } from "@google/genai";

export interface Explanation {
  rule: string;
  example: string;
  commonMistake: string;
}

export interface Blank {
  id: string;
  options: string[];
  correct: string;
  explanation: Explanation;
}

export interface Question {
  id: string;
  text: string; // Use {{0}}, {{1}} as placeholders
  blanks: Blank[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
}

export const QUESTIONS: Question[] = [
  {
    id: '1',
    text: "I like apples {{0}} they are sweet.",
    blanks: [
      {
        id: 'b1',
        options: ['because', 'but', 'so', 'or'],
        correct: 'because',
        explanation: {
          rule: "Use 'because' to give a reason. Why do I like apples? Because they are sweet.",
          example: "I am happy because it is my birthday.",
          commonMistake: "Don't use 'but' here. 'But' is for different ideas, like 'I like apples but not pears'."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Conjunctions'
  },
  {
    id: '2',
    text: "The boy {{0}} is wearing a red hat is my brother.",
    blanks: [
      {
        id: 'b2',
        options: ['who', 'which', 'where', 'whose'],
        correct: 'who',
        explanation: {
          rule: "Use 'who' for people. It tells us more about the person.",
          example: "The teacher who is kind is my favorite.",
          commonMistake: "Don't use 'which' for people. 'Which' is for things like toys or cars."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Relative Clauses'
  },
  {
    id: '3',
    text: "She {{0}} to the park every Sunday.",
    blanks: [
      {
        id: 'b3',
        options: ['goes', 'go', 'going', 'went'],
        correct: 'goes',
        explanation: {
          rule: "For one person (he, she, it), we add 's' or 'es' to the action word in the present.",
          example: "He plays with his dog.",
          commonMistake: "Don't say 'She go'. Always remember the 's' for one person!"
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Verbs'
  },
  {
    id: '4',
    text: "{{0}} tired, the little girl went to sleep.",
    blanks: [
      {
        id: 'b4',
        options: ['Being', 'Been', 'To be', 'Be'],
        correct: 'Being',
        explanation: {
          rule: "We use 'Being' at the start to show a reason. 'Being tired' means 'Because she was tired'.",
          example: "Being hungry, the cat meowed.",
          commonMistake: "Don't start with 'Been'. 'Been' needs a helper word like 'has' or 'have'."
        }
      }
    ],
    difficulty: 'Intermediate',
    category: 'Non-finite Verbs'
  },
  {
    id: '5',
    text: "This is the room {{0}} I sleep.",
    blanks: [
      {
        id: 'b5',
        options: ['where', 'which', 'that', 'when'],
        correct: 'where',
        explanation: {
          rule: "Use 'where' for places. It tells us about a location.",
          example: "This is the school where I learn.",
          commonMistake: "Don't use 'when' for places. 'When' is for time, like 'at 5 o'clock'."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Relative Clauses'
  },
  {
    id: '6',
    text: "This is my book. {{0}} is on the table.",
    blanks: [
      {
        id: 'b6',
        options: ['It', 'He', 'She', 'They'],
        correct: 'It',
        explanation: {
          rule: "Use 'It' for things or animals.",
          example: "I have a ball. It is red.",
          commonMistake: "Don't use 'He' or 'She' for a book. 'He' and 'She' are for people."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Pronouns'
  },
  {
    id: '7',
    text: "The cat is hiding {{0}} the chair.",
    blanks: [
      {
        id: 'b7',
        options: ['under', 'on', 'in', 'at'],
        correct: 'under',
        explanation: {
          rule: "Use 'under' when something is below something else.",
          example: "The shoes are under the bed.",
          commonMistake: "Don't use 'on' if the cat is below the chair. 'On' means it is on top."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Prepositions'
  },
  {
    id: '8',
    text: "Yesterday, I {{0}} a big cake.",
    blanks: [
      {
        id: 'b8',
        options: ['ate', 'eat', 'eats', 'eating'],
        correct: 'ate',
        explanation: {
          rule: "Use the past form 'ate' for things that happened yesterday.",
          example: "I went to the park yesterday.",
          commonMistake: "Don't use 'eat' for yesterday. 'Eat' is for things you do every day."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Verbs'
  },
  {
    id: '9',
    text: "I saw {{0}} elephant at the zoo.",
    blanks: [
      {
        id: 'b9',
        options: ['an', 'a', 'the', 'some'],
        correct: 'an',
        explanation: {
          rule: "Use 'an' before words that start with a, e, i, o, u.",
          example: "I have an apple.",
          commonMistake: "Don't use 'a' before 'elephant'. 'A' is for words like 'cat' or 'dog'."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Articles'
  },
  {
    id: '10',
    text: "There are three {{0}} in the garden.",
    blanks: [
      {
        id: 'b10',
        options: ['birds', 'bird', 'birdes', 'birdsly'],
        correct: 'birds',
        explanation: {
          rule: "Add 's' to the end of the word when there is more than one.",
          example: "I have two pens.",
          commonMistake: "Don't forget the 's' for more than one thing!"
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Nouns'
  },
  {
    id: '11',
    text: "I {{0}} swim very fast.",
    blanks: [
      {
        id: 'b11',
        options: ['can', 'am', 'do', 'is'],
        correct: 'can',
        explanation: {
          rule: "Use 'can' to show that you are able to do something.",
          example: "Birds can fly.",
          commonMistake: "Don't use 'am' here. 'I am swim' is not correct English."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Modal Verbs'
  },
  {
    id: '12',
    text: "The sun is very {{0}} today.",
    blanks: [
      {
        id: 'b12',
        options: ['bright', 'brightly', 'brighter', 'brightest'],
        correct: 'bright',
        explanation: {
          rule: "Use an adjective like 'bright' to describe how something is.",
          example: "The flower is beautiful.",
          commonMistake: "Don't use 'brightly' here. 'Brightly' is for how you do something, like 'The sun shines brightly'."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Adjectives'
  },
  {
    id: '13',
    text: "{{0}} is your best friend?",
    blanks: [
      {
        id: 'b13',
        options: ['Who', 'What', 'Where', 'When'],
        correct: 'Who',
        explanation: {
          rule: "Use 'Who' to ask about a person.",
          example: "Who is that boy?",
          commonMistake: "Don't use 'What' for a person. 'What' is for things."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Question Words'
  },
  {
    id: '14',
    text: "An elephant is {{0}} than a mouse.",
    blanks: [
      {
        id: 'b14',
        options: ['bigger', 'big', 'biggest', 'more big'],
        correct: 'bigger',
        explanation: {
          rule: "Use '-er' and 'than' to compare two things.",
          example: "I am taller than my brother.",
          commonMistake: "Don't just say 'big than'. You need the '-er' at the end!"
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Comparison'
  },
  {
    id: '15',
    text: "This is {{0}} pencil. It belongs to me.",
    blanks: [
      {
        id: 'b15',
        options: ['my', 'me', 'I', 'mine'],
        correct: 'my',
        explanation: {
          rule: "Use 'my' before a noun to show it belongs to you.",
          example: "This is my cat.",
          commonMistake: "Don't use 'mine' before a noun. You can say 'The pencil is mine', but not 'mine pencil'."
        }
      }
    ],
    difficulty: 'Beginner',
    category: 'Possessive'
  }
];
