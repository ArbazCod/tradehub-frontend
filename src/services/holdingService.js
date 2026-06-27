import api from "./api";

export const getHoldings = async () => {
  const { data } = await api.get("/holdings");
  return data;
};