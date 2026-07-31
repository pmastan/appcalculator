import React from "react";

const Header = ({ showHistory, setShowHistory }) => {
  return (
    <header className="calc-header">
      <h1 className="brand">
        Calc<span className="accent">X</span>
      </h1>

      <button
        className="history-toggle"
        onClick={() => setShowHistory(!showHistory)}
      >
        {showHistory ? "Calculator" : "History"}
      </button>
    </header>
  );
};

export default Header;