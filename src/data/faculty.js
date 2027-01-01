// Teachers, in the order they are shown on the Home and Faculty pages.
// PHOTO SLOT: to change a photo, replace the file in public/assets/ (portrait, about 1100 x 1400 px, WebP,
// same file name). To add a teacher, add an entry here and a photo in public/assets/.
// `highlight` is the badge under the name: experience, qualifications or a strength.
// Optional: `qualifications` (a line above the badge), `award` (the gold badge on the photo) and
// `closeUp: true` for a photo already taken close to the face, which is then not zoomed in further.
export const faculty = [
  {
    name: 'Dr. Madhavi Jadhav',
    role: 'Founder – M J Classes, Kharadi',
    qualifications: 'M.Sc. | M.Phil. | Ph.D.',
    highlight: '18+ Years of Teaching Experience',
    award: 'M.Sc. in Chemistry – Gold Medalist',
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
  {
    // PLACEHOLDER, OWNER TO CONFIRM: everything except the name and photo (role, highlight, bio and
    // subjects) is stand-in text until her degree and subjects are known. Edit it here and in
    // src/i18n/mr.js, where the Marathi spelling of her name also needs confirming.
    name: 'Ms. Yougali Prakash Hadwale',
    role: 'Faculty — School & Foundation Studies',
    highlight: 'Personal Attention',
    photo: '/assets/yougali-hadwale.webp',
    alt: 'Portrait of Ms. Yougali Prakash Hadwale',
    closeUp: true,
    bio: 'Ms. Yougali Prakash Hadwale explains each idea patiently, one step at a time. With structured homework support and regular practice, she helps school students build everyday confidence.',
    subjects: ['Concept Clarity', 'Regular Practice', 'Student Mentoring'],
  },
];

export const founder = faculty[0];
