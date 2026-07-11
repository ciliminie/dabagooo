const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("✅ MongoDB connecté");
})
.catch(err=>{
    console.log("❌ MongoDB erreur");
    console.log(err);
});


app.get("/",(req,res)=>{
    res.send("DABAGOO API OK");
});


app.listen(3000,()=>{
    console.log("🚀 Serveur lancé sur 3000");
});