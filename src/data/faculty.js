// PHOTO SLOT: to change a photo, replace the file in public/assets/ (portrait, about 1100 x 1400 px, WebP,
// same file name). To add a teacher, add an entry here and a photo in public/assets/.
// `highlight` is the line that stands out beside the name: experience or qualifications.
export const faculty = [
  {
    name: 'Dr. Madhavi Jadhav',
    role: 'Founder – M J Classes, Kharadi',
    highlight: '18+ Years of Teaching Experience',
    photo: '/assets/dr-madhavi-jadhav.webp',
    alt: 'Portrait of Dr. Madhavi Jadhav',
    bio: 'With a deep passion for teaching, Dr. Madhavi Jadhav guides students with personal attention and a belief in each learner’s potential.',
    quote: 'Every child has the potential to achieve something wonderful when given the right guidance, encouragement and opportunities.',
    more: '/about',
  },
  {
    // OWNER TO REVIEW: the name and qualifications are confirmed. `bio` and `subjects` are draft
    // wording; edit them here and in src/i18n/mr.js.
    name: 'Mr. Shubham Gholap',
    role: 'Faculty – M J Classes, Kharadi',
    highlight: 'B.E. Mechanical | M.A. Economics',
    photo: '/assets/shubham-gholap.webp',
    alt: 'Portrait of Mr. Shubham Gholap',
    bio: 'Mr. Shubham Gholap mentors students with a focus on conceptual clarity, structured exam preparation and analytical thinking. With a background in engineering and economics, he helps learners connect ideas, plan their studies and ask questions with confidence.',
    subjects: ['Conceptual Clarity', 'Structured Exam Prep', 'Economics & Analytical Thinking', 'Student Mentoring'],
  },
];

export const founder = faculty[0];
