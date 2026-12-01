// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./App.css";

// function Register() {
//   const [data, setData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: ""
//   });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setData({
//       ...data,
//       [e.target.name]: e.target.value
//     });
//   };

//   const insertdata = async () => {
//     try {
//       await axios.post("http://localhost:5000/register", data);
//       alert("Registration Successful");
//       navigate("/login");

//       setData({
//         name: "",
//         email: "",
//         phone: "",
//         password: ""
//       });
//     } catch (err) {
//       alert(err.response?.data || "Registration Failed");
//     }
//   };

  

//   return (
//     <div className="login-container">
//       <div className="login-box">
//         <h2>Register</h2>

//         <div className="row">
//           <label>Name:</label>
//           <input name="name" required value={data.name} onChange={handleChange} />
//         </div>

//         <div className="row">
//           <label>Email:</label>
//           <input name="email" required value={data.email} onChange={handleChange} />
//         </div>

//         <div className="row">
//           <label>Phone:</label>
//           <input name="phone" required value={data.phone} onChange={handleChange} />
//         </div>

//         <div className="row">
//           <label>Password:</label>
//           <input type="password" name="password" required value={data.password} onChange={handleChange} />
//         </div>

//         <div className="btns">
//           <button onClick={insertdata}>Register</button>
//           <button onClick={() => navigate("/login")}>Login</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Register;