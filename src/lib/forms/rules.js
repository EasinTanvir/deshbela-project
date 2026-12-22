const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB_PATTERN = /^https?:\/\/[^\s]+\.[^\s]+$/;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function text({ label, min = 0, max = 0, required = true } = {}) {
  const rules = {
    validate: (value) => {
      const length = (value || "").trim().length;
      if (length === 0) return required ? `Please write ${label || "this"}.` : true;
      if (min && length < min) return `Please write at least ${min} letters.`;
      if (max && length > max) return `Please keep this under ${max} letters.`;
      return true;
    },
  };
  return rules;
}

export function after(field, message, rule) {
  return {
    validate: (value, values) => {
      if ((value || "").trim() && !(values[field] || "").trim()) return message;
      return rule.validate(value, values);
    },
  };
}

export function email({ required = true } = {}) {
  return {
    validate: (value) => {
      const entry = (value || "").trim();
      if (!entry) return required ? "Please write your email address." : true;
      return EMAIL_PATTERN.test(entry) || "Please write a valid email address.";
    },
  };
}

export function webAddress({ required = false } = {}) {
  return {
    validate: (value) => {
      const entry = (value || "").trim();
      if (!entry) return required ? "Please write the web address." : true;
      return WEB_PATTERN.test(entry) || "Please write the full web address, starting with https://";
    },
  };
}

export function requiredChoice(message) {
  return { validate: (value) => Boolean(value) || message };
}

export function password({ min = 8, required = true } = {}) {
  return {
    validate: (value) => {
      if (!value) return required ? "Please write your password." : true;
      return value.length >= min || `Use at least ${min} characters.`;
    },
  };
}

export function imageFile({ required = false } = {}) {
  return {
    validate: (files) => {
      const file = files && files[0];
      if (!file) return required ? "Please choose a photo." : true;
      if (!IMAGE_TYPES.includes(file.type)) return "Please upload a JPG, PNG or WebP photo.";
      if (file.size > MAX_IMAGE_BYTES) return "The photo is too big. Please choose one under 2 MB.";
      return true;
    },
  };
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{6,17}$/;

export function slug({ required = true } = {}) {
  return {
    validate: (value) => {
      const entry = (value || "").trim();
      if (!entry) return required ? "Please write the web address." : true;
      return SLUG_PATTERN.test(entry) || "Use only small letters, numbers and dashes.";
    },
  };
}

export function phone() {
  return {
    validate: (value) => PHONE_PATTERN.test((value || "").trim()) || "Please write a valid phone number.",
  };
}

export function strongPassword() {
  return {
    validate: (value) => {
      if (!value) return "Please choose a password.";
      const strong = value.length >= 8 && /[A-Za-z]/.test(value) && /[0-9]/.test(value);
      return strong || "Use at least 8 characters with at least one letter and one number.";
    },
  };
}

export function sameAs(otherField, message) {
  return {
    validate: (value, values) => (value && value === values[otherField]) || message,
  };
}

export function choice(message) {
  return { validate: (value) => (value ? true : message) };
}

export function number({ min, max, whole = false, message }) {
  return {
    validate: (value) => {
      const entry = String(value ?? "").trim();
      const parsed = Number(entry);
      const valid = entry !== "" && Number.isFinite(parsed) && parsed >= min && parsed <= max && (!whole || Number.isInteger(parsed));
      return valid || message;
    },
  };
}
