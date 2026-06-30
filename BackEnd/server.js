const express = require('express');
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const app = express();

app.use(cors ());
app.use(express.json());
app.use("/api/users", require("./routes/user.routes"))

const port = process.env.PORT;
app.listen(port, () =>{
    console.log(`http://localhost:${port}`);
});