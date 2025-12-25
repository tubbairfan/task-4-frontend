import { useState, useContext, useEffect } from "react";
import { getProfile, updateProfile } from "../api/user";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import "./ProfilePage.css";

const ProfilePage = () => {
  const { user, setUser } = useContext(AuthContext);

  const [formData, setFormData] = useState({ name: "", bio: "" });
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(""); // For image preview
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch user profile on component mount
  useEffect(() => {
    if (user?.token) fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      const data = await getProfile(user.token);
      setFormData({ name: data.name || "", bio: data.bio || "" });
      setPreview(data.profileImage || "/default-avatar.png");
    } catch (error) {
      console.error("Fetch profile error:", error);
    }
  };

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);
    if (file) setPreview(URL.createObjectURL(file)); // Preview image
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("bio", formData.bio);
      if (profileImage) data.append("profileImage", profileImage);

      const updatedData = await updateProfile(data, user.token);

      // Merge updated profile with existing user object to avoid breaking other parts of the app
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setMessage("Profile updated successfully ✅");
    } catch (error) {
      console.error("Update profile error:", error.response?.data || error.message);
      setMessage("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="profile-page container">
        <h2>My Profile</h2>
        {message && <p className="success-msg">{message}</p>}

        {/* Profile Image Preview & Upload */}
        <div className="profile-image-box">
          <img src={preview} alt="Profile" className="profile-image" />
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        {/* Name & Bio Form */}
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="4"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </>
  );
};

export default ProfilePage;
