export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Accepts Ghana numbers (024..., +233 24..., 233 24...) and, loosely,
// international numbers for clients abroad. Spaces/dashes are ignored.
export const validatePhone = (phone) => {
  const cleaned = String(phone).replace(/[\s\-()]/g, '');
  return /^(\+?233|0)[2-9]\d{8}$/.test(cleaned) || /^\+\d{8,15}$/.test(cleaned);
};

export const validateSurveyRequest = (values) => {
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = 'Please enter your name';
  }

  if (!values.phone?.trim()) {
    errors.phone = 'Please enter a phone number we can reach you on';
  } else if (!validatePhone(values.phone)) {
    errors.phone = 'Please enter a valid phone number, e.g. 024 123 4567';
  }

  // Email is optional, but must be valid if given
  if (values.email?.trim() && !validateEmail(values.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  if (!values.surveyType) {
    errors.surveyType = 'Please choose the type of survey';
  }

  if (!values.location?.trim()) {
    errors.location = 'Please tell us where the site is';
  }

  return errors;
};
