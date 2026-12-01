import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import PDF from "./res.jsx";
import ViewRes from "./viewres.jsx";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about/:id" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/res" element={<PDF />} />
                <Route path="/viewres" element={<ViewRes />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;