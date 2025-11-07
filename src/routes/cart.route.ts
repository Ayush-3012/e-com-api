import { Router } from "express";
import {
  addToCart,
  getUserCart,
  removeFromCart,
} from "../controllers/cart.controller.js";

const cartRouter = Router();

cartRouter.route("/add/:productId").post(addToCart);
cartRouter.route("/remove/:productId").delete(removeFromCart);
cartRouter.route("/").get(getUserCart);

export default cartRouter;
