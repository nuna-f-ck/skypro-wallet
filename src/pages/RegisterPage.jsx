import { Link } from "react-router-dom";
import { registerUser } from "../api/auth";
import AuthInput from "../components/AuthInput/AuthInput";
import { useAuth } from "../hooks/useAuth";
import { useForm } from "../hooks/useForm";
import { validateRegisterForm } from "../utils/validation";

const INITIAL_VALUES = { name: "", login: "", password: "" };

function RegisterPage() {
  const { signIn } = useAuth();

  const {
    values,
    errors,
    serverError,
    isSubmitting,
    hasError,
    message,
    handleChange,
    handleSubmit,
  } = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateRegisterForm,
    onSubmit: async ({ name, login, password }) => {
      signIn(
        await registerUser({
          name: name.trim(),
          login: login.trim(),
          password,
        }),
      );
    },
  });

  return (
    <div className="auth-card">
      <h1 className="auth-card__title">Регистрация</h1>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <AuthInput
          name="name"
          type="text"
          placeholder="Имя"
          value={values.name}
          onChange={handleChange}
          error={errors.name || serverError}
        />
        <AuthInput
          name="login"
          type="email"
          placeholder="Эл. почта"
          value={values.login}
          onChange={handleChange}
          error={errors.login || serverError}
        />
        <AuthInput
          name="password"
          type="password"
          placeholder="Пароль"
          value={values.password}
          onChange={handleChange}
          error={errors.password || serverError}
        />
        {message && <p className="auth-form__error">{message}</p>}
        <button
          className="auth-button"
          type="submit"
          disabled={isSubmitting || hasError}
        >
          {isSubmitting ? "Регистрируем..." : "Зарегистрироваться"}
        </button>
      </form>
      <div className="auth-card__footer">
        <span>Уже есть аккаунт?</span>
        <Link className="auth-card__link" to="/login">
          Войдите здесь
        </Link>
      </div>
    </div>
  );
}

export default RegisterPage;
