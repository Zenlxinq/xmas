/**
 * 🎮 MINI GAME — HOW WELL DO YOU KNOW US?
 * Easily customize the 5 questions, options, correct index (0-3), and sweet notes below!
 */

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'What is my absolute favorite cozy drink to share with you on a chilly evening?',
    options: [
      'Hot cocoa with extra marshmallows',
      'Iced espresso in a blizzard',
      'Plain warm water',
      'Sparkling lemon soda',
    ],
    correctIndex: 0,
    correctNote: 'Yes! Especially with whipped cream and a cute mug next to you. ☕',
    wrongNote: 'Hehe, nice try! Nothing beats warm marshmallow hot cocoa with you. ♡',
  },
  {
    id: 'q2',
    question: 'What makes an ordinary day instantly feel like Christmas to me?',
    options: [
      'Shopping at a crowded mall',
      'Spending quiet, giggly time with you',
      'Checking my email inbox',
      'Folding a mountain of laundry',
    ],
    correctIndex: 1,
    correctNote: 'Spot on! You are my favorite holiday feeling all year round. ✨',
    wrongNote: 'Aww close—actually, just being with you turns any day into magic! ♡',
  },
  {
    id: 'q3',
    question: 'Which sweet gift would I happily pick over anything wrapped under the tree?',
    options: [
      'A million tiny socks',
      'Another long warm hug from you',
      'A giant cardboard box',
      'A very loud alarm clock',
    ],
    correctIndex: 1,
    correctNote: 'Always a hundred percent! Your hugs are the best present ever. 🤍',
    wrongNote: 'Nope! I would trade a whole sleigh full of presents for one of your hugs. ♡',
  },
  {
    id: 'q4',
    question: 'What color palette did I secretly know you would love for this little wonderland?',
    options: [
      'Neon lime and bright orange',
      'Pitch black and steel gray',
      'Sweet pastel pink, cream & soft rose',
      'Muddy brown and mustard',
    ],
    correctIndex: 2,
    correctNote: 'You know it! Soft pink, dreamy cream, and sparkling fairy lights. 🎀',
    wrongNote: 'Gasp! Clearly pastel pink, cream, and rose—the prettiest Christmas ever. ♡',
  },
  {
    id: 'q5',
    question: 'Who is officially the cutest, most wonderful person reading this right now?',
    options: [
      'A grumpy snowman',
      'Santa’s third reindeer',
      'Definitely not a gingerbread cookie',
      'You, my favorite person in the world ♡',
    ],
    correctIndex: 3,
    correctNote: '1000/10! Never forget how adorable and loved you are. 💕',
    wrongNote: 'Wrong answer detected! The only right answer is YOU, silly. ♡',
  },
];

export const QUIZ_FINAL_MESSAGE =
  "No matter how many answers you get right, you're still my favorite person. ♡";
