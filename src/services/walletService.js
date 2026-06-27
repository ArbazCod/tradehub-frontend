import api from "./api";

export const getWallet = async () => {
  const response = await api.get("/wallet");
  return response.data;
};

export const getWalletHistory = async (
  page = 1,
  limit = 10
) => {
  const response = await api.get(
    `/wallet/history?page=${page}&limit=${limit}`
  );

  return response.data;
};