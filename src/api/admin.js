import api from "./axios";
const config = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getAllUsers = async (token) => {
  const res = await api.get("/admin/users", config(token));
  return res.data;
};

export const deleteUser = async (id, token) => {
  const res = await api.delete(`/admin/users/${id}`, config(token));
  return res.data;
};

export const getAllPosts = async (token) => {
  const res = await api.get("/admin/posts", config(token));
  return res.data;
};

export const deletePost = async (id, token) => {
  const res = await api.delete(`/admin/posts/${id}`, config(token));
  return res.data;
};

export const getDashboardStats = async (token) => {
  const res = await api.get("/admin/stats", config(token));
  return res.data;
};
