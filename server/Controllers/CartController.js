import User from "../Models/User.js";


//update user cart  data api endpoint- /api/cart/update
export const updateCart = async (req,res) => {
    try{
        const {userId,cartItems} = req.body
        await User.findByIdAndUpdate(userId, {cartItems})
        res.json({success: true, message: "Cart Updated"})
        
    } catch(error) {
        console.log(error.message);
        res.json({success: false, message: error.message})  
    }
}