import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetail";
import CreateBlog from "./pages/CreateBlog";



function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>


        <Route path="/blogs" element={<Blogs />} />

        <Route path="/blogs/:id" element={<BlogDetails />} />
	<Route path="/create" element={<CreateBlog />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

