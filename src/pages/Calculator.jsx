import React, { useEffect, useState } from "react";

import Header from "../components/Header";
import Display from "../components/Display";
import ButtonGrid from "../components/ButtonGrid";
import HistoryPanel from "../components/HistoryPanel";

const Calculator = () => {


    const [expression, setExpression] = useState("");
const [display, setDisplay] = useState("0");
const [history, setHistory] = useState([]);
const [showHistory, setShowHistory] = useState(false);
  // Load history from localStorage
  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    setHistory(savedHistory);
  }, []);

  // Save history
  const saveHistory = (newHistory) => {
    setHistory(newHistory);
    localStorage.setItem(
      "calculatorHistory",
      JSON.stringify(newHistory)
    );
  };

  const handleButton = (btn) => {
    const { type, value } = btn;

    // Clear
    if (value === "clear") {
      setExpression("");
      setDisplay("0");
      return;
    }

    // Backspace
    if (value === "back") {
      const next = expression.slice(0, -1);
      setExpression(next);
      setDisplay(next || "0");
      return;
    }

    // +/- Button
    if (value === "negate") {
      const next = expression.startsWith("-")
        ? expression.slice(1)
        : "-" + expression;

      setExpression(next);
      setDisplay(next);
      return;
    }

    // Brackets
    if (value === "()") {
      const open = (expression.match(/\(/g) || []).length;
      const close = (expression.match(/\)/g) || []).length;

      const next =
        expression + (open > close ? ")" : "(");

      setExpression(next);
      setDisplay(next);

      return;
    }

    // Equals
    if (value === "=") {
      if (!expression) return;

      try {
        const result = eval(expression);

        const historyItem = {
          id: Date.now(),
          expression,
          result: result.toString(),
        };

        const updatedHistory = [
          historyItem,
          ...history,
        ];

        saveHistory(updatedHistory);

        setExpression(result.toString());
        setDisplay(result.toString());

      } catch {
        setDisplay("Error");
      }

      return;
    }

    // Replace operator
    if (type === "operator") {
      if (expression === "" && value !== "-") return;

      const last = expression.slice(-1);

      if (["+", "-", "*", "/"].includes(last)) {
        const next =
          expression.slice(0, -1) + value;

        setExpression(next);
        setDisplay(next);

        return;
      }
    }

    if (value === "si") {
  const principal = Number(prompt("Enter Principal Amount"));
  const rate = Number(prompt("Enter Rate (%)"));
  const time = Number(prompt("Enter Time (Years)"));

  if (
    isNaN(principal) ||
    isNaN(rate) ||
    isNaN(time)
  ) {
    setDisplay("Invalid Input");
    return;
  }

  const interest = (principal * rate * time) / 100;

  setDisplay(interest.toFixed(2));
  setExpression(`SI = ${interest.toFixed(2)}`);

  const historyItem = {
    id: Date.now(),
    expression: `SI(${principal},${rate},${time})`,
    result: interest.toFixed(2),
  };

  saveHistory([historyItem, ...history]);

  return;
}

if (value === "ci") {
  const principal = Number(prompt("Enter Principal Amount"));
  const rate = Number(prompt("Enter Rate (%)"));
  const time = Number(prompt("Enter Time (Years)"));

  if (
    isNaN(principal) ||
    isNaN(rate) ||
    isNaN(time)
  ) {
    setDisplay("Invalid Input");
    return;
  }

  const amount =
    principal *
    Math.pow(1 + rate / 100, time);

  const interest = amount - principal;

  setDisplay(interest.toFixed(2));
  setExpression(`CI = ${interest.toFixed(2)}`);

  const historyItem = {
    id: Date.now(),
    expression: `CI(${principal},${rate},${time})`,
    result: interest.toFixed(2),
  };

  saveHistory([historyItem, ...history]);

  return;
}

    const next = expression + value;

    setExpression(next);
    setDisplay(next);
  };

  // Delete one history item
  const deleteRecord = (id) => {
    const updated = history.filter(
      (item) => item.id !== id
    );

    saveHistory(updated);
  };

  // Clear history
  const clearHistory = () => {
    saveHistory([]);
  };

  // Reuse result
  const reuseResult = (result) => {
    setExpression(result);
    setDisplay(result);
    setShowHistory(false);
  };

    return (
        <div className="app">

            <main className="calc-wrapper">

                <Header
                    showHistory={showHistory}
                    setShowHistory={setShowHistory}
                />

                {!showHistory ? (
                    <div className="panel">

                        <Display
                            expression={expression}
                            display={display}
                        />

                        <ButtonGrid
                            handleButton={handleButton}
                        />

                    </div>
                ) : (

                    <HistoryPanel
                        history={history}
                        clearHistory={clearHistory}
                        deleteRecord={deleteRecord}
                        reuseResult={reuseResult}
                    />

                )}

            </main>

        </div>
    );
};

export default Calculator;