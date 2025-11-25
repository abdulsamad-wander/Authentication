import mongoose from "mongoose"
const connectDb = async()=>{
    try {
        await mongoose.connect(`${process.env.MONGO_URL}/noteapp`);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("MongoDb connection error ", error);
    }
}
export default connectDb;