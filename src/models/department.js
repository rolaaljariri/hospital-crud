const mongoose=require("mongoose");

const departmentSchema=new mongoose.Schema({

name:{type:String,
    required:ture},
description:{type:String},
head:{type:mongoose.Schema.Types.ObjectId, 
    ref:"User", 
    required:true},




},{timestamps:true});

module.exports=mongoose.mongo.model("Department",departmentSchema);