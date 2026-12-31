// Home page banners. An action is either a page (`to`), a WhatsApp message (`whatsapp`) or the
// enquiry window (`enquiry`).
import { business } from '../config/site.js';
import heroStudent from '../../assets/mj-hero-student.webp';
import classroom from '../../assets/student-hub-classroom.webp';
import youngStudent from '../../assets/goal-classes-1-4.webp';
import { sanskarImage } from './sanskar.js';

export const slides = [
  {
    name: 'Welcome',
    eyebrow: 'WELCOME TO MJ CLASSES · KHARADI',
    title: ['Learn Today,', 'Lead Tomorrow.'],
    lead: 'School support for Classes 1–10 SSC and CBSE, plus 11th–12th Science and Commerce learning in Kharadi.',
    primary: { label: 'Book a free demo', enquiry: 'demo' },
    secondary: { label: 'Explore courses', to: '/courses' },
    facts: [
      ['Classes 1–10', 'SSC and CBSE'],
      ['11th–12th', 'Science and Commerce'],
      [business.days, business.hours],
    ],
    image: heroStudent,
    alt: 'A cheerful student celebrating an achievement, surrounded by science and learning graphics.',
    note: 'Learning that grows with you',
  },
  {
    name: 'Admissions Open',
    eyebrow: 'ADMISSIONS OPEN',
    title: ['Admissions are open.', 'Find your batch.'],
    lead: 'Tell us the student’s class and we’ll share current batches, timings and fees.',
    primary: { label: 'Enquire about admission', to: '/admission' },
    secondary: { label: 'Ask on WhatsApp', whatsapp: 'general' },
    image: classroom,
    alt: 'Illustrative classroom scene with students learning together',
    note: 'Clear teaching, steady guidance',
  },
  {
    name: 'Free Demo Class',
    eyebrow: 'FREE DEMO CLASS',
    title: ['See how we teach,', 'before you join.'],
    lead: 'Request a free demo class for your child. We’ll confirm a suitable day and time with you.',
    primary: { label: 'Book a free demo', enquiry: 'demo' },
    secondary: { label: 'Ask on WhatsApp', whatsapp: 'demo' },
    image: youngStudent,
    alt: 'Smiling young school student holding notebooks',
    note: 'Meet us before you decide',
  },
  {
    name: 'Sanskar Classes',
    eyebrow: 'NEW · SANSKAR CLASSES',
    title: ['Good habits.', 'Strong values.'],
    lead: 'Prayers, Abhang, shlokas and everyday manners for children, taught with care.',
    primary: { label: 'Explore Sanskar Classes', to: '/sanskar-classes' },
    secondary: { label: 'Ask on WhatsApp', whatsapp: 'sanskar' },
    image: sanskarImage.src,
    alt: sanskarImage.alt,
    note: 'Values that stay for life',
  },
];
