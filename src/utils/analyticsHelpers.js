export const formatCurrency = (value) => {
  if (value === undefined || value === null) return "$0";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatPercentage = (value) => {
  return `${Number(value).toFixed(2)}%`;
};