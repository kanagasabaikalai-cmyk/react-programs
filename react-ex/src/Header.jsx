import { Link } from "react-router-dom";

function Header() {
    const value = "About";
    return (
        <header>
           
<h1 id="he">Resume Builder</h1>
            <nav id="ne">
                 
                {/* <Link className="link" to="/">Login in this page</Link>
                <Link className="link" to="/about/kalai">{value}</Link>
                <Link className="link" to="/about/kai"></Link>
                <Link className="link" to="/contact">Dummy</Link> */}
                <Link className="link" to="/res">Build Resume</Link>
                {/* <Link className="link" to="/viewres">View Resume</Link> */}
            </nav>
        </header>
    );
}

export default Header;