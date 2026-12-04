import { CATEGORY_LABELS } from "../../constants/categories";
import { formatMoney } from "../../utils/formatMoney";
import { formatShortDate } from "../../utils/formatShortDate";
import "./ExpensesTable.css";

function TrashIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 1h4l.5 1H11v1.2H1V2h2.5L4 1Zm-2.2 3h8.4l-.6 7H2.4l-.6-7Z" />
    </svg>
  );
}

function ExpensesTable({
  transactions,
  isLoading,
  error,
  deletingId,
  deleteError,
  onDelete,
}) {
  let content;
  if (error) {
    content = (
      <p className="expenses-table__status expenses-table__status--error">
        {error}
      </p>
    );
  } else if (isLoading) {
    content = <p className="expenses-table__status">Загрузка...</p>;
  } else if (transactions.length === 0) {
    content = <p className="expenses-table__status">Расходов пока нет</p>;
  } else {
    content = transactions.map((item) => (
      <div className="expenses-table__row" key={item._id}>
        <span>{item.description}</span>
        <span>{CATEGORY_LABELS[item.category]}</span>
        <span>{formatShortDate(item.date)}</span>
        <span>{formatMoney(item.sum)}</span>
        <button
          className="expenses-table__delete"
          type="button"
          aria-label="Удалить"
          disabled={deletingId === item._id}
          onClick={() => onDelete(item._id)}
        >
          <TrashIcon />
        </button>
      </div>
    ));
  }

  return (
    <section className="card expenses-table">
      <h2 className="card-title">Таблица расходов</h2>

      {deleteError && (
        <p className="expenses-table__status expenses-table__status--error">
          {deleteError}
        </p>
      )}

      <div className="expenses-table__row expenses-table__row--head">
        <span>Описание</span>
        <span>Категория</span>
        <span>Дата</span>
        <span>Сумма</span>
        <span />
      </div>

      <div className="expenses-table__body scroll">{content}</div>
    </section>
  );
}

export default ExpensesTable;
