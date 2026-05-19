"use client";

import { useState } from "react";

import CalculatorResult from "./CalculatorResult";

export default function CalculatorForm() {
  const [birthDate, setBirthDate] = useState("");
  const [submittedDate, setSubmittedDate] =
    useState("");

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSubmittedDate(birthDate);
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{
          marginTop: "40px",
          marginLeft: "auto",
          marginRight: "auto",
          padding: "32px",
          border: "1px solid #e5e5e5",
          borderRadius: "16px",
          maxWidth: "520px",
        }}
      >
        <label
          htmlFor="birthDate"
          style={{
  width: "260px",
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #d4d4d4",
  marginBottom: "20px",
  fontSize: "16px",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  textAlign: "center",
          }}
        >
          Enter Your Birth Date
        </label>

        <input
  id="birthDate"
  type="date"
  placeholder="DD-MMM-YYYY"
  value={birthDate}
  onChange={(event) =>
    setBirthDate(event.target.value)
  }
  required
  style={{
    width: "260px",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #d4d4d4",
    marginBottom: "20px",
    fontSize: "16px",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
    textAlign: "center",
  }}
/>

        <button
          type="submit"
          style={{
  padding: "14px 24px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: 600,
  backgroundColor: "navy",
  color: "white",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
}}
        >
          Calculate Matrix Destiny
        </button>
      </form>

      {submittedDate && (
        <CalculatorResult
          birthDate={submittedDate}
        />
      )}
    </>
  );
}