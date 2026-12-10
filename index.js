const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

mongoose.connect(process.env.MONGODB_URI)
.then(()=> {
    console.log(`Connected to MongoDB Atlas`);
})
.catch((err)=> {
    console.log(err.message);
})

app.listen(process.env.PORT || 5000, ()=> {
    console.log(`Server is Running on Port ${process.env.PORT || 5000}`);
});