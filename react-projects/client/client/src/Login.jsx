// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "./App.css";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post("http://localhost:5000/login", {
//         email,
//         password
//       });

//       alert(res.data);
//       navigate("/home");

//     } catch (err) {
//       alert(err.response?.data || "Login Failed");
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Welcome</h2>
//       <p>Please enter your details to login</p>

//       <div className="login-box">
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button onClick={handleLogin}>Login</button>
//       </div>
//     </div>
//   );
// }

// export default Login;