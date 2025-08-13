import mongoose from "mongoose";

const connectDB = async () => {
    try{
        mongoose.connection.on('Connected', ()=> console.log("Database Connected"));
        await mongoose.connect(`${process.env.MONGODB_URL}/grocerly`)
    } catch (error){
        console.error(error.message);
    }
}

export default connectDB;