import './styles/main.scss';
import uploadIcon from './assets/icons/icon-upload.svg';
import infoIcon from './assets/icons/icon-info.svg';
import logoMark from './assets/images/logo-mark.svg';
import logoFull from './assets/images/logo-full.svg';
import defaultAvatar from './assets/images/image-avatar.jpg';
import githubIcon from './assets/icons/icon-github.svg';

// Constants
const MAX_FILE_SIZE_KB = 500;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_KB * 1024;

const MESSAGES = {
  default: `<img src="${infoIcon}" class="info-icon" alt="Info icon"> Upload your photo (JPG or PNG, max size: ${MAX_FILE_SIZE_KB}KB).`,
  fileTooLarge: `<img src="${infoIcon}" class="info-icon icon-error" alt="Info icon"> File too large. Please upload a photo under ${MAX_FILE_SIZE_KB}KB.`,
  imageRequired: `<img src="${infoIcon}" class="info-icon icon-error" alt="Info icon"> Upload your photo (JPG or PNG, max size: ${MAX_FILE_SIZE_KB}KB).`,
  nameRequired: `<img src="${infoIcon}" class="info-icon icon-error" alt="Info icon"> Please enter your full name.`,
  emailRequired: `<img src="${infoIcon}" class="info-icon icon-error" alt="Info icon"> Please enter a valid email address.`,
  usernameRequired: `<img src="${infoIcon}" class="info-icon icon-error" alt="Info icon"> Please enter a valid GitHub username.`,
};

// DOM elements
const heroSection = document.querySelector('.hero-section');
const registrationSection = document.querySelector('.registration-section');
const form = registrationSection.querySelector('.form');
const fileInput = form.elements['avatar'];
const nameInput = form.elements['full-name'];
const emailInput = form.elements['email-address'];
const githubInput = form.elements['github-username'];
const iconContainer = form.querySelector('.form__icon-container');
const icon = form.querySelector('.form__icon');
const formInstruction = form.querySelector('.form__instruction');
const removeImageButton = form.querySelector('.form__button--remove');
const changeImageButton = form.querySelector('.form__button--change');
const helperText = form.querySelector('.form__helper');
const ticket = document.querySelector('.ticket');
let previewImageUrl = '';

// Validation
const isFileSizeValid = (file) => file && file.size <= MAX_FILE_SIZE_BYTES;

const isNameValid = (name) => name && name.trim() !== '';

const isEmailValid = (email) => {
  const emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  return email && emailRegExp.test(email);
};

const isGitHubUsernameValid = (username) => {
  const githubUsernameRegExp =
    /^(?!.*--)[a-zA-Z0-9_]([a-zA-Z0-9_-]{0,37}[a-zA-Z0-9_])?$/;

  return username && githubUsernameRegExp.test(username);
};

// UI updates
const showUploadedImage = (imageUrl) => {
  if (previewImageUrl) {
    URL.revokeObjectURL(previewImageUrl);
  }
  previewImageUrl = imageUrl;
  icon.src = imageUrl;
  iconContainer.classList.add('form__icon-container--filled');
  icon.classList.add('form__icon--filled');
  formInstruction.classList.add('hidden');
  removeImageButton.classList.remove('hidden');
  changeImageButton.classList.remove('hidden');
};

const resetImageUpload = () => {
  if (previewImageUrl) {
    URL.revokeObjectURL(previewImageUrl);
    previewImageUrl = '';
  }
  icon.src = uploadIcon;
  iconContainer.classList.remove('form__icon-container--filled');
  icon.classList.remove('form__icon--filled');
  formInstruction.classList.remove('hidden');
  removeImageButton.classList.add('hidden');
  changeImageButton.classList.add('hidden');
  fileInput.value = '';
};

const showHelperMessage = (message, isError = false) => {
  helperText.innerHTML = message;
  if (isError) {
    helperText.classList.add('error');
  } else {
    helperText.classList.remove('error');
  }
};

const showErrorMessage = (input, message, isError = false) => {
  const errorElement = input.parentElement.querySelector('.error-message');

  if (isError) {
    errorElement.innerHTML = message;
    errorElement.classList.remove('hidden');
  } else {
    errorElement.classList.add('hidden');
  }
};

const showMissingDataError = (input, isError = true) => {
  isError ? input.classList.add('error') : input.classList.remove('error');
};

const setAriaInvalid = (input, hasError) => {
  input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
};

const updateFieldErrorState = ({ input, hasError, message = '' }) => {
  showMissingDataError(input, hasError);
  showErrorMessage(input, message, hasError);
  setAriaInvalid(input, hasError);
};

const resetFieldStates = (...inputs) => {
  inputs.forEach((input) =>
    updateFieldErrorState({ input, hasError: false, message: '' })
  );
};

const validateField = ({ input, validator, message, value = input.value }) => {
  const isValid = validator(value);
  updateFieldErrorState({
    input,
    hasError: !isValid,
    message: isValid ? '' : message,
  });
  return isValid;
};

const fieldValidations = [
  {
    input: nameInput,
    validator: isNameValid,
    message: MESSAGES.nameRequired,
  },
  {
    input: emailInput,
    validator: isEmailValid,
    message: MESSAGES.emailRequired,
  },
  {
    input: githubInput,
    validator: isGitHubUsernameValid,
    message: MESSAGES.usernameRequired,
  },
];

const updateTicket = (fullName, emailAddress, githubUsername) => {
  const ticketNumber = Math.floor(Math.random() * 100000)
    .toString()
    .padStart(6, '0');
  const avatarSrc = previewImageUrl || defaultAvatar;

  // Split name into words and wrap each with gradient span
  const nameWords = fullName
    .split(' ')
    .map((word) => `<span class="ticket__name--gradient">${word}</span>`)
    .join(' ');

  ticket.innerHTML = `
    <figure class="brand">
      <img src="${logoFull}" alt="Conference logo" class="brand__logo">
    </figure>
    <h2 class="ticket__title">Congrats, ${nameWords}! Your ticket is ready.</h2>
    <p class="ticket__message">We've emailed your ticket to <span class="ticket__email">${emailAddress}</span> and will send updates in the run up to the event.</p>
    <div class="ticket__container">
      <div>
        <div class="ticket__event-info">
          <img src="${logoMark}" alt="Conference logo mark" class="ticket__logo">
          <div class="ticket__event-info--text">
            <p class="ticket__event">Coding Conf</p>
            <p class="ticket__details">Jan 31, 2025 / Austin, TX</p>
          </div>
        </div>
        <div class="ticket__user-info">
          <img src="${avatarSrc}" alt="Ticket avatar" class="ticket__avatar">
          <div class="ticket__user-info--text">
            <p class="ticket__name">${fullName}</p>
            <div class="ticket__github-info">
              <img src="${githubIcon}" alt="GitHub icon" class="ticket__github-icon">
              <p class="ticket__github-username">@${githubUsername}</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <p class="ticket__number">#${ticketNumber}</p>
      </div>
    </div>
  `;
};

const showTicket = () => {
  registrationSection.classList.add('hidden');
  heroSection.classList.add('hidden');
  ticket.classList.remove('hidden');
};

// Event handlers
const setFileInputValidity = (hasError) => {
  fileInput.setAttribute('aria-invalid', hasError ? 'true' : 'false');
};

const validateAvatarFile = (file, { resetOnError = false } = {}) => {
  if (!file) {
    showHelperMessage(MESSAGES.imageRequired, true);
    setFileInputValidity(true);
    if (resetOnError) {
      resetImageUpload();
    }
    return false;
  }

  if (!isFileSizeValid(file)) {
    showHelperMessage(MESSAGES.fileTooLarge, true);
    setFileInputValidity(true);
    if (resetOnError) {
      resetImageUpload();
      fileInput.value = '';
    }
    return false;
  }

  showHelperMessage(MESSAGES.default);
  setFileInputValidity(false);
  return true;
};

const handleImageUpload = (event) => {
  const file = event.target.files[0];

  if (!validateAvatarFile(file, { resetOnError: true })) {
    return;
  }

  const imageUrl = URL.createObjectURL(file);
  showUploadedImage(imageUrl);
};

const handleSubmit = (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);

  const avatar = fileInput.files[0];
  const fullName = formData.get('full-name');
  const emailAddress = formData.get('email-address');
  const githubUsername = formData.get('github-username');

  resetFieldStates(nameInput, emailInput, githubInput);

  const areTextFieldsValid = fieldValidations
    .map((field) =>
      validateField({ ...field, value: formData.get(field.input.name) })
    )
    .every(Boolean);

  const avatarIsValid = validateAvatarFile(avatar);

  if (avatarIsValid && areTextFieldsValid) {
    updateTicket(fullName, emailAddress, githubUsername);
    showTicket();
  } else {
    showHelperMessage(
      avatarIsValid ? MESSAGES.default : helperText.innerHTML,
      !avatarIsValid && helperText.classList.contains('error')
    );
  }
};

// Event listeners
fileInput.addEventListener('change', handleImageUpload);
removeImageButton.addEventListener('click', (event) => {
  event.preventDefault();
  event.stopPropagation();
  resetImageUpload();
});
changeImageButton.addEventListener('click', (event) => {
  event.preventDefault();
  event.stopPropagation();
  fileInput.click();
});

const attachBlurValidation = (config) => {
  const { input } = config;
  input.addEventListener('blur', () => validateField(config));
};

fieldValidations.forEach(attachBlurValidation);

form.addEventListener('submit', handleSubmit);
