import mongoose from "mongoose";

interface IProduct {
  name: string;
  description: string;
  price: number;
  stock: number;
}

type ProductModel = mongoose.Model<IProduct, {}>;

const productSchema = new mongoose.Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { timestamps: true }
);

productSchema.index({ name: 1, price: 1 });

export const Product = mongoose.model<IProduct, ProductModel>(
  "Product",
  productSchema
);
