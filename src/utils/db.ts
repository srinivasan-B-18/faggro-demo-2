import mongoose from "mongoose";

export const connectDB = async () => {
    try{

        const conn = await mongoose.connect(process.env.MONGO_DB!) ;
        console.log(conn.connection.host)

    }catch(err){
        return err
    }
}