import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getAllUsers, deleteUser, getAllPosts, deletePost, getDashboardStats } from "../api/admin";
import Navbar from "../components/Navbar";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const { user } = useContext(AuthContext); 
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalPosts: 0, totalComments: 0 });

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers(user.token); 
      setUsers(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchPosts = async () => {
    try {
      const data = await getAllPosts(user.token); 
      setPosts(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await getDashboardStats(user.token); 
      setStats(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {  
      fetchUsers();
      fetchPosts();
      fetchStats();
    }
  }, [user]);

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure to delete this user?")) return;
    try {
      await deleteUser(id, user.token);
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm("Are you sure to delete this post?")) return;
    try {
      await deletePost(id, user.token);
      setPosts(posts.filter((p) => p._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  if (!user || user.role !== "admin") return <div>Access Denied</div>;

  return (
    <div>
      <Navbar />
      <div className="admin-dashboard container">
        <h2>Dashboard Stats</h2>
        <div className="stats">
          <div>Total Users: {stats.totalUsers}</div>
          <div>Total Posts: {stats.totalPosts}</div>
          <div>Total Comments: {stats.totalComments}</div>
        </div>

        <h2>Users</h2>
        <table>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
         <tbody>
  {users
    .filter((u) => u._id !== user._id) 
    .map((userItem) => (
      <tr key={userItem._id}>
        <td>{userItem.username}</td>
        <td>{userItem.email}</td>
        <td>{userItem.role}</td>
        <td>
          <button onClick={() => handleDeleteUser(userItem._id)}>Delete</button>
        </td>
      </tr>
    ))}
</tbody>
        </table>

        <h2>Posts</h2>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
  <tr key={post._id}>
    <td>{post.title || "Untitled"}</td>
    <td>{post.author?.username || "Unknown"}</td> {}
    <td>
      <button onClick={() => handleDeletePost(post._id)}>Delete</button>
    </td>
  </tr>
))}

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
