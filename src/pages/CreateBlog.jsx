import { useState } from "react";
import { useNavigate } from "react-router-dom";
import defaultBlogs from "../data";

function CreateBlog() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    const storedBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

      const  allBlogs = [...defaultBlogs, ...storedBlogs]

      const lastId = allBlogs.length > 0 ? Math.max(...allBlogs.map(blog => blog.id)) : 0;

    const newBlog = {
      id: lastId + 1,
      title,
      content
    };

    storedBlogs.push(newBlog);

    localStorage.setItem(
      "blogs",
      JSON.stringify(storedBlogs)
    );

    navigate("/blogs");

  };

  return (
    <div>

      <h2>Create Blog</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <br /><br />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
        />

        <br /><br />

        <button type="submit">
          Create Blog
        </button>

      </form>

    </div>
  );
}

export default CreateBlog;
