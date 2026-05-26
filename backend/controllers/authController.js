import bcrypt from 'bcryptjs'
import { User } from "../models/UserModel.js";
import jwt from "jsonwebtoken"
import cloudinary from '../config/cloudinary.js';

export const signup = async(req, res)=>{
    try {
        const {firstName, lastName, email, phone, password} = req.body;
        if(!firstName || !lastName || !email || !phone || !password){
            return res.json({success:false, message:"Missing Details"});
        }
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.json({success: false, message:"User already exist!"})
        }
        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            firstName,
            lastName,
            email,
            phone,
            password: hashedPassword
        })
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "1d"});
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            maxAge: 24 * 60 * 60 * 1000
        })
        res.json({success: true, message:"SignUp successfully."});
    } catch (err) {
        console.log(err)
        res.json({success:false, message:"Sign up Failed !"})
    }
}

export const login = async(req, res) =>{
    try {
        const {email, password} = req.body;
        if(!email || !password){
            res.json({success: false, message: "Missing Details."})
        }
        const user = await User.findOne({email});
        if(!user){
            res.json({success: false, message: "User not found!"});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            res.json({success: false, message: "Password Not Matched."});
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "1d"});
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            maxAge: 24 * 60 * 60 * 1000
        })
        res.json({success: true, message:"Login successfully.", token})

    } catch (err) {
        console.log(err)
        return res.json({success: false, message: "Login failed !"})
    }
}

export const logout = (req, res)=>{
    try {
        res.clearCookie("token")
        res.json({success: true, message:"Logged out successfully."})
    } catch (err) {
        console.log(err);
        res.json({success:false, message: "Logout failed..."})
    }
}

export const updateUser = async(req, res)=>{
    try {
        const userId = req.userId;
        const {firstName, lastName} = req.body;
        if(!firstName || !lastName){
            return res.json({success: false, message: "Missing Details."})
        }

        let profilePhoto;
        if(req.file){
            const result = await cloudinary.uploader.upload(file.path);
            profilePhoto = result.secure_url;
        }
        const user = await User.findByIdAndUpdate(userId, {
            firstName,
            lastName,
            ...(profilePhoto && { profilePhoto })
        },
        {new: true})
        if(!user){
            return res.json({success: false, message: "User not found"});
        }
        res.json({success: true, message: "Update Successfully.", user});
    } catch (err) {
        console.log(err);
        res.json({success: false, message: "Update Failed"})
    }
}
