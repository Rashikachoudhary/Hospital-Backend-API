const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Patient = require("./usermodel");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.get("/",(req,res)=>{
res.send("Hospital API Running");
});

// Register Patient
app.post("/patients",async(req,res)=>{
try{
const patient = await Patient.create(req.body);
res.status(201).json(patient);
}catch(err){
res.status(400).json({message:err.message});
}
});


// Get All Patients
app.get("/patients",async(req,res)=>{
try{
const patients = await Patient.find();
res.status(200).json(patients);
}catch(err){
res.status(500).json({message:err.message});
}
});


// Get Patient by ID
app.get("/patients/:id",async(req,res)=>{
try{
const patient = await Patient.findById(req.params.id);

if(!patient){
return res.status(404).json({message:"Patient not found"});
}

res.status(200).json(patient);

}catch(err){
res.status(500).json({message:err.message});
}
});


// Update Patient
app.put("/patients/:id",async(req,res)=>{
try{

const patient = await Patient.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

if(!patient){
return res.status(404).json({message:"Patient not found"});
}

res.status(200).json(patient);

}catch(err){
res.status(400).json({message:err.message});
}
});


// Delete Patient
app.delete("/patients/:id",async(req,res)=>{
try{

const patient = await Patient.findByIdAndDelete(req.params.id);

if(!patient){
return res.status(404).json({message:"Patient not found"});
}

res.status(200).json({message:"Patient deleted"});

}catch(err){
res.status(500).json({message:err.message});
}
});


// Search Patient
app.get("/patients/search",async(req,res)=>{
try{

const name = req.query.name;

const patients = await Patient.find({
fullName:{$regex:name,$options:"i"}
});

res.status(200).json(patients);

}catch(err){
res.status(500).json({message:err.message});
}
});



app.listen(process.env.PORT,()=>{
console.log("Server running");
});