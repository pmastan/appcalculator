import React, { useState, useEffect, useCallback } from "react";
import "./App.css";

import API from "./services/api";

import Header from "./components/Header";
import Display from "./components/Display";
import ButtonGrid from "./components/ButtonGrid";
import HistoryPanel from "./components/HistoryPanel";

export default function App() {
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [dbStatus, setDbStatus] = useState("checking");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch(`${API}/api/health`);

        setDbStatus(res.ok ? "ok" : "error");
      } catch (err) {
        setDbStatus("error");
      }
    };

    checkHealth();
  }, []);

  const loadHistory = useCallback(async () => {
    try {
      const res = await fetch(`${API}/api/history`);
      const data = await res.json();

      setHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleButton = async (btn) => {
    const { type, value } = btn;

    if (value === "clear") {
      setExpression("");
      setDisplay("0");
      return;
    }

    if (value === "back") {
      const next = expression.slice(0, -1);

      setExpression(next);
      setDisplay(next || "0");
      return;
    }

    if (value === "negate") {
      const next = expression.startsWith("-")
        ? expression.slice(1)
        : "-" + expression;

      setExpression(next);
      setDisplay(next);
      return;
    }

    if (value === "=") {
      if (!expression) return;

      setLoading(true);

      try {
        const res = await fetch(`${API}/api/calculate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ expression }),
        });

        const data = await res.json();

        if (data.error) {
          setDisplay("Error");
          return;
        }

        setDisplay(data.result);
        setExpression(data.result);

        await loadHistory();

      } catch (err) {
        setDisplay("Server Error");
      } finally {
        setLoading(false);
      }

      return;
    }

    if (value === "()") {
      const open = (expression.match(/\(/g) || []).length;
      const close = (expression.match(/\)/g) || []).length;

      const insert = open > close ? ")" : "(";

      const next = expression + insert;

      setExpression(next);
      setDisplay(next);

      return;
    }

    if (type === "operator") {
      if (expression === "" && value !== "-") {
        return;
      }

      const last = expression.slice(-1);

      if (["+", "-", "*", "/"].includes(last)) {
        const next = expression.slice(0, -1) + value;

        setExpression(next);
        setDisplay(next);

        return;
      }
    }

    const next = expression + value;

    setExpression(next);
    setDisplay(next);
  };

  const deleteRecord = async (id) => {
    try {
      await fetch(`${API}/api/history/${id}`, {
        method: "DELETE",
      });

      setHistory((prev) =>
        prev.filter((item) => item.id !== id)
      );
    } catch (err) {
      console.error(err);
    }
  };

  const clearHistory = async () => {
    try {
      await fetch(`${API}/api/history`, {
        method: "DELETE",
      });

      setHistory([]);
    } catch (err) {
      console.error(err);
    }
  };

  const reuseResult = (result) => {
    setExpression(result);
    setDisplay(result);
    setShowHistory(false);
  };

  return (
    <div className="app">
      <main className="calc-wrapper">

        <Header
          dbStatus={dbStatus}
          showHistory={showHistory}
          setShowHistory={setShowHistory}
        />

        {!showHistory ? (
          <div className="panel">

            <Display
              expression={expression}
              display={display}
              loading={loading}
            />

            <ButtonGrid handleButton={handleButton} />

          </div>
        ) : (
          <HistoryPanel
            history={history}
            clearHistory={clearHistory}
            reuseResult={reuseResult}
            deleteRecord={deleteRecord}
          />
        )}

      </main>
    </div>
  );
}