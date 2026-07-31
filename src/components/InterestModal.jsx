import React, { useState, useEffect } from "react";

const InterestModal = ({
  open,
  type,
  onClose,
  onCalculate,
}) => {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    if (open) {
      setPrincipal("");
      setRate("");
      setTime("");
    }
  }, [open]);

  if (!open) return null;

  const handleCalculate = () => {
    const p = Number(principal);
    const r = Number(rate);
    const t = Number(time);

    if (!p || !r || !t) {
      alert("Please enter valid values.");
      return;
    }

    let interest = 0;

    if (type === "SI") {
      interest = (p * r * t) / 100;
    } else {
      const amount = p * Math.pow(1 + r / 100, t);
      interest = amount - p;
    }

    onCalculate({
      expression: `${type} (${p}, ${r}%, ${t}Y)`,
      result: interest.toFixed(2),
    });

    onClose();
  };

  return (
    <div className="interest-overlay">
      <div className="interest-modal">

        <h2>
          {type === "SI"
            ? "Simple Interest"
            : "Compound Interest"}
        </h2>

        <div className="input-group">
          <label>Principal Amount</label>

          <input
            type="number"
            placeholder="Enter Principal"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Rate (%)</label>

          <input
            type="number"
            placeholder="Enter Rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Time (Years)</label>

          <input
            type="number"
            placeholder="Enter Time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        <div className="modal-buttons">
          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="calculate-btn"
            onClick={handleCalculate}
          >
            Calculate
          </button>
        </div>

      </div>
    </div>
  );
};

export default InterestModal;