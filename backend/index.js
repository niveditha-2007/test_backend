// 1.npm init
// 2.npm i express=> for installing express tge framework
// 3.import express from"express";=> for importing express\
var express=require("express");
// import db.js file to connect to the database
require("./db");
// import model.js file to use the model
// for performing database operations
var userModel = require("./model");
// 4.create an instance of express
var app=express();
// 5. Assign a port number to the server
var port=3000;
// Middileware
// to parse the incoming request body as JSON
app.use(express.json())

// API
// API to post data to the server
// app.post("url",(req,res)=>{})
    app.post("/",(req,res)=>{
         try {
            userModel (req.body).save();
            res.send("added")
         } catch (error) {
            console.log(error)
         }

    })
// API to retrive data form the database
app.get("/",async(req,res)=>{
    try {
        const users = await userModel.find();
        res.send(users);
    } catch (error) {
      console.log(error);  
    }
})   
app.delete("/:id",async(req,res)=>{
})
app.put("/:id",async(req,res)=>{
    try {
        await userModel.findByIdAndDelete(req.params.id.body);
        res.send("Data deleted successfully");
    } catch (error) {
        console.log(error);
        
    }
})
 // API to update data in the database
 app.put("/:id",async(req,res)=>{
    try {
        await userModel.findByIdAndUpdate(req.params.id,req.body);
        res.send("Data updated successfully");
    } catch (error) {
        console.log(error);
        
    }
 })   
// 6. start the server and listen to the specified port
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})