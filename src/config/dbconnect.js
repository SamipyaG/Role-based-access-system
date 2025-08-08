const mongoose=require('mongoose')

const connectToDatabase=async()=>{
  try{
  const connect=await mongoose.connect(process.env.MONGO_DB_URL)
  console.log("The database is connected successfully")
}
catch(error){
  console.log(error)
}}

module.exports=connectToDatabase;
