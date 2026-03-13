const mongoose=require('mongoose')

const connection= async()=>{
try{
   await mongoose.connect('mongodb+srv://gerangemanisha123_db_user:2004@cluster0.f3ybxbg.mongodb.net/SampleDB')
console.log("DB Connection is successfully")

console.log(mongoose.connection.readyState)
}catch(err){
console.log("Server is Failed",err)
}
}
connection()
module.exports=connection