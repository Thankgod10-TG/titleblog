import defaultBlogs from "../data";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Blogs() {

  const [blogs, setBlogs] = useState([]);

  useEffect(() => {

    const storedBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    setBlogs([...defaultBlogs, ...storedBlogs]);

  }, []);

  return (
    <div>

      <h2>All Blogs</h2>

      <Link to="/create">Create New Blog</Link>

      {blogs.map(blog => (
        <div key={blog.id}>
          <Link to={`/blogs/${blog.id}`}>
            <h3>{blog.title}</h3>
          </Link>
        </div>
      ))}

    </div>
  );
}

export default Blogs;
