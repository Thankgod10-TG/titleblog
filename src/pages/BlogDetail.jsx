import { useParams } from "react-router-dom";
import defaultBlogs from "../data";

function BlogDetails() {
  const { id } = useParams();

  const storedBlogs = JSON.parse(localStorage.getItem("blogs") || []);

  const blog2 = [...defaultBlogs, ...storedBlogs]


  const blog =blog2.find(b => b.id === Number(id));

  if(!blog){
    return <h2>Blog not Found</h2>
  }

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
    </div>
  );
}

export default BlogDetails;
