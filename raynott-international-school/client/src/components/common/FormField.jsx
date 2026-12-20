import './FormField.css';

export const FormField = ({
  id,
  name,
  label,
  type = 'text',
  value = '',
  onChange,
  error = '',
  required = false,
  options = [],
  placeholder = '',
  helperText = '',
  autoComplete = 'off',
  inputMode,
  maxLength,
  pattern,
  accept,
  min,
  max,
  rows = 4,
}) => {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;
  const describedBy =
    [error ? errorId : '', helperText ? helperId : ''].filter(Boolean).join(' ') || undefined;

  const controlProps = {
    id,
    name,
    required,
    onChange,
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy,
    className: `form-field__control ${error ? 'form-field__control--error' : ''}`,
  };

  return (
    <div className="form-field">
      <label htmlFor={id} className="form-field__label">
        <span>{label}</span>
        {required && (
          <span className="form-field__required" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {type === 'select' ? (
        <select {...controlProps} value={value} autoComplete={autoComplete}>
          <option value="">{placeholder || `Select ${label}`}</option>
          {options.map((opt) => {
            const optionValue = typeof opt === 'string' ? opt : opt.value;
            const optionLabel = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={optionValue} value={optionValue}>
                {optionLabel}
              </option>
            );
          })}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          {...controlProps}
          value={value}
          rows={rows}
          placeholder={placeholder}
          maxLength={maxLength}
        />
      ) : type === 'file' ? (
        <input {...controlProps} type="file" accept={accept} />
      ) : (
        <input
          {...controlProps}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          pattern={pattern}
          min={min}
          max={max}
        />
      )}

      {helperText && (
        <p id={helperId} className="form-field__helper">
          {helperText}
        </p>
      )}

      {error && (
        <p id={errorId} className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
