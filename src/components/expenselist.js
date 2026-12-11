import React from 'react';

function ExpenseList({ transactions, setTransactions }) {
  const deleteTransaction = (id) => {
    const updatedTransactions = transactions.filter(
      (transaction) => transaction.id !== id
    );

    setTransactions(updatedTransactions);
  };

  return (
    <section className="expense-list">
      <h2>History</h2>

      <h3>EXPENSE LIST</h3>

      {transactions.map((transaction) => (
        <div
          className={`transaction ${
            transaction.type === 'income' ? 'income-item' : 'expense-item'
          }`}
          key={transaction.id}
        >
          <span>{transaction.title}</span>                                                                                                                                                                                                                                                                                                                              
            <td>
                {new Date(expense.date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    })}
              </td>
          <span>
            {transaction.type === 'income' ? '+' : '-'}
            ${transaction.amount.toFixed(2)}

            <button onClick={() => deleteTransaction(transaction.id)}>
              Delete
            </button>
          </span>
        </div>
      ))}
    </section>
  );
}

export default ExpenseList;