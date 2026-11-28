import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { addTransaction, getTransactions } from "../api/transactions";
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

  const handleAdd = async (expense) => {
    try {
      setTransactions(await addTransaction(token, expense));
    } catch (err) {
      if (err.status === 401) signOut();
      throw err;
    }
    if (isMobile) navigate("/");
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
          />
        )}
        {!isListOnly && <ExpenseForm onAdd={handleAdd} />}
      </div>
    </div>
  );
}

export default MainPage;
