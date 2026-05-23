import React from "react";

const Header = ({ dbStatus, showHistory, setShowHistory }) => {
  return (
    <header className="calc-header">
      <h1>Calculator</h1>

      <div className="status-row">
        <span>
          {dbStatus === "ok"
            ? "🟢 MySQL Connected"
            : dbStatus === "error"
            ? "🔴 Backend Offline"
            : "🟡 Checking..."}
        </span>

        <button
          className="history-toggle"
          onClick={() => setShowHistory(!showHistory)}
        >
          {showHistory ? "Calculator" : "History"}
        </button>
      </div>
    </header>
  );
};

export default Header;