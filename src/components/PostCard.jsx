import { Link } from "react-router-dom";
import "./PostCard.css";

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      {post.thumbnail && <img src={`http://localhost:5000/uploads/${post.thumbnail}`} alt={post.title} />}
      <h3>{post.title}</h3>
      
      <p>{post.content.slice(0, 100)}...</p>
     <p>By {post.author?.username}</p>
      <Link to={`/post/${post._id}`} className="read-more">
        Read More
      </Link>
    </div>
  );
};

export default PostCard;
