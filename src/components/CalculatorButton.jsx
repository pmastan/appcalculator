import React from "react";

const CalculatorButton = ({ btn, handleButton }) => {
  return (
    <button
      className={`calc-btn btn-${btn.type}`}
      onClick={() => handleButton(btn)}
    >
      {btn.label}
    </button>
  );
};

export default CalculatorButton;