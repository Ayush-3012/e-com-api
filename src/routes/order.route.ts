import { Router } from "express";
import { createOrder, getUserOrders } from "../controllers/order.controller.js";

const orderRouter = Router();

orderRouter.route("/").post(createOrder);
orderRouter.route("/").get(getUserOrders);

export default orderRouter;
