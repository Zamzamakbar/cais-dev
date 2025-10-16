import { formatCurrency } from "@/core/utilities/format";
import React from "react";


const Currency = ({ value, locale = "id-ID", currency = "IDR", className = "" }) => {
  const formattedValue = formatCurrency(value, locale, currency);

  return <span className={className}>{formattedValue}</span>;
};

export default Currency;