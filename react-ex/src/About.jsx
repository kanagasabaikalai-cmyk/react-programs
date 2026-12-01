import Header from "./Header";
import Footer from "./Footer";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function About() {
    const { id } = useParams();
    const navigate = useNavigate();
    return (
        <div>
            <Header />
            <h1>About {id}</h1>
            <p>This is about {id} </p>
            <button id="btn" onClick={() => navigate("/")}>go back</button>
            <Footer />
        </div>
    );
}

export default About;