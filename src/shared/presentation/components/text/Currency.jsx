// src/components/Currency.jsx
import React from "react";
import { formatCurrency } from "../../../../core/utilities/formatCurrency";

const Currency = ({ value, locale = "id-ID", currency = "IDR", className = "" }) => {
  const formattedValue = formatCurrency(value, locale, currency);

  return <span className={className}>{formattedValue}</span>;
};

export default Currency;