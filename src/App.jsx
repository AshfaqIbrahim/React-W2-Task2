import BlogForm from "./BlogForm";
import BlogList from "./BlogList";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BlogForm />} />
        <Route path="/bloglist" element={<BlogList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
