import React, { useEffect, useState } from "react";

import Header from "../components/Header";
import Display from "../components/Display";
import ButtonGrid from "../components/ButtonGrid";
import HistoryPanel from "../components/HistoryPanel";
import InterestModal from "../components/InterestModal";

const Calculator = () => {


    const [expression, setExpression] = useState("");
    const [display, setDisplay] = useState("0");
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);

    const [showInterestModal, setShowInterestModal] = useState(false);
const [interestType, setInterestType] = useState("SI");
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
  setInterestType("SI");
  setShowInterestModal(true);
  return;
}


     
if (value === "ci") {
  setInterestType("CI");
  setShowInterestModal(true);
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

    const calculateInterest = ({ expression, result }) => {

  setExpression(expression);
  setDisplay(result);

  const historyItem = {
    id: Date.now(),
    expression,
    result,
  };

  saveHistory([historyItem, ...history]);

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

                <InterestModal
  open={showInterestModal}
  type={interestType}
  onClose={() => setShowInterestModal(false)}
  onCalculate={calculateInterest}
/>



            </main>

        </div>
    );
};

export default Calculator;