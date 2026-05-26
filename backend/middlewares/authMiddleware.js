import jwt from 'jsonwebtoken'

export const protect = async(req, res) =>{
    try {
        const token = req.cookies?.token;
        if(!token){
            return res.json({success: false, message: "Invalid Token"})
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decode.id;
        next();
    } catch (err) {
        console.log(err);
        res.json({success: false, message: "Failed !"})
    }
}