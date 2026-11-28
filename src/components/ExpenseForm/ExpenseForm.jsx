import { CATEGORIES } from "../../constants/categories";
import { useForm } from "../../hooks/useForm";
import { parseDate, parseSum } from "../../utils/parseInput";
import { validateExpenseForm } from "../../utils/validation";
import CategoryIcon from "../CategoryIcon/CategoryIcon";
import "./ExpenseForm.css";

const INITIAL_VALUES = { description: "", category: "", date: "", sum: "" };

function ErrorMark({ isVisible }) {
  return isVisible ? <span className="expense-form__mark"> *</span> : null;
}

function TextField({ name, label, placeholder, value, error, onChange }) {
  return (
    <>
      <label className="expense-form__label" htmlFor={name}>
        {label}
        <ErrorMark isVisible={Boolean(error)} />
      </label>
      <input
        id={name}
        name={name}
        className={`expense-form__input${
          error ? " expense-form__input--error" : ""
        }`}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        autoComplete="off"
      />
    </>
  );
}

function ExpenseForm({ onAdd }) {
  const {
    values,
    errors,
    isSubmitting,
    hasError,
    message,
    setValue,
    handleChange,
    handleSubmit,
  } = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateExpenseForm,
    onSubmit: ({ description, category, date, sum }) =>
      onAdd({
        description: description.trim(),
        category,
        date: parseDate(date),
        sum: parseSum(sum),
      }),
  });

  return (
    <form className="card expense-form" onSubmit={handleSubmit} noValidate>
      <h2 className="card-title">Новый расход</h2>

      <TextField
        name="description"
        label="Описание"
        placeholder="Введите описание"
        value={values.description}
        error={errors.description}
        onChange={handleChange}
      />

      <span className="expense-form__label">
        Категория
        <ErrorMark isVisible={Boolean(errors.category)} />
      </span>
      <div className="expense-form__categories">
        {CATEGORIES.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`expense-form__chip${
              values.category === item.key ? " expense-form__chip--active" : ""
            }`}
            onClick={() => setValue("category", item.key)}
          >
            <CategoryIcon name={item.key} />
            {item.label}
          </button>
        ))}
      </div>

      <TextField
        name="date"
        label="Дата"
        placeholder="Введите дату (дд.мм.гггг)"
        value={values.date}
        error={errors.date}
        onChange={handleChange}
      />

      <TextField
        name="sum"
        label="Сумма"
        placeholder="Введите сумму"
        value={values.sum}
        error={errors.sum}
        onChange={handleChange}
      />

      {message && <p className="expense-form__message">{message}</p>}

      <button
        className="expense-form__submit"
        type="submit"
        disabled={isSubmitting || hasError}
      >
        {isSubmitting ? "Добавляем..." : "Добавить новый расход"}
      </button>
    </form>
  );
}

export default ExpenseForm;
