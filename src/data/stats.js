// Every confirmed figure comes from facts already published on this site.
// Unconfirmed ones show only in `npm run dev`, with a "to verify" tag. To publish
// one, get the real figure from MJ Classes, replace the value and set confirmed.
export const stats = [
  { value: 12, label: 'Class levels', detail: 'Class 1 to 12th', confirmed: true },
  { value: 2, label: 'School boards', detail: 'SSC and CBSE', confirmed: true },
  { value: 2, label: 'Junior college streams', detail: 'Science and Commerce', confirmed: true },
  { value: 18, suffix: '+', label: 'Years of teaching', detail: 'Led by Dr. Madhavi Jadhav', confirmed: true },
  { value: 100, suffix: '+', label: 'Students taught', detail: 'PLACEHOLDER', confirmed: false },
];
