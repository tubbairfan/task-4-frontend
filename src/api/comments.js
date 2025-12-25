import api from "./axios";

export const getCommentsByPost = async (postId) => {
  const res = await api.get(`/comments/${postId}`);
  return res.data;
};

export const addComment = async (data, token) => {
  const res = await api.post("/comments/addcomment", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteComment = async (id, token) => {
  const res = await api.delete(`/comments/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
