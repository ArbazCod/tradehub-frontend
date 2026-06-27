import api from "./api";

export const getDashboardStats = async () => {
  const { data } = await api.get("/admin/dashboard");
  return data;
};

export const getUsers = async (
  page = 1,
  search = ""
) => {
  const { data } = await api.get(
    `/admin/users?page=${page}&search=${search}`
  );

  return data;
};

export const suspendUser = async (id) => {
  const { data } = await api.patch(
    `/admin/users/${id}/suspend`
  );

  return data;
};

export const activateUser = async (id) => {
  const { data } = await api.patch(
    `/admin/users/${id}/activate`
  );

  return data;
};

export const deleteUser = async (id) => {
  const { data } = await api.delete(
    `/admin/users/${id}`
  );

  return data;
};

export const getStocks = async () => {
  const { data } = await api.get(
    "/admin/stocks"
  );

  return data;
};

export const banUser = async (id) => {
  const { data } = await api.patch(
    `/admin/users/${id}/ban`
  );
  return data;
};

export const unbanUser = async (id) => {
  const { data } = await api.patch(
    `/admin/users/${id}/unban`
  );
  return data;
};

export const promoteUser = async (id) => {
  const { data } = await api.patch(
    `/admin/users/${id}/promote`
  );
  return data;
};

export const demoteUser = async (id) => {
  const { data } = await api.patch(
    `/admin/users/${id}/demote`
  );
  return data;
};

export const getUserById = async (id) => {
  const { data } = await api.get(
    `/admin/users/${id}`
  );
  return data;
};
export const createStock = async (stockData) => {
  const { data } = await api.post(
    "/admin/stocks",
    stockData
  );

  return data;
};

export const updateStock = async (
  id,
  stockData
) => {
  const { data } = await api.put(
    `/admin/stocks/${id}`,
    stockData
  );

  return data;
};

export const toggleStockStatus = async (
  id
) => {
  const { data } = await api.patch(
    `/admin/stocks/${id}/toggle-status`
  );

  return data;
};