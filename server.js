const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('./config/db');
const todoRoutes = require('./routes/TodoRoutes');


const app = express();

const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/todo', todoRoutes);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server starting at http://localhost:${PORT}`);
});