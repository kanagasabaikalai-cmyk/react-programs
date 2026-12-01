const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: "appuser",
    password: "App12345",
    database: "fullstackproject"
});
db.connect((err) => {
    if(err){
        console.log(err);
    }
else{
console.log("MySQL Connected");
    }
});

app.post("/register", (req, res) => {
    const { name, email, phone, password } = req.body;

    const sql = "INSERT INTO mydata (name, email, phone, password) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, phone, password], (err, result) => {
        if (err) {
            return res.status(500).send(err.message);
        }

        res.send("Registration Successful");
    });
});

app.get("/viewData/:email",(req,res)=>{
const email = req.params.email;
db.query( "SELECT * FROM mydata where email= ?", [email], 
        (err,result)=>{
            if(err) return res.send(err);
        res.json(result);
        }
    );
});
app.post("/Login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM mydata WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) {
            return res.status(500).send(err.message);
        }

        if (result.length > 0) {
            res.send("Login Successful");
        } else {
            res.status(401).send("Invalid Email or Password");
        }
    });
});

 app.listen(5000,()=>{
 console.log("Server Running on Port 5000");
 });
