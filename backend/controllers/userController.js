import { Cart } from "../models/CartModel.js";
import { Product } from "../models/ProductModel.js";

export const addToCart = async(req, res)=>{
    try {
        const userId = req.userId;
        const {productId, quantity} = req.body;
        if(!productId || !quantity){
            return res.json({success: false, message: "Missing Details"});
        }

        const product = await Product.findById(productId);
        if(!product){
            return res.json({success: false, message: "Product not found"});
        }
        let cart = await Cart.findOne({user: userId});

        if(!cart){
            cart = new Cart({
                user: userId,
                items:[{
                    product: productId,
                    quantity,
                    price: product.price
                }],
                totalPrice: product.price * quantity
            })
        } else{
            const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
            if(itemIndex > -1){
                cart.items[itemIndex].quantity += quantity;
            } else{
                cart.items.push({
                    product: productId,
                    quantity,
                    price: product.price
                });
            }
        }
        cart.totalPrice = cart.items.reduce(
            (sum, item) => sum+item.price * item.quantity, 0
        );

        await cart.save();

        res.json({success: true, message: "Added to cart", cart});

    } catch (err) {
        console.log(err);
        res.json({success: false, message:"failed"})
    }
}

export const removeFromCartByProductId = async(req, res)=>{
    try {
        const userId = req.userId;
        const {productId, quantity} = req.body;
        if(!productId || !quantity){
            return res.json({success: false, message: "Missing Details"});
        }    
        const product = await Product.findById(productId);
        if(!product){
            return res.json({success: false, message: "Product Not found"});
        }

        let cart = await Cart.findOne({user: userId})

        if(!cart){
            return res.json({success: false, message: "You dont have any cart product"});
        }

        const itemIndex = cart.items.findIndex(item => item.product.toString === productId) 
        if(itemIndex > -1){
            cart.items[itemIndex].quantity -= quantity;
        } else{
            return res.json({success: false, message:"product not found in cart."})
        }
        cart.totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        await cart.save();
        res.json({success: true, message: "minus from cart"});

    } catch (err) {
        console.log(err);
        res.json({success: false, message:"failed"})
    }
}

export const removeFromCart = async(req, res)=>{
    try {
        const userId = req.userId;
        const {productId} = req.body;
        if(!productId){
            return res.json({success: false, message: "Missing Details"});
        }    
        const product = await Product.findById(productId);
        if(!product){
            return res.json({success: false, message: "Product Not found"});
        }

        let cart = await Cart.findOne({user: userId})
        if(!cart){
            return res.json({success: false, message: "Cart Not found"})
        }
        cart.items = cart.items.filter(item => item.product.toString() !== productId)

        cart.totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        await cart.save();
        res.json({success: false, message: "Product removed"}, cart)

    } catch (err) {
        console.log(err);
        res.json({success: false, message: "Failed"})
    }
}

export const getCart = async(req, res)=>{
    try {
        const userId = req.userId
        const cart = await Cart.findOne({user: userId}).populate("items.product");
        if(!cart) {
            return res.json({success: false, message: "Cart is Empty."});
        }

        res.json({success: true, cart});
    } catch (err) {
        console.log(err);
        res.json({success: false, message: "Failed to get cart."});
    }
}

