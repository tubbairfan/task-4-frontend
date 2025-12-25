import api from "./axios";

export const getPosts = async (page = 1) => {
  const res = await api.get(`/posts/getpost?page=${page}`);
  return res.data;
};

export const getPostById = async (id) => {
  const res = await api.get(`/posts/${id}`);
  return res.data;
};

export const createPost = async (postData, token) => {
  const res = await api.post("/posts/createpost", postData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
export const deletePost = async (id, token) => {
  const res = await api.delete(`/posts/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
export const getMyPosts = async (token) => {
  const res = await api.get("/posts/getpost", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.posts;
};
export const updatePost = async (id, postData, token) => {
  const res = await api.put(`/posts/${id}`, postData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};