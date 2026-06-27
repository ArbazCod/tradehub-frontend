import api from "./api";

const buyStock = async (stockId, quantity) => {
  const response = await api.post("/orders/buy", {
    stockId,
    quantity,
  });

  return response.data;
};

const sellStock = async (stockId, quantity) => {
  const response = await api.post("/orders/sell", {
    stockId,
    quantity,
  });

  return response.data;
};

const getOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

const getOrderById = async (id) => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
};

export default {
  buyStock,
  sellStock,
  getOrders,
  getOrderById,
};