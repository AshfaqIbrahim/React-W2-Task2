import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'

const BlogForm = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");


  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();

    const newBlog = {title, body};
    
    //Save blog in JSON server
    await axios.post("http://localhost:5001/blogs",newBlog);

    //After saving - go to blogs page
    navigate("/bloglist");
  };


  return (
    <div className="container">
      <h2>Blog writing...</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Blog Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Start writing..."
          rows={10}
          cols={30}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <br /><br />

        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
};

export default BlogForm;
