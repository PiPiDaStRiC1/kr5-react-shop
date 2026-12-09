import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { useShop } from '../context/useShop.js';
import { getProductCountLabel } from '../utils/productUtils.js';
import { validateOrderForm } from '../utils/formValidation.js';

const DRAFT_STORAGE_KEY = 'shop-project-order-draft-v1';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  comment: '',
  consent: false,
};

function readDraft() {
  try {
    const storedValue = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!storedValue) return emptyForm;

    const parsedValue = JSON.parse(storedValue);
    if (
      typeof parsedValue.name !== 'string' ||
      typeof parsedValue.email !== 'string' ||
      typeof parsedValue.phone !== 'string' ||
      typeof parsedValue.comment !== 'string' ||
      typeof parsedValue.consent !== 'boolean'
    ) {
      throw new Error('В сохранённом черновике неверный формат.');
    }

    return parsedValue;
  } catch (error) {
    console.error('Не удалось восстановить черновик заявки.', error);
    return emptyForm;
  }
}

function OrderPage() {
  const { itemCount, clearCart } = useShop();
  const [formData, setFormData] = useState(readDraft);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isSubmitted) return;

    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch (error) {
      console.error('Не удалось сохранить черновик заявки.', error);
    }
  }, [formData, isSubmitted]);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
    setMessage('');
    setIsSubmitted(false);
  }

  function handleConsentChange(event) {
    setFormData((currentData) => ({ ...currentData, consent: event.target.checked }));
    setErrors((currentErrors) => ({ ...currentErrors, consent: '' }));
    setMessage('');
    setIsSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateOrderForm(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage('Проверьте поля, отмеченные сообщениями об ошибках.');
      setIsSubmitted(false);
      return;
    }

    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      setMessage('Заявка подготовлена. Это учебная версия: данные не отправляются на сервер.');
      setIsSubmitted(true);
      clearCart();
    } catch (error) {
      console.error('Не удалось очистить черновик заявки.', error);
      setMessage('Не удалось очистить сохранённый черновик. Попробуйте отправить заявку ещё раз.');
    }
  }

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Заявка</span>
      </nav>
      <section className="section">
        <p className="section__eyebrow">Мы на связи</p>
        <h1>Оформление заявки</h1>
        <p>
          Заполните форму — незавершённый черновик сохранится в этом браузере.
          {itemCount > 0 && (
            <> В корзине сейчас {itemCount} {getProductCountLabel(itemCount)}.</>
          )}
        </p>
      </section>
      <form className="order-form" noValidate onSubmit={handleSubmit}>
        <FormField
          label="Ваше имя"
          name="name"
          value={formData.name}
          error={errors.name}
          onChange={handleFieldChange}
          placeholder="Имя и фамилия"
          autoComplete="name"
        />
        <FormField
          label="E-mail"
          name="email"
          type="email"
          value={formData.email}
          error={errors.email}
          onChange={handleFieldChange}
          placeholder="name@example.com"
          autoComplete="email"
        />
        <FormField
          label="Телефон"
          name="phone"
          type="tel"
          value={formData.phone}
          error={errors.phone}
          onChange={handleFieldChange}
          placeholder="+7 (999) 123-45-67"
          autoComplete="tel"
        />
        <FormField
          label="Комментарий"
          name="comment"
          as="textarea"
          value={formData.comment}
          error={errors.comment}
          onChange={handleFieldChange}
          placeholder="Что важно учесть?"
        />
        <div className="order-form__field order-form__field--wide">
          <label className="consent-field" htmlFor="order-consent">
            <input
              id="order-consent"
              name="consent"
              type="checkbox"
              checked={formData.consent}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'order-consent-error' : undefined}
              onChange={handleConsentChange}
            />
            <span>Согласен(на) на обработку данных для подготовки заявки.</span>
          </label>
          {errors.consent && (
            <p className="field-error" id="order-consent-error">{errors.consent}</p>
          )}
        </div>
        <div className="order-form__actions order-form__field--wide">
          <button className="button button--primary" type="submit">
            Подготовить заявку
          </button>
          <Link className="button button--secondary" to="/cart">
            Вернуться в корзину
          </Link>
        </div>
        {message && (
          <p
            className={`form-message${isSubmitted ? ' form-message--success' : ''}`}
            role={isSubmitted ? 'status' : 'alert'}
            aria-live="polite"
          >
            {message}
          </p>
        )}
      </form>
    </>
  );
}

export default OrderPage;
