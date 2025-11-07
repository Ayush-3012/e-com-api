import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  updateProduct,
} from "../controllers/product.controller.js";

const productRouter = Router();

productRouter.route("/").post(createProduct);
productRouter.route("/").get(getAllProducts);
productRouter.route("/:id").get(getProduct);
productRouter.route("/:id").put(updateProduct);
productRouter.route("/:id").delete(deleteProduct);

export default productRouter;
