// The class groups. Each entry fills a home page card, its /courses/<slug> page and the enquiry window.
//
// OWNER TO CONFIRM: `subjects` lists what the board syllabus normally covers at each stage. It is
// not yet a confirmed list of what MJ Classes teaches, and the page says so. Edit it once confirmed.
import primaryStudent from '../../assets/goal-classes-1-4.webp';
import schoolStudent from '../../assets/goal-classes-5-10.webp';
import collegeStudent from '../../assets/goal-commerce-young-adult.webp';

export const bands = [
  {
    slug: 'classes-1-4',
    name: 'Classes 1–4',
    label: '1st to 4th',
    stage: 'FOUNDATION YEARS',
    tone: 'sun',
    tags: ['SSC', 'CBSE', 'ICSE'],
    image: primaryStudent,
    alt: 'Smiling young school student holding notebooks',
    summary: 'Interactive learning, personal attention and strong conceptual foundations.',
    title: ['A happy start.', 'A strong foundation.'],
    intro: 'In these years children learn how to learn. We go at a gentle pace, explain with examples they know and make room for every question.',
    subjects: [
      { icon: 'book', name: 'Languages', detail: 'Reading aloud, neat handwriting, spelling and writing simple sentences.' },
      { icon: 'numbers', name: 'Mathematics', detail: 'Numbers, tables, the four operations, shapes and measurement.' },
      { icon: 'leaf', name: 'Environmental Studies', detail: 'Family, food, plants, animals and the world around us.' },
      { icon: 'star', name: 'Study habits', detail: 'Finishing homework, keeping books tidy and asking when something is unclear.' },
    ],
    approach: [
      ['Learn by doing', 'Children talk, draw, count and practise, so an idea makes sense before it is written down.'],
      ['One small step at a time', 'We check that a child has understood before moving to the next topic.'],
      ['Praise and patience', 'Effort is noticed, mistakes are fine and shy children get time to speak.'],
    ],
  },
  {
    slug: 'classes-5-10',
    name: 'Classes 5–10',
    label: '5th to 10th',
    stage: 'SCHOOL YEARS',
    tone: 'sky',
    tags: ['SSC', 'CBSE', 'ICSE'],
    image: schoolStudent,
    alt: 'Smiling school student with a backpack, holding an open book',
    summary: 'Strengthen academic concepts, build confidence and prepare for school examinations.',
    title: ['Clear concepts.', 'Confident exams.'],
    intro: 'Subjects get deeper each year. We strengthen the basics, connect new topics to what students already know and prepare them step by step for school and board exams.',
    subjects: [
      { icon: 'numbers', name: 'Mathematics', detail: 'Arithmetic, algebra and geometry, solved step by step.' },
      { icon: 'flask', name: 'Science', detail: 'Physics, chemistry and biology explained through everyday examples.' },
      { icon: 'globe', name: 'Social Science', detail: 'History, civics and geography, learned for meaning and not only for dates.' },
      { icon: 'book', name: 'Languages', detail: 'Grammar, comprehension and clear written answers.' },
      { icon: 'star', name: 'Exam preparation', detail: 'Revision, written practice and presenting answers well.' },
    ],
    approach: [
      ['Understand first', 'We explain why a method works, so students are not left with only a formula to memorise.'],
      ['Practise with feedback', 'Written practice shows where a student is stuck, and we go back to that point.'],
      ['Prepare calmly', 'Regular revision keeps school tests and board exams from becoming a last-minute rush.'],
    ],
  },
  {
    slug: 'classes-11-12',
    name: 'Classes 11–12',
    label: '11th to 12th',
    stage: 'JUNIOR COLLEGE',
    tone: 'navy',
    tags: ['Science', 'Commerce'],
    image: collegeStudent,
    alt: 'Smiling junior college student with a backpack and notebooks',
    summary: 'Focused subject learning, conceptual clarity and structured board examination preparation.',
    title: ['Go deeper.', 'Aim higher.'],
    intro: 'The jump from 10th to junior college is a big one. We help Science and Commerce students build clear concepts early and prepare steadily for their board exams.',
    subjects: [
      { icon: 'atom', stream: 'Science', name: 'Physics', detail: 'Laws, derivations and numerical problems.' },
      { icon: 'flask', stream: 'Science', name: 'Chemistry', detail: 'Physical, organic and inorganic chemistry.' },
      { icon: 'leaf', stream: 'Science', name: 'Biology', detail: 'Plant and human biology with clear diagrams.' },
      { icon: 'numbers', stream: 'Science and Commerce', name: 'Mathematics', detail: 'Concepts first, then plenty of problem practice.' },
      { icon: 'ledger', stream: 'Commerce', name: 'Book-keeping and Accountancy', detail: 'Journal entries, ledgers and final accounts.' },
      { icon: 'chart', stream: 'Commerce', name: 'Economics', detail: 'Demand, supply, money and the Indian economy.' },
      { icon: 'briefcase', stream: 'Commerce', name: 'Organisation of Commerce', detail: 'How businesses are formed, run and managed.' },
    ],
    approach: [
      ['Bridge the gap from 10th', 'We revisit the basics each new chapter depends on.'],
      ['Concept, then problem', 'Students learn the idea, see it solved and then solve it themselves.'],
      ['Ready for the board paper', 'Planned revision and written answers build speed and accuracy.'],
    ],
  },
];

export const SANSKAR = 'Sanskar Classes';

/** The four choices in the enquiry window. */
export const enquiryChoices = [
  ...bands.map(({ name, tags, tone }) => ({ name, details: tags, tone })),
  { name: SANSKAR, details: ['Values and Culture'], tone: 'rose' },
];

/** Options of the admission form, in English; the form translates them. */
export const classOptions = [
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
  '11th', '12th', SANSKAR,
];
export const boardOptions = ['SSC', 'CBSE', 'ICSE', 'Science', 'Commerce', 'Not sure'];
