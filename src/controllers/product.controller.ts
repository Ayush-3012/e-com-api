import type { Request, Response } from "express";
import { Product } from "../models/product.model.js";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock } = req.body;
    if (!name || !description || !price || !stock)
      return res.status(400).json({ message: "All fields are required" });

    const newProduct = new Product({
      name,
      description,
      price,
      stock,
    });

    await newProduct.save();

    return res.status(201).json({ message: "Product created" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

// export const getAllProducts = async (req: Request, res: Response) => {
//   try {
//     const allProducts = await Product.find({});
//     return res.status(200).json(allProducts);
//   } catch (error: any) {
//     return res.status(500).json({ message: error.message });
//   }
// };

export const getProduct = async (req: Request, res: Response) => {
  try {
    const foundProduct = await Product.findById(req.params.id);
    if (!foundProduct)
      return res.status(404).json({ message: "Product not found" });

    return res.status(200).json(foundProduct);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const foundProduct = await Product.findById(req.params.id);
    if (!foundProduct)
      return res.status(404).json({ message: "Product not found" });

    const updates = req.body;
    await Product.findByIdAndUpdate(req.params.id, updates);
    return res.status(200).json({ message: "Product updated successfully" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const foundProduct = await Product.findById(req.params.id);
    if (!foundProduct)
      return res.status(404).json({ message: "Product not found" });

    await Product.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Product deleted successfully" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

// export const getSearchedProducts = async (req: Request, res: Response) => {
//   try {
//     const { search } = req.query;
//     if (!search)
//       return res.status(400).json({ message: "Search query is required" });

//     const regex = new RegExp(search as string, "i");
//     const matchedProducts = await Product.find({
//       $or: [{ name: regex }, { description: regex }],
//     });

//     return res.status(200).json(matchedProducts);
//   } catch (error: any) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// export const getFilteredProducts = async (req: Request, res: Response) => {
//   try {
//     const { minPrice, maxPrice } = req.query;
//     if (!minPrice || !maxPrice)
//       return res
//         .status(400)
//         .json({ message: "Both minPrice and maxPrice are required" });

//     const filteredProducts = await Product.find({
//       price: { $gte: minPrice, $lte: maxPrice },
//     });

//     return res.status(200).json(filteredProducts);
//   } catch (error: any) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// export const getSortedProducts = async (req: Request, res: Response) => {
//   try {
//     const { sortBy } = req.query;
//     if (!sortBy)
//       return res.status(400).json({ message: "sortBy query is required" });

//     const sortedProducts = await Product.find({}).sort({
//       [sortBy as string]: 1,
//     });
//     return res.status(200).json(sortedProducts);
//   } catch (error: any) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// export const getPaginatedProducts = async (req: Request, res: Response) => {
//   try {
//     const { page, limit } = req.query;
//     const pageNumber = parseInt(page as string) || 1;
//     const limitNumber = parseInt(limit as string) || 10;
//     const skip = (pageNumber - 1) * limitNumber;

//     const paginatedProducats = await Product.find({})
//       .skip(skip)
//       .limit(limitNumber);
//     return res.status(200).json(paginatedProducats);
//   } catch (error: any) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// export const getStockProducts = async (req: Request, res: Response) => {
//   try {
//     const inStockProducts = await Product.find({ stock: { $gt: 0 } });
//     return res.status(200).json(inStockProducts);
//   } catch (error: any) {
//     return res.status(500).json({ message: error.message });
//   }
// };

export const getAdvancedProducts = async (req: Request, res: Response) => {
  try {
    const query: any = {};
    if (req.query.search) {
      const regex = new RegExp(req.query.search as string, "i");
      query.$or = [{ name: regex }, { description: regex }];
    }

    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice)
        query.price.$gte = Number(req.query.minPrice) || 0;
      if (req.query.maxPrice)
        query.price.$lte =
          Number(req.query.maxPrice) || Number.MAX_SAFE_INTEGER;
    }

    if (req.query.inStock === "true") {
      query.stock = { $gt: 0 };
    }

    const sortOption: any = {};
    const allowedSortFields = ["price", "stock", "name"];
    if (
      req.query.sortBy &&
      allowedSortFields.includes(req.query.sortBy as string)
    ) {
      const order = req.query.order === "desc" ? -1 : 1;
      sortOption[req.query.sortBy as string] = order;
    }

    const page = Math.max(parseInt(req.query.page as string) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit as string) || 10, 25);
    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .lean();

    const totalProducts = await Product.countDocuments(query);
    const totalPages = Math.ceil(totalProducts / limit);

    return res.status(200).json({
      message: "Products fetched successfully",
      totalProducts,
      totalPages,
      currentPage: page,
      perPage: limit,
      products,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
