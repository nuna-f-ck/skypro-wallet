import { request } from "./http";

// API принимает даты как «месяц-день-год», например 6-1-2025
function toApiDate(date) {
  return `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`;
}

// Сервер возвращает либо массив, либо объект { transactions: [...] }
async function requestTransactions(path, options) {
  const data = await request(path, options);
  return Array.isArray(data) ? data : (data?.transactions ?? []);
}

export function getTransactions(token) {
  return requestTransactions("/transactions", { token });
}

export function getTransactionsByPeriod(token, { start, end }) {
  return requestTransactions("/transactions/period", {
    method: "POST",
    token,
    body: { start: toApiDate(start), end: toApiDate(end) },
  });
}

export function addTransaction(token, { description, category, date, sum }) {
  return requestTransactions("/transactions", {
    method: "POST",
    token,
    body: { description, category, sum, date: toApiDate(date) },
  });
}

export function deleteTransaction(token, id) {
  return request(`/transactions/${id}`, { method: "DELETE", token });
}
