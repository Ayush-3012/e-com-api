import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getAdvancedProducts,
  getProduct,
  updateProduct,
} from "../controllers/product.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { isAdmin } from "../middlewares/admin.middleware.js";

const productRouter = Router();

productRouter
  .route("/")
  .post(verifyToken, isAdmin, createProduct)
  .get(getAdvancedProducts);
productRouter
  .route("/:id")
  .get(getProduct)
  .put(verifyToken, isAdmin, updateProduct)
  .delete(verifyToken, isAdmin, deleteProduct);

productRouter;

export default productRouter;
