import api from "./api";

// Get Profile
export const getProfile = async () => {
  const response = await api.get(
    "/users/profile"
  );

  return response.data;
};

// Update Profile
export const updateProfile = async (
  profileData
) => {
  const response = await api.put(
    "/users/profile",
    profileData
  );

  return response.data;
};

// Change Password
export const changePassword = async (
  passwordData
) => {
  const response = await api.put(
    "/users/change-password",
    passwordData
  );

  return response.data;
};

// Upload Avatar
export const uploadAvatar = async (
  file
) => {
  const formData = new FormData();

  formData.append(
    "avatar",
    file
  );

  const response = await api.post(
    "/users/avatar",
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Delete Avatar
export const deleteAvatar =
  async () => {
    const response =
      await api.delete(
        "/users/avatar"
      );

    return response.data;
  };

// Delete Account
export const deleteAccount =
  async () => {
    const response =
      await api.delete(
        "/users/account"
      );

    return response.data;
  };