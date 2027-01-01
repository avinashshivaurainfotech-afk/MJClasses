// Every address on the site, with the title and description search engines and link previews show.
// vite.config.js builds one HTML file per entry and the sitemap from this list; App.jsx reads the
// same entries when someone moves between pages.
export const pages = [
  {
    path: '/',
    title: 'MJ Classes Kharadi | SSC, CBSE & ICSE Coaching',
    description: 'Coaching in Kharadi, Pune for Classes 1–10 SSC, CBSE & ICSE, 11th–12th Science and Commerce, and Sanskar Classes for children.',
  },
  {
    path: '/about',
    title: 'About Us | MJ Classes, Kharadi',
    description: 'The story behind MJ Classes, Kharadi, for SSC, CBSE & ICSE students, and its founder, Dr. Madhavi Jadhav, with 18+ years of teaching experience.',
  },
  {
    path: '/courses',
    title: 'All Courses | MJ Classes, Kharadi',
    description: 'Compare school (SSC, CBSE & ICSE), junior college and Sanskar Classes at MJ Classes in Kharadi, Pune.',
  },
  {
    path: '/courses/classes-1-4',
    title: 'Classes 1–4 | MJ Classes, Kharadi',
    description: 'Reading, writing, numbers and good study habits for Classes 1–4 SSC, CBSE & ICSE in Kharadi, Pune.',
  },
  {
    path: '/courses/classes-5-10',
    title: 'Classes 5–10 | MJ Classes, Kharadi',
    description: 'Clear concepts and board exam preparation for Classes 5–10 SSC, CBSE & ICSE in Kharadi, Pune.',
  },
  {
    path: '/courses/classes-11-12',
    title: 'Classes 11–12 Science and Commerce | MJ Classes, Kharadi',
    description: 'Subject learning and board exam preparation for 11th and 12th Science and Commerce in Kharadi, Pune.',
  },
  {
    path: '/sanskar-classes',
    title: 'Sanskar Classes for Children | MJ Classes, Kharadi',
    description: 'Prayers, Shubham Karoti, Hanuman Chalisa, Ramraksha, Abhang, Manache Shlok and good manners for children in Kharadi, Pune.',
  },
  {
    path: '/faculty',
    title: 'Faculty | MJ Classes, Kharadi',
    description: 'Meet Dr. Madhavi Jadhav, founder of MJ Classes, with 18+ years of teaching experience, and teachers Mr. Shubham Gholap and Ms. Yougali Prakash Hadwale.',
  },
  {
    path: '/contact',
    title: 'Contact and Directions | MJ Classes, Kharadi',
    description: 'Phone, WhatsApp, class hours and directions to MJ Classes in Kharadi, Pune.',
  },
  {
    path: '/admission',
    title: 'Admission and Free Demo | MJ Classes, Kharadi',
    description: 'Ask about admission or a free demo class at MJ Classes. Your enquiry opens in WhatsApp, ready to send.',
  },
];

export const notFoundPage = {
  title: 'Page not found | MJ Classes',
  description: 'This page does not exist.',
};
