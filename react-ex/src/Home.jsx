import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useState } from "react";

function Home() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
const checkLogin = () => {
  if(username === "kalai") {
    navigate("/about/kalai");
  }
  else if(username === "kai") {
    navigate("/about/kai");
  }
};

const { id } = useParams();


    return (
        <div>
            <Header />
            <h1 id="ho"> Login below</h1>
        <input type="text" className="v" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} /><br/>
         <button id="btn" onClick={checkLogin}>Login</button>
            <h1>Login ID: {username}</h1>
           
            <Footer />
        </div>
    );
}



export default Home;