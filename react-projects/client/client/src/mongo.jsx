import { useState } from "react";
import axios from "axios";
import "./App.css";

function Mongo() {
  const [student, setStudent] = useState({
    name: "",
    idno: "",
    email: "",
    phone: ""
  });
const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

const insertData = async () => {
  if (loading) return;

  try {
    setLoading(true);

    const res = await axios.post(
      "http://localhost:5000/details",
      student
    );

    alert("Insertion Successful");
    console.log(res.data);

  } catch (err) {
    alert("Insertion Failed");
    console.log(err.response?.data || err.message);

  } finally {
    setLoading(false);
  }
};
  const updateData = async () => {
    try {
      await axios.put(
        `http://localhost:5000/details/updateData/${student.idno}`,
        student
      );
      alert("Updated");
      console.log("Updated Successfully");
    } catch (err) {
      console.error(err);
      console.log(err.response?.data || err.message);
    }
  };

  const deleteData = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/details/del/${student.idno}`
      );
      alert("Deleted");
      console.log("Deleted Successfully");
    } catch (err) {
      console.error(err);
      console.log(err.response?.data || err.message);
    }
  };

  const clearForm = () => {
    setStudent({
      name: "",
      idno: "",
      email: "",
      phone: ""
    });
  };

  return (
    <div className="container">
      <div className="row">
        <label>Name :</label>
        <input
          name="name"
          value={student.name}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label>ID Number :</label>
        <input
          name="idno"
          value={student.idno}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label>Email :</label>
        <input
          name="email"
          value={student.email}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label>Phone :</label>
        <input
          name="phone"
          value={student.phone}
          onChange={handleChange}
        />
      </div>

      <div className="btns">
       <button type="button" onClick={insertData}>Insert</button>
        <button type="button" onClick={deleteData}>Delete</button>
        <button type="button" onClick={updateData}>Modify</button>
        <button type="button" onClick={clearForm}>Clear</button>
      </div>
    </div>
  );
}

export default Mongo;