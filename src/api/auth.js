import api from "./axios";

export const registerUser = async (formData) => {
  const res = await api.post("/auth/register", formData);
  return res.data;
};

export const loginUser = async (formData) => {
  const res = await api.post("/auth/login", formData);
  return res.data;
};

export const verifyOtp = async (formData) => {
  const res = await api.post("/auth/verify-otp", formData);
  return res.data;
};

export const resendOtp = async (formData) => {
  const res = await api.post("/auth/resend-otp", formData);
  return res.data;
};
