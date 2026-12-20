import { useCallback, useRef, useState } from 'react';

const DEFAULT_COOLDOWN_MS = 4000;

export const useForm = ({
  initialValues,
  validate,
  onSubmit,
  cooldownMs = DEFAULT_COOLDOWN_MS,
}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '', data: null });
  const lastSubmittedAtRef = useRef(0);

  const handleChange = useCallback((event) => {
    const { name, type, value, files } = event.target;
    const nextValue = type === 'file' ? files?.[0] || null : value;

    setValues((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }, []);

  const setFieldValue = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }, []);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  const validateFields = useCallback(
    (fieldsSubset = null) => {
      const validationErrors = validate ? validate(values) : {};
      if (!fieldsSubset) {
        setErrors(validationErrors);
        return Object.keys(validationErrors).length === 0;
      }

      const subsetErrors = {};
      fieldsSubset.forEach((field) => {
        if (validationErrors[field]) {
          subsetErrors[field] = validationErrors[field];
        }
      });
      setErrors((prev) => ({ ...prev, ...subsetErrors }));
      return Object.keys(subsetErrors).length === 0;
    },
    [validate, values]
  );

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      // Enforce a brief cooldown between submits to reduce accidental double-clicks or spam.
      const now = Date.now();
      if (now - lastSubmittedAtRef.current < cooldownMs) {
        setSubmitStatus({
          type: 'error',
          message: 'Please wait a few seconds before submitting again.',
          data: null,
        });
        return;
      }

      const validationErrors = validate ? validate(values) : {};
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        setSubmitStatus({
          type: 'error',
          message: 'Please review the highlighted fields before submitting.',
          data: null,
        });
        return;
      }

      setIsSubmitting(true);
      setSubmitStatus({ type: '', message: '', data: null });

      try {
        const result = await onSubmit(values);
        lastSubmittedAtRef.current = Date.now();
        setSubmitStatus({
          type: 'success',
          message: result?.message || 'Submitted successfully.',
          data: result?.data ?? null,
        });
      } catch (err) {
        if (err?.fieldErrors) {
          setErrors(err.fieldErrors);
        }
        setSubmitStatus({
          type: 'error',
          message: err?.message || 'Submission failed. Please try again.',
          data: null,
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [cooldownMs, isSubmitting, onSubmit, validate, values]
  );

  return {
    values,
    errors,
    isSubmitting,
    submitStatus,
    setSubmitStatus,
    handleChange,
    setFieldValue,
    validateFields,
    handleSubmit,
    resetForm,
  };
};
