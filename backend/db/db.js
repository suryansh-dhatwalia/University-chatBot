import mongoose from "mongoose";

const connectDb = ()=>{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected to Db")
    })
    .catch((err)=>{
        console.err(err);
    })

    
}
export default connectDb;

