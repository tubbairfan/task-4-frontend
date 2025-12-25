import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import { getPosts } from "../api/posts";
import "./Home Page.css"
import "../components/PostCard.css"
const Home = () => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchPosts = async () => {
    try {
      const data = await getPosts(page);
      setPosts(data.posts);
      setPages(data.pages);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [page]);

  return (
    <div>
      <Navbar />
      <div className="posts-container">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
<div className="pagination-wrapper">
<div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button disabled={page === pages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
</div>
        
      </div>
    </div>
  );
};

export default Home;
