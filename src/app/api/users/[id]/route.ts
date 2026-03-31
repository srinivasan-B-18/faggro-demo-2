import User from "@/model/userSchema";
import { connectDB } from "@/utils/db";
import { NextResponse } from "next/server";

export const GET = async (req: Request,{ params }: { params: { id: string } }) => {
  try {
    await connectDB();

    const { id } = await params; 

    if (!id) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 }
      );
    }

    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ user }, { status: 200 });

  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
};