// install mongooos package using npm i mongoose
// import momgoose package
var mongoose = require("mongoose");
// connect to the database
// mongoose.connect("url").then(()=>{}).catch((err)=>{console.log(err)})
mongoose
  .connect("mongodb://nivedithavs:niveditha@ac-cdvwnkg-shard-00-00.qdei8kv.mongodb.net:27017,ac-cdvwnkg-shard-00-01.qdei8kv.mongodb.net:27017,ac-cdvwnkg-shard-00-02.qdei8kv.mongodb.net:27017/Addon?ssl=true&replicaSet=atlas-11zvf4-shard-0&authSource=admin&appName=Cluster0")
  .then(()=>{
    console.log("Db connected successfully")
  })
  .catch((err)=>{
    console.log(err)
});