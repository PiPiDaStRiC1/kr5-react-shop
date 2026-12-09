const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+\-()\s]+$/;

export function validateOrderForm(formData) {
  const errors = {};
  const name = formData.name.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const phoneDigits = phone.replace(/\D/g, '');
  const comment = formData.comment.trim();

  if (name.length < 2) errors.name = 'Введите имя не короче 2 символов.';
  if (!emailPattern.test(email)) errors.email = 'Введите корректный e-mail.';
  if (
    !phonePattern.test(phone) ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15
  ) {
    errors.phone = 'Введите номер телефона длиной от 10 до 15 цифр.';
  }
  if (comment && comment.length < 10) {
    errors.comment = 'Комментарий должен содержать не менее 10 символов или быть пустым.';
  }
  if (!formData.consent) errors.consent = 'Необходимо согласиться на обработку данных.';

  return errors;
}
