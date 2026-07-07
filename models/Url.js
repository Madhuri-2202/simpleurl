const mongoose=require("mongoose");

const UrlSchema=new mongoose.Schema({
    originalUrl:String,
    shortCode:String
});

module.exports=mongoose.model("Url",UrlSchema);