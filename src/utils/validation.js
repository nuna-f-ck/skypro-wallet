import { parseDate, parseSum } from "./parseInput";

const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_NAME_LENGTH = 2;
const MIN_PASSWORD_LENGTH = 6;
const MIN_DESCRIPTION_LENGTH = 4;

export function validateLoginForm({ login, password }) {
  const errors = {};

  if (!login.trim()) errors.login = "Введите логин";
  if (!password) errors.password = "Введите пароль";

  return errors;
}

export function validateRegisterForm({ name, login, password }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Введите имя";
  } else if (name.trim().length < MIN_NAME_LENGTH) {
    errors.name = `Имя должно содержать минимум ${MIN_NAME_LENGTH} символа`;
  }

  if (!login.trim()) {
    errors.login = "Введите эл. почту";
  } else if (!EMAIL_REGEXP.test(login.trim())) {
    errors.login = "Введите корректный адрес эл. почты";
  }

  if (!password) {
    errors.password = "Введите пароль";
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Пароль должен содержать минимум ${MIN_PASSWORD_LENGTH} символов`;
  }

  return errors;
}

export function validateExpenseForm({ description, category, date, sum }) {
  const errors = {};

  if (description.trim().length < MIN_DESCRIPTION_LENGTH) {
    errors.description = `Описание должно содержать минимум ${MIN_DESCRIPTION_LENGTH} символа`;
  }
  if (!category) errors.category = "Выберите категорию";
  if (!parseDate(date)) errors.date = "Введите дату в формате дд.мм.гггг";
  if (!(parseSum(sum) > 0)) errors.sum = "Введите сумму больше нуля";

  return errors;
}
