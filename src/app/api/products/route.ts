import categorySchema from "@/model/categorySchema";
import productSchema from "@/model/productSchema";
import { connectDB } from "@/utils/db";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    await connectDB();

    const body = await req.json();

    const {
      name,
      category,
      images,
      availableDate,
      variety,
      grade,
      quantity,
      quantityType,
      paymentMethod,
      cpq,
      total,
      description,
      city,
      createdBy,
      currency,
      qaAssigned,
      listStates,
      state,
      verifyBy,
      verifyStatus,
    } = body;

    let categoryDoc = await categorySchema.findOne({ name: category });

    if (!categoryDoc) {
      categoryDoc = await categorySchema.create({
        name: category.toLowerCase(),
      });
    }

    const newProduct = await productSchema.create({
      name,
      category: categoryDoc._id,
      images,
      availableDate,
      variety,
      grade,
      quantity,
      quantityType,
      paymentMethod,
      cpq,
      total,
      description,
      city,
      createdBy,
      currency,
      qaAssigned,
      listStates,
      state,
      verifyBy,
      verifyStatus,
    });

    return NextResponse.json(
      {
        message: "Product created successfully",
        data: newProduct,
      },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        message: "Internal Server Error",
        error: err.message,
      },
      { status: 500 }
    );
  }
};

export const GET = async (req: NextRequest) => {
  try {
    await connectDB();
    const products = await productSchema.find();
    return NextResponse.json(products);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Failed to get products" }, { status: 500 });
  }
}