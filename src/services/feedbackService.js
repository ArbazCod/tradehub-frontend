import api from "./api";

// Submit Feedback
export const submitFeedback = async (data) => {
  const response = await api.post(
    "/feedback",
    data
  );

  return response.data;
};

// Get My Feedback
export const getMyFeedback = async () => {
  const response = await api.get(
    "/feedback/my"
  );

  return response.data;
};

// Get Reviews For Landing Page
export const getReviews = async () => {
  const response = await api.get(
    "/feedback/reviews"
  );

  return response.data;
};

// Delete My Feedback
export const deleteFeedback = async (id) => {
  const response = await api.delete(
    `/feedback/${id}`
  );

  return response.data;
};

/* =========================
   ADMIN
========================= */

// Get All Feedbacks
export const getAllFeedbacks = async () => {
  const response = await api.get(
    "/feedback/admin/all-feedbacks"
  );

  return response.data;
};

// Delete Any Feedback
export const adminDeleteFeedback = async (id) => {
  const response = await api.delete(
    `/feedback/admin/${id}`
  );

  return response.data;
};