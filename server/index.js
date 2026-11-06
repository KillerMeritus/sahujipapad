import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import cookieParser from "cookie-parser";
import cors from "cors";
import customerRoutes from './routes/customer.routes.js';
import productsRoutes from './routes/products.routes.js';
import wishlistRoutes from './routes/wishlist.routes.js';
import cartRoutes from './routes/cart.routes.js';
import orderRoutes from './routes/order.routes.js';

const app = express();

// Trust reverse proxy (essential for Render/HTTPS cookies)
app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map(url => url.trim().replace(/\/$/, "")) : [])
];

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (mobile apps, Postman, server webhooks like Shiprocket)
        // or allowedOrigins, or any Vercel domain (*.vercel.app)
        if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
            callback(null, true);
        } else {
            callback(new Error(`Not allowed by CORS: ${origin}`));
        }
    },
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
    exposedHeaders: ["Set-Cookie"]
}));

app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT || 1001;

mongoose.connect(process.env.dbUrl).then(()=>{
    console.log("db connected")
}).catch((error)=>{
    console.log(error)
})


app.get('/',(req,res)=>{
    res.send("server is ok")
})

app.use('/customers',customerRoutes)
app.use('/products',productsRoutes)
app.use('/wishlist',wishlistRoutes)
app.use('/cart',cartRoutes)
app.use('/orders',orderRoutes)



app.listen(port,()=>{
    console.log("app woking")
})