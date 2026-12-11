const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

let app = express();
mongoose.connect(process.env.MONGODB_URI)
.then(()=> {
    console.log("Atlas Database Connected.");
})
.catch((err)=> {
    console.log(err);
});

app.listen(process.env.PORT || 5000, ()=> {
    console.log(`Server is Running on Port 5000.`);
});
