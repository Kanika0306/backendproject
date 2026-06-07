import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const connectionintance = await mongoose.connect(process.env.MONGO_URL)

        console.log(`MongoDB connected TOOOOO: ${connectionintance.connection.host}`)

    }

    catch(error){
        console.log("Error connecting to MongoDB:", error)
        process.exit(1)
    }
}

export default connectDB