// Every WhatsApp message and link on the site is made here, in the language being viewed.
import { business } from './config/site.js';
import { getLang, t } from './i18n/index.js';

const lines = (...parts) => parts.filter(Boolean).join('\n');

const messages = {
  en: {
    general: () => 'Hello MJ Classes, I would like to know more about your courses (SSC, CBSE & ICSE, Junior College, Sanskar Classes) and the admission process.',
    demo: ({ course }) => (course
      ? `Hello MJ Classes, I would like to book a free demo class for ${course}. Please share a suitable day and time.`
      : 'Hello MJ Classes, I would like to book a free demo class for my child. Please share a suitable day and time.'),
    course: ({ course }) => `Hello MJ Classes, I am interested in ${course}. Please share the current batches, timings and fees.`,
    sanskar: () => 'Hello MJ Classes, I would like to know more about Sanskar Classes for my child. Please share the age group, days, timings and fees.',
    callback: ({ name, phone, course }) => lines(
      'Hello MJ Classes, please call me back.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Interested in: ${course}`,
    ),
    admission: ({ student, className, board, phone, message }) => lines(
      'Hello MJ Classes, I would like to enquire about admission.',
      `Student name: ${student}`,
      `Class: ${className}`,
      `Board / stream: ${board || 'Not specified'}`,
      `Parent’s phone: ${phone}`,
      message && `Message: ${message}`,
    ),
  },
  mr: {
    general: () => 'नमस्कार MJ Classes, मला तुमचे अभ्यासक्रम (SSC, CBSE आणि ICSE, कनिष्ठ महाविद्यालय, संस्कार वर्ग) आणि प्रवेश प्रक्रियेविषयी अधिक माहिती हवी आहे.',
    demo: ({ course }) => (course
      ? `नमस्कार MJ Classes, मला "${course}" साठी मोफत डेमो वर्ग हवा आहे. कृपया सोयीचा दिवस आणि वेळ कळवा.`
      : 'नमस्कार MJ Classes, मला माझ्या पाल्यासाठी मोफत डेमो वर्ग हवा आहे. कृपया सोयीचा दिवस आणि वेळ कळवा.'),
    course: ({ course }) => `नमस्कार MJ Classes, मला "${course}" विषयी माहिती हवी आहे. कृपया सध्याच्या बॅच, वेळा आणि शुल्क कळवा.`,
    sanskar: () => 'नमस्कार MJ Classes, मला माझ्या पाल्यासाठी संस्कार वर्गाविषयी अधिक माहिती हवी आहे. कृपया वयोगट, दिवस, वेळा आणि शुल्क कळवा.',
    callback: ({ name, phone, course }) => lines(
      'नमस्कार MJ Classes, कृपया मला कॉल करा.',
      `नाव: ${name}`,
      `फोन: ${phone}`,
      `चौकशी: ${course}`,
    ),
    admission: ({ student, className, board, phone, message }) => lines(
      'नमस्कार MJ Classes, मला प्रवेशाविषयी चौकशी करायची आहे.',
      `विद्यार्थ्याचे नाव: ${student}`,
      `इयत्ता: ${className}`,
      `मंडळ / शाखा: ${board || 'दिलेले नाही'}`,
      `पालकांचा फोन: ${phone}`,
      message && `संदेश: ${message}`,
    ),
  },
};

/**
 * @param {'general'|'demo'|'course'|'sanskar'|'callback'|'admission'} type
 * @param {object} details Values in English; course, class and board are translated here.
 */
export function buildMessage(type, details = {}) {
  const { course, className, board } = details;
  return messages[getLang()][type]({
    ...details,
    course: course && t(course),
    className: className && t(className),
    board: board && t(board),
  });
}

export const whatsappLink = (type = 'general', details) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(buildMessage(type, details))}`;

/** The right message for a course: Sanskar Classes has its own. */
export const courseLink = (course) =>
  (course === 'Sanskar Classes' ? whatsappLink('sanskar') : whatsappLink('course', { course }));
