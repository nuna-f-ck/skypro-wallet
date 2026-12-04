import { Link } from "react-router-dom";
import { loginUser } from "../api/auth";
import AuthInput from "../components/AuthInput/AuthInput";
import { useAuth } from "../hooks/useAuth";
import { useForm } from "../hooks/useForm";
import { validateLoginForm } from "../utils/validation";

const INITIAL_VALUES = { login: "", password: "" };

function LoginPage() {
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
    validate: validateLoginForm,
    onSubmit: async ({ login, password }) => {
      signIn(await loginUser({ login: login.trim(), password }));
    },
  });

  return (
    <div className="auth-card">
      <h1 className="auth-card__title">Вход</h1>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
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
          {isSubmitting ? "Входим..." : "Войти"}
        </button>
      </form>
      <div className="auth-card__footer">
        <span>Нужно зарегистрироваться?</span>
        <Link className="auth-card__link" to="/register">
          Регистрируйтесь здесь
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;
