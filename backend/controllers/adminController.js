import cloudinary from "../config/cloudinary.js";
import { Product } from "../models/ProductModel.js";

export const addProduct = async(req, res)=>{
    try {
        const {name, description, price, category, ratings} = req.body;
        if(!name || !description || !price || !category){
            return res.json({success: false, message:"Missing Details."});
        }
        let result;
        if(req.file){
            result = await cloudinary.uploader.upload(req.file.path);
        } else{
            return res.json({success: false, message: "Image is required."});
        }
        const product = await Product.create({
            name,
            description,
            price, 
            category,
            ratings,
            image: result.secure_url
        })

        res.json({success:true, message: "Product Added", product});
    } catch (err) {
        console.log(err);
        res.json({success: false, message:"Failed to add product."});
    }
}
