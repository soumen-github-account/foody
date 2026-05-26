import express from "express"
import { protect } from "../middlewares/authMiddleware.js";
import { addToCart, getCart, removeFromCart, removeFromCartByProductId } from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/add-product", protect, addToCart);
userRouter.post("/remove-product-fromCart", protect, removeFromCartByProductId);
userRouter.post("/remove-cart", protect, removeFromCart)
userRouter.get("/get-cart", protect, getCart);

export default userRouter;