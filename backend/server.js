
import express from 'express'
import 'dotenv/config'
import connectDb from './config/mongodb.js';
import authRouter from './routes/authRoute.js';
import userRouter from './routes/userRoute.js';
import adminRouter from './routes/adminRoute.js';
import cookieParser from 'cookie-parser';
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
    "http://localhost:5173"
]

app.use(
    cors({
        origin: function(origin, callback){
            if(!origin) return callback(null, true);

            if(allowedOrigins.includes(origin)){
                callback(null, true);
            } else{
                callback(new Error("Not allowed by cors."))
            }
        },
        credentials: true
    })
)

const port = 8000 || process.env.PORT
connectDb();

app.get('/', (req, res)=>{
    res.send("Api is working");
})

app.use('/auth', authRouter);
app.use('/user', userRouter);
app.use('/admin', adminRouter);

app.listen(port, ()=>console.log("app started on port ", port));
