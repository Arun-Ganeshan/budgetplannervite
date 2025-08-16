import { useState, useEffect, useMemo } from "react";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import './BudgetPlanner.css'; // Import your CSS

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function BudgetPlanner({ loggedInUser }) {
  const [entries, setEntries] = useState(() => {
    const allEntries = JSON.parse(localStorage.getItem("budgetEntries")) || {};
    return allEntries[loggedInUser] || [];
  });

  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [filterMonth, setFilterMonth] = useState("");

  useEffect(() => {
    const allEntries = JSON.parse(localStorage.getItem("budgetEntries")) || {};
    allEntries[loggedInUser] = entries;
    localStorage.setItem("budgetEntries", JSON.stringify(allEntries));
  }, [entries, loggedInUser]);

  const addEntry = () => {
    if (!amount || !description || !date) return;
    setEntries([
      ...entries,
      {
        id: Date.now(),
        type,
        amount: parseFloat(amount),
        description,
        date,
      },
    ]);
    setAmount("");
    setDescription("");
    setDate("");
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const filteredEntries = filterMonth
    ? entries.filter((e) => e.date.startsWith(filterMonth))
    : entries;

  const totalIncome = filteredEntries
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpense = filteredEntries
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);

  const balance = totalIncome - totalExpense;

  const lineChartData = useMemo(() => {
    const dates = filteredEntries
      .map((e) => e.date)
      .sort((a, b) => new Date(a) - new Date(b));
    const uniqueDates = [...new Set(dates)];

    const incomeData = uniqueDates.map((d) =>
      filteredEntries
        .filter((e) => e.date === d && e.type === "income")
        .reduce((sum, e) => sum + e.amount, 0)
    );

    const expenseData = uniqueDates.map((d) =>
      filteredEntries
        .filter((e) => e.date === d && e.type === "expense")
        .reduce((sum, e) => sum + e.amount, 0)
    );

    return {
      labels: uniqueDates,
      datasets: [
        {
          label: "Income",
          data: incomeData,
          borderColor: "green",
          backgroundColor: "rgba(0,128,0,0.2)",
        },
        {
          label: "Expense",
          data: expenseData,
          borderColor: "red",
          backgroundColor: "rgba(255,0,0,0.2)",
        },
      ],
    };
  }, [filteredEntries]);

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Income vs Expense Over Time" },
    },
  };

  return (
    <div className="dashboard">
      <div className="planner-box">
        <h1 className="title">💰 Budget Planner</h1>

        {/* Entry Form */}
        <div className="form-section">
          <div className="form-row">
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button className="btn-add" onClick={addEntry}>Add Entry</button>
        </div>

        {/* Transactions */}
        <div className="transactions">
          {filteredEntries
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((entry) => (
              <div
                key={entry.id}
                className={`transaction ${entry.type}`}
              >
                <div>
                  <p className="desc">{entry.description}</p>
                  <p className="date">{entry.date}</p>
                </div>
                <div>
                  <span>₹{entry.amount.toFixed(2)}</span>
                  <button onClick={() => deleteEntry(entry.id)}>❌</button>
                </div>
              </div>
            ))}
        </div>

        {/* Filter Month */}
        <div className="form-row">
          <label htmlFor="filterMonth">Filter Month:</label>
          <input
            type="month"
            id="filterMonth"
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
          />
          {filterMonth && (
            <button onClick={() => setFilterMonth("")}>Clear</button>
          )}
        </div>

        {/* Pie Chart */}
        <div className="chart-box">
          {filteredEntries.length > 0 ? (
            <Pie
              data={{
                labels: ["Income", "Expense"],
                datasets: [
                  {
                    label: "Income vs Expense",
                    data: [totalIncome, totalExpense],
                    backgroundColor: ["#34D399", "#F87171"],
                    hoverOffset: 10,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: "bottom" } },
              }}
            />
          ) : (
            <p>No data for pie chart</p>
          )}
        </div>

        {/* Line Chart */}
        <div className="chart-box">
          {filteredEntries.length > 0 ? (
            <Line data={lineChartData} options={lineChartOptions} />
          ) : (
            <p>No data for line chart</p>
          )}
        </div>

        {/* Summary */}
        <div className="summary">
          <h2>Summary</h2>
          <p>Total Income: <span className="income">₹{totalIncome.toFixed(2)}</span></p>
          <p>Total Expense: <span className="expense">₹{totalExpense.toFixed(2)}</span></p>
          <p>Balance: <span className={balance >= 0 ? "income" : "expense"}>₹{balance.toFixed(2)}</span></p>
        </div>
      </div>
    </div>
  );
}
