import { useState } from "react";
import BudgetPlanner from "./BudgetPlanner"; 
import Login from "./Login";
import "./App.css"; // Import normal CSS

export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => {
    return localStorage.getItem("loggedIn") === "true";
  });

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  };

  return loggedIn ? (
    <div className="app-container">
      <header className="app-header">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>
      <main>
        <BudgetPlanner />
      </main>
    </div>
  ) : (
    <Login onLogin={() => setLoggedIn(true)} />
  );
}
