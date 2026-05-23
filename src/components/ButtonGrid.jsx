import React from "react";
import CalculatorButton from "./CalculatorButton";
import { BUTTONS } from "../data/buttons";

const ButtonGrid = ({ handleButton }) => {
  return (
    <div className="button-grid">
      {BUTTONS.map((btn) => (
        <CalculatorButton
          key={btn.label}
          btn={btn}
          handleButton={handleButton}
        />
      ))}
    </div>
  );
};

export default ButtonGrid;