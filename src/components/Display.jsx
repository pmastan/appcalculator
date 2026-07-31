import React from "react";

const Display = ({ expression, display }) => {
  return (
    <div className="display-area">

      <div className="expr-line">
        {expression || "0"}
      </div>

      <div className="result-line">
        {display || "0"}
      </div>

    </div>
  );
};

export default Display;