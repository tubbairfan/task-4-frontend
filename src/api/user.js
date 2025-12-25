import api from "./axios";

// Get user profile
export const getProfile = async (token) => {
  const res = await api.get("/users/getprofile", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Update user profile with image
export const updateProfile = async (formData, token) => {
  const res = await api.put("/users/updateprofile", formData, {
    headers: { Authorization: `Bearer ${token}` }, 
  });
  return res.data;
};
