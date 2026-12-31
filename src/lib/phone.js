/** Ten digits, allowing a pasted +91 or leading 0. Returns null when it is not a valid number. */
export function toMobile(value) {
  const digits = value.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
  return /^\d{10}$/.test(digits) ? digits : null;
}
