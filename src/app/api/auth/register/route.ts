import User from "@/model/userSchema";
import { connectDB } from "@/utils/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server"

export const POST = async (req:NextRequest) => {
    try{

        await connectDB();

        const { name,email,password } = await req.json();

        if(!name || !email || !password) {
            return NextResponse.json({message:"fill the all fields"},{status:500});
        }

        const user = await User.findOne({email});

        if(user){
            return NextResponse.json({message:"user have an account"},{status:500});
        }

        const hashPassword = await bcrypt.hash(password,10);

        const newUser = new User({name,email,password:hashPassword});

        await newUser.save();

        return NextResponse.json({message:newUser},{status:200})

    }catch(err){
        return NextResponse.json({message:err},{status:500})
    }
}