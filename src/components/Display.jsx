import React from "react";

const Display = ({ expression, display, loading }) => {
  return (
    <div className="display-area">
      <div className="expr-line">
        {expression || "0"}
      </div>

      <div className="result-line">
        {loading ? "Calculating..." : display}
      </div>
    </div>
  );
};

export default Display;