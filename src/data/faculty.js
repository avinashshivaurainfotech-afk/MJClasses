// PHOTO SLOT: to change a photo, replace the file in public/assets/ (portrait, about 1100 x 1400 px,
// same file name). To add a teacher, add an entry here and a photo in public/assets/.
export const faculty = [
  {
    name: 'Dr. Madhavi Jadhav',
    role: 'Founder – M J Classes, Kharadi',
    experience: '18+ Years of Teaching Experience',
    photo: '/assets/dr-madhavi-jadhav.jpeg',
    alt: 'Portrait of Dr. Madhavi Jadhav',
    bio: 'With a deep passion for teaching, Dr. Madhavi Jadhav guides students with personal attention and a belief in each learner’s potential.',
    quote: 'Every child has the potential to achieve something wonderful when given the right guidance, encouragement and opportunities.',
    more: '/about',
  },
  {
    // PLACEHOLDER: everything here except the name and photo is sample text. Replace it, and the
    // matching Marathi in src/i18n/mr.js, once Shubham Gholap confirms the details.
    name: 'Shubham Gholap',
    role: 'Faculty — Mathematics & Science',
    experience: 'Concept-First Teaching',
    photo: '/assets/shubham-gholap.jpeg',
    alt: 'Portrait of Shubham Gholap',
    bio: 'Shubham Gholap explains the concept first and the formula second. With regular doubt-solving and friendly guidance, school and junior college students grow sure of every step.',
    subjects: ['Mathematics', 'Science', 'Exam Prep', 'Doubt-Solving'],
  },
];

export const founder = faculty[0];
