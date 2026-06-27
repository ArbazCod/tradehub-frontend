import api from "./api";

export const createPaymentOrder = async (
  amount
) => {
  const response = await api.post(
    "/payments/create-order",
    { amount }
  );

  return response.data;
};

export const verifyPayment = async (
  paymentData
) => {
  const response = await api.post(
    "/payments/verify",
    paymentData
  );

  return response.data;
};