import { request } from "./http";

async function authenticate(path, payload) {
  const data = await request(path, { method: "POST", body: payload });

  if (!data?.user) {
    throw new Error("Сервер вернул неожиданный ответ");
  }

  return data.user;
}

export function registerUser({ name, login, password }) {
  return authenticate("/user", { name, login, password });
}

export function loginUser({ login, password }) {
  return authenticate("/user/login", { login, password });
}
