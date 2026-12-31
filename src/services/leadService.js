import { whatsappLink } from '../whatsapp.js';

/**
 * The single exit point for every enquiry form. Forms call submitLead() and never open
 * WhatsApp or a database themselves, so storage can be added here without touching them.
 *
 * @param {object} leadData
 * @param {'demo'|'course'|'sanskar'|'callback'|'admission'} leadData.type
 * @param {string} [leadData.course]    English course name from src/data
 * @param {string} [leadData.student]   Student's name
 * @param {string} [leadData.className] English class name, such as "Class 5"
 * @param {string} [leadData.board]
 * @param {string} [leadData.name]      Name of the person asking for a callback
 * @param {string} [leadData.phone]     Ten digits
 * @param {string} [leadData.message]
 * @returns {{ url: string, opened: boolean }} `opened` is false when the browser blocked the new
 *   tab; the form then shows `url` as a link.
 */
export function submitLead(leadData) {
  const { type, ...details } = leadData;
  const url = whatsappLink(type, details);

  // Open WhatsApp first and without awaiting anything: browsers block tabs opened later.
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;

  // TODO: Firebase Firestore integration
  // 1. npm install firebase, then create src/services/firebase.js exporting `db`.
  // 2. Save the lead here, after WhatsApp has opened, without blocking the visitor:
  //      addDoc(collection(db, 'leads'), {
  //        ...leadData, page: location.pathname, lang: getLang(), createdAt: serverTimestamp(),
  //      }).catch(reportError);
  // 3. In Firestore rules allow only `create` on /leads for visitors. Reads must need a staff
  //    login, because leads contain children's names and parents' phone numbers.
  // 4. Tell parents on the form that their details are stored, before turning this on.

  return { url, opened: Boolean(tab) };
}
