import React from "react";

const HistoryPanel = ({
  history,
  clearHistory,
  reuseResult,
  deleteRecord,
}) => {
  return (
    <div className="panel history-panel">

      <div className="history-head">
        <h2>Calculation History</h2>

        {history.length > 0 && (
          <button
            className="clear-btn"
            onClick={clearHistory}
          >
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-history">
          No calculations available.
        </div>
      ) : (
        <ul className="history-list">
          {history.map((item) => (
            <li
              key={item.id}
              className="history-item"
            >
              <button
                className="history-expr"
                onClick={() => reuseResult(item.result)}
              >
                <div className="h-expr">
                  {item.expression}
                </div>

                <div className="h-eq">
                  = {item.result}
                </div>
              </button>

              <button
                className="del-btn"
                onClick={() => deleteRecord(item.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HistoryPanel;