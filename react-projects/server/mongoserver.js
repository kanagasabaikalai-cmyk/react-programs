const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/kalaiDB")
.then(() => {
    console.log("MongoDB connected");
})
.catch((err) => {
    console.log(err);
});

const dataRoutes = require('./routes/dataRoutes');

app.use('/details', dataRoutes);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});