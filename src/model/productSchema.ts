import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    images: {
      type: [String],
      default: [],
    },
    availableDate: {
      type: Date,
      default: Date.now,
    },
    variety: {
      type: String,
      required: true,
    },
    grade: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    quantityType: {
      type: String,
      required: true,
    },
    paymentMethod: {
      type: String,
      required: true,
    },
    cpq: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    createdBy: {
      type: String,
      required: true,
    },
    currency: {
      type: String,
      required: true,
    },
    qaAssigned: {
      type: Boolean,
      default: false,
    },
    listStates: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    verifyBy: {
      type: String,
    },
    verifyStatus: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);