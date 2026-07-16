import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Form from "./components/Form";
import Count from "./components/Count";


function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

      <div>
      <h1>React Form</h1>

      <Form />
    </div>
    <div>
      <h1>Counter App</h1>
      <Count />
    </div>
    </>
  );
}

export default App;




