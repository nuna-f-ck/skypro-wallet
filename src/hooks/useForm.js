import { useState } from "react";

const FIELDS_ERROR_MESSAGE =
  "Упс! Введенные вами данные некорректны. Введите данные корректно и повторите попытку.";

export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasFieldErrors = Object.values(errors).some(Boolean);
  const hasError = hasFieldErrors || Boolean(serverError);

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  };

  const handleChange = (e) => setValue(e.target.name, e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit(values);
      setValues(initialValues);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    serverError,
    isSubmitting,
    hasError,
    message: hasFieldErrors ? FIELDS_ERROR_MESSAGE : serverError,
    setValue,
    handleChange,
    handleSubmit,
  };
}
