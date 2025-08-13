import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors'
import connectDB from './configurations/DB.js';
import 'dotenv/config'
import userRouter from './Routes/UserRoutes.js';
import sellerRouter from './Routes/SellerRoutes.js';
import connectCloudinary from './configurations/Cloudinary.js';
import productRouter from './Routes/ProductRoutes.js';
import cartRouter from './Routes/CartRoute.js';
import addressRouter from './Routes/AddressRoutes.js';
import orderRouter from './Routes/OrderRoutes.js';
import { stripeWebHooks } from './Controllers/OrderController.js';



const app = express();
const port = process.env.PORT || 4000;

await connectDB()
await connectCloudinary()

//allowed origins
const allowedOrigins= ['http://localhost:5173']

app.post('/stripe', express.raw({type: 'application/json'}), stripeWebHooks)

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: allowedOrigins, credentials: true}));


app.get('/', (req,res) => res.send("API Working"));

app.use('/api/user', userRouter)

app.use('/api/seller', sellerRouter)

app.use('/api/product', productRouter)

app.use('/api/cart', cartRouter)

app.use('/api/address', addressRouter)

app.use('/api/order', orderRouter)



app.listen(port, ()=>{
    console.log(`Server running on ${port}`)
})
