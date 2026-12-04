import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  addTransaction,
  deleteTransaction,
  getTransactions,
} from "../api/transactions";
import ExpenseForm from "../components/ExpenseForm/ExpenseForm";
import ExpensesTable from "../components/ExpensesTable/ExpensesTable";
import { useAuth } from "../hooks/useAuth";
import { useIsMobile } from "../hooks/useIsMobile";
import "./MainPage.css";

const byDateDesc = (a, b) => new Date(b.date) - new Date(a.date);

function MainPage({ isFormScreen = false }) {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { token, signOut } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    let isIgnored = false;

    getTransactions(token)
      .then((data) => {
        if (!isIgnored) setTransactions(data);
      })
      .catch((err) => {
        if (isIgnored) return;
        if (err.status === 401) {
          signOut();
          return;
        }
        setError(err.message);
      })
      .finally(() => {
        if (!isIgnored) setIsLoading(false);
      });

    return () => {
      isIgnored = true;
    };
  }, [token, signOut]);

  const sortedTransactions = useMemo(
    () => [...transactions].sort(byDateDesc),
    [transactions],
  );

  // Выполняет запрос и выходит из аккаунта, если токен устарел
  const requestWithAuthCheck = async (makeRequest) => {
    try {
      return await makeRequest();
    } catch (err) {
      if (err.status === 401) signOut();
      throw err;
    }
  };

  const handleAdd = async (expense) => {
    const updatedList = await requestWithAuthCheck(() =>
      addTransaction(token, expense),
    );
    setTransactions(updatedList);
    if (isMobile) navigate("/");
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setDeleteError("");
    try {
      await requestWithAuthCheck(() => deleteTransaction(token, id));
      setTransactions((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (isFormScreen && !isMobile) return <Navigate to="/" replace />;

  const isFormOnly = isMobile && isFormScreen;
  const isListOnly = isMobile && !isFormScreen;

  return (
    <div>
      {isFormOnly && (
        <Link className="main-page__back" to="/">
          Мои расходы
        </Link>
      )}
      <div className="main-page__head">
        <h1 className="page-title">
          {isFormOnly ? "Новый расход" : "Мои расходы"}
        </h1>
        {isListOnly && (
          <Link className="main-page__add" to="/new-expense">
            Новый расход
          </Link>
        )}
      </div>
      <div className="main-grid">
        {!isFormOnly && (
          <ExpensesTable
            transactions={sortedTransactions}
            isLoading={isLoading}
            error={error}
            deletingId={deletingId}
            deleteError={deleteError}
            onDelete={handleDelete}
          />
        )}
        {!isListOnly && <ExpenseForm onAdd={handleAdd} />}
      </div>
    </div>
  );
}

export default MainPage;
