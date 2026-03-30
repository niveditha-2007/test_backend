// import mongoose
var mongoose = require("mongoose");

// create a schema for the data
var userSchema = mongoose.Schema({
    name : String,
    place : String,
    age : Number

})

// create a model for the data
var userModel = mongoose.model("collectionName",userSchema);

// export the model to use in other files
module.exports = userModel;
