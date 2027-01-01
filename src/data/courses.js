// Course cards on the home and Courses pages. `to` is the page behind "More info" and `tags` are
// the filters a card appears under.
import { SANSKAR } from './bands.js';

export const courses = [
  {
    name: 'Classes 1–4 SSC, CBSE & ICSE',
    category: 'School Education',
    description: 'Reading, writing, numbers and good study habits for young learners.',
    to: '/courses/classes-1-4',
    tags: ['SSC', 'CBSE', 'ICSE'],
    tone: 'sun',
    icon: 'book',
    featured: true,
  },
  {
    name: 'Classes 5–10 SSC',
    category: 'School Education',
    description: 'School subject support for SSC learners, with steady preparation for the board exam.',
    to: '/courses/classes-5-10',
    tags: ['SSC'],
    tone: 'sky',
    icon: 'book',
    featured: true,
  },
  {
    name: 'Classes 5–10 CBSE',
    category: 'School Education',
    description: 'School subject support for CBSE learners, with a focus on understanding and application.',
    to: '/courses/classes-5-10',
    tags: ['CBSE'],
    tone: 'sky',
    icon: 'globe',
    featured: true,
  },
  {
    name: 'Classes 5–10 ICSE',
    category: 'School Education',
    description: 'School subject support for ICSE learners, with practice in clear, detailed answers.',
    to: '/courses/classes-5-10',
    tags: ['ICSE'],
    tone: 'lilac',
    icon: 'bulb',
    featured: true,
  },
  {
    name: '11th–12th Science',
    category: 'Junior College',
    description: 'Clear concepts and problem practice for the Science stream.',
    to: '/courses/classes-11-12',
    tags: ['Science'],
    tone: 'mint',
    icon: 'atom',
    featured: true,
  },
  {
    name: '11th–12th Commerce',
    category: 'Junior College',
    description: 'Practical business knowledge and accounts, explained step by step.',
    to: '/courses/classes-11-12',
    tags: ['Commerce'],
    tone: 'saffron',
    icon: 'chart',
    featured: true,
  },
  {
    name: SANSKAR,
    category: 'Values and Culture',
    description: 'Prayers, Abhang, shlokas, good habits and etiquette for children.',
    to: '/sanskar-classes',
    tags: ['Sanskar'],
    tone: 'rose',
    icon: 'diya',
  },
];

export const courseFilters = ['All', 'SSC', 'CBSE', 'ICSE', 'Science', 'Commerce', 'Sanskar'];
