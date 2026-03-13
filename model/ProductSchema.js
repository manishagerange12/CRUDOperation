const mongoose=require('mongoose')

const ProductSchema= new mongoose.Schema({
    "productName":{
        type:String,
         require:true
        },
    "productPrice":Number,
    "productQuantity":Number,
    "productInStock":Boolean,
    "createAt":{
        type:Date,
        default:Date.now()
    }
})
module.exports=mongoose.model("product",ProductSchema)