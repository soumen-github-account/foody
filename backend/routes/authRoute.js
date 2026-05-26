import express from 'express'
import { login, signup, updateUser } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/multer.js';

const authRouter = express.Router();

authRouter.post('/signup', signup);
authRouter.post('/login', login);
authRouter.put('/update', protect, upload.single("image"), updateUser);

export default authRouter;
