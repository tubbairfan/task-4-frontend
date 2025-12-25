import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import Navbar from "../components/Navbar";
import { getPostById } from "../api/posts";
import { AuthContext } from "../context/AuthContext";
import { addComment, getCommentsByPost, deleteComment } from "../api/comments";
import "./PostPage.css"
const PostPage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

  const fetchPost = async () => {
    try {
      const data = await getPostById(id);
      setPost(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchComments = async () => {
    try {
      const data = await getCommentsByPost(id);
      setComments(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const handleAddComment = async () => {
    if (!commentText) return;
    try {
      const newComment = await addComment({ text: commentText, postId: id }, user.token);
      setComments([newComment, ...comments]);
      setCommentText("");
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(commentId, user.token);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (err) {
      console.log(err);
    }
  };

  if (!post) return <div>Loading...</div>;

  return (
    <div>
      <Navbar />
      <div className="post-page container">
      <div className="page container">
      <h1>{post.title}</h1>
        <p>By {post.author.name || post.author.username}</p>
        <p1> {post.content}  </p1>
       
       
      </div>
       

        <div className="comments-section">
          <h3>Comments</h3>
          {user && (
            <div className="add-comment">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
              ></textarea>
              <button onClick={handleAddComment}>Post Comment</button>
            </div>
          )}

          {comments.map((comment) => (
            <div key={comment._id} className="comment-card">
              <p>
                <strong>{comment.user.name || comment.user.username}</strong>: {comment.text}
              </p>
              {user && (user._id === comment.user._id || user.role === "admin") && (
                <button onClick={() => handleDeleteComment(comment._id)}>Delete</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostPage;
