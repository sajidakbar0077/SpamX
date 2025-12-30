const nameRegex = /^[A-Za-z][A-Za-z\s'-]{1,49}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordRegex = /^[^\s]{8,}$/;
const cityRegex = /^[\p{L}\s\.\-]{2,}$/u;
const countryRegex = /^[\p{L}\s\.\-]{2,}$/u;
const phoneRegex = /^\+?[\d\s\-()]{7,15}$/;

export function registerValidation(name, email, password) {
  const errors = {};

  if (!name || !nameRegex.test(name.trim())) {
    errors.name = 'Enter a valid name';
  }

  if (!email || !emailRegex.test(email.trim())) {
    errors.email = 'Enter a valid email';
  }

  if (!password || !passwordRegex.test(password)) {
    errors.password = 'Password must be 8+ characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function loginValidation(email, password) {
  const errors = {};

  if (!email || !emailRegex.test(email.trim())) {
    errors.email = 'Enter a valid email';
  }

  if (!password || !passwordRegex.test(password)) {
    errors.password = 'Password must be 8+ characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function workerProfileFormValidation(
  city,
  country,
  phone,
  skills,
  location,
  profileImage
) {
  const errors = {};
  if (!city || cityRegex.test(city.trim())) {
    errors.city = 'Enter a valid City/Area name';
  }
  if (!country || countryRegex.test(country.trim())) {
    errors.country = 'Enter a valid Country name';
  }
  if (!phone || phoneRegex.test(phone.trim())) {
    errors.phone = 'Enter a valid Phone number';
  }
  if (!skills || skills.length == 0) {
    errors.skills = 'Please add a Skill';
  }
  if (!profileImage || profileImage == null) {
    errors.profile = 'Please add a profile picture';
  }
  if (
    !location ||
    Object.values(location).every(
      value => value === '' || value === null || value === undefined,
    )
  ) {
    errors.gps = 'Please add your current location';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
