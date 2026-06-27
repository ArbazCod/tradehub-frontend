import api from "./api";

const getStocks = async () => {
  const response = await api.get("/stocks");
  return response.data;
};

const searchStocks = async (query) => {
  const response = await api.get(`/stocks/search?q=${query}`);
  return response.data;
};

export default {
  getStocks,
  searchStocks,
};