import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { createPost, updatePost, deletePost, getMyPosts } from "../api/posts";
import Navbar from "../components/Navbar";
import "./ManagePosts.css"
const ManagePosts = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingPostId, setEditingPostId] = useState(null);

  const fetchPosts = async () => {
    try {
      const data = await getMyPosts(user.token);
      setPosts(data.filter((p) => p.author && p.author._id === user._id));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user) fetchPosts();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPostId) {
        await updatePost(editingPostId, { title, content }, user.token);
        setEditingPostId(null);
      } else {
        await createPost({ title, content, categories: [], tags: [] }, user.token);
      }
      setTitle("");
      setContent("");
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingPostId(post._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this post?")) return;
    try {
      await deletePost(id, user.token);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
   <div className="manage-posts-container">
  <Navbar />
  <h2>{editingPostId ? "Edit Post" : "Create Post"}</h2>
  <form onSubmit={handleSubmit}>
    <input
      type="text"
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />
    <textarea
      placeholder="Content"
      value={content}
      onChange={(e) => setContent(e.target.value)}
      required
    ></textarea>
    <button type="submit">{editingPostId ? "Update" : "Create"}</button>
  </form>

  <h2>My Posts</h2>
  <ul>
    {posts.map((post) => (
      <li key={post._id}>
        <strong>{post.title}</strong>
        <div>
          <button className="edit-btn" onClick={() => handleEdit(post)}>Edit</button>
          <button className="delete-btn" onClick={() => handleDelete(post._id)}>Delete</button>
        </div>
      </li>
    ))}
  </ul>
</div>

  );
};



export default ManagePosts;
