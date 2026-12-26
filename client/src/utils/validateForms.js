const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',      // .jpg, .jpeg
  'image/png',       // .png
  'image/webp',      // .webp (moderní webový formát)
  'image/avif',      // .avif (nejnovější úsporný formát)
  'image/gif',       // .gif (animace)
  'image/svg+xml',   // .svg (vektory - vymaž, pokud nechceš riziko XSS)
  'image/bmp',       // .bmp
  'image/tiff',      // .tiff, .tif
  'image/heic',      // .heic (fotky z iPhonu - Cloudinary je umí převést)
  'image/heif',      // .heif (fotky z iPhonu)
  'image/x-icon',    // .ico (ikony)
  'image/vnd.microsoft.icon' // .ico (alternativní MIME typ)
];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_UPPER = /^(?=.*[A-Z])/;
const REGEX_LOWER = /^(?=.*[a-z])/;
const REGEX_NUM = /(?=.*\d)/;

export const validateRegister = (values, options= {}) => {
  const { requireImage = true } = options;
  const errors = {};
  if (!values.name || !values.name.trim()) {
    errors.name = "Enter name!";
  } else if (values.name.trim().length < 2) {
    errors.name = "The name must have at least 2 char!";
  }

  // surname
  if (!values.surname || !values.surname.trim()) {
    errors.surname = "Enter surname!";
  } else if (values.surname.trim().length < 2) {
    errors.surname = "The surname must have at least 2 char!";
  }

  // email
  if (!values.email || !values.email.trim()) {
    errors.email = "Enter e-mail!";
  } else if (!REGEX_EMAIL.test(values.email.trim())) {
    errors.email = "Please enter a valid email address!";
  }

  // age
  const numericAge = Number(values.age);
  if (!values.age && values.age !== 0) {
    errors.age = "Enter age!";
  } else if (!Number.isInteger(numericAge)) {
    errors.age = "Age must be an integer!";
  } else if (numericAge < 18) {
    errors.age = "No legal age!";
  }

  // image (upload souboru)
  const file = values.image;
  if (!file) {
    if (requireImage) {
      errors.image = "Please upload a profile portrait image!";
    }
  } else {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      errors.image = "Allowed all image formats!";
    } else if (file.size > MAX_IMAGE_SIZE_BYTES) {
      errors.image = "The maximum image size is 5 MB!";
    }
  }

  // password
  if (!values.password || !values.password.trim()) {
    errors.password = "Enter password!";
  } else if (values.password.length < 8) {
    errors.password = "Password should be 8 characters long!";
  } else if (!REGEX_UPPER.test(values.password)) {
    errors.password = "Password must contain at least 1 uppercase letter!";
  } else if (!REGEX_LOWER.test(values.password)) {
    errors.password = "Password must contain at least 1 lowercase letter!";
  } else if (!REGEX_NUM.test(values.password)) {
    errors.password = "Password must have at least 1 digit!";
  }

  // confirmPassword
  if (!values.confirmPassword || !values.confirmPassword.trim()) {
    errors.confirmPassword = "Enter confirm password!";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Password don't match!";
  }

  return errors;
};

export const validateLogin = (values) => {
  const errors = {};

  if (!values.email || !values.email.trim()) {
    errors.email = 'Enter e-mail!';
  } else if (!REGEX_EMAIL.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address!';
  }

  if (!values.password || !values.password.trim()) {
    errors.password = 'Enter password!';
  }

  return errors;
};
