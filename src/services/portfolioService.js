import api from "./api";

export const getPortfolio = async () => {
  const response = await api.get("/portfolio");
  return response.data;
};

export const getHoldings = async () => {
  const response = await api.get("/holdings");
  return response.data;
};