import User from "@/model/userSchema"
import { connectDB } from "@/utils/db";
import { NextResponse } from "next/server"

export const GET = async () => {
    try{

        await connectDB();

        const users = await User.find({});

        return NextResponse.json({users:users},{status:200})

    }catch(err){
        return NextResponse.json({message:err},{status:500})
    }
}

