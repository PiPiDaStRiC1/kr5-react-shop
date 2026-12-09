function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  placeholder = '',
  as = 'input',
  rows = 4,
  autoComplete,
}) {
  const fieldId = `order-${name}`;
  const errorId = `${fieldId}-error`;
  const sharedProps = {
    id: fieldId,
    name,
    value,
    onChange,
    placeholder,
    autoComplete,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: 'form-field__control',
  };

  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={fieldId}>
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea {...sharedProps} rows={rows} />
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {error && (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
