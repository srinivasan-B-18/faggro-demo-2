import userSchema from "@/model/userSchema";
import { connectDB } from "@/utils/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server"

export const POST = async (req:NextRequest) => {
    try{

        await connectDB();

        const { email , password } = await req.json();

        if( !email || !password) {
            return NextResponse.json({message:"fill the all fields"},{status:500});
        }

        const user = await userSchema.findOne({email});

        if(!user){
            return NextResponse.json({message:"user dont have an account"},{status:500});
        }

        const comparePassword = await bcrypt.compare(password,user.password);

        if(!comparePassword) {
            return NextResponse.json({message:"invalid password"},{status:500});
        }

        return NextResponse.json({message:"login success"},{status:200})
        
    }catch(err){
        return NextResponse.json({message:err},{status:500})
    }
}