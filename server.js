const express= require("express");
const mongoose=require("mongoose");
const cors=require("cors");

const app=express();

//MIDDLEWARE
app.use(cors());
app.use(express.json());

const noteRoutes=require("./routes/notes");
app.use("/api/notes",noteRoutes);

//DATABASE CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/notesDB")
    .then(()=> console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.get("/",(req,res)=>{
    res.send("API is working");
});

app.listen(5000, "0.0.0.0",()=>{
    console.log("Server running on port 5000");
});