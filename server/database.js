const mongoose=require("mongoose");

const databaseConnection=()=>{
    mongoose.connect("mongodb://localhost:27017/BOOKS").then(()=>{
        console.log("Database connected Successfully !");
    })
    .catch((err)=>{
        console.log("Database connected failed !",err);
    })
}

module.exports = databaseConnection