import Address from "../Models/Address.js"

//Add address : endpoint : /api/address/add
export const addAddress = async (req,res) => {
    try{
        const {address,userId}= req.body
        await Address.create({...address, userId})
        res.json({success: true, message: "Successfully added address"})
    } catch(error){
        console.log(error.message);
        res.json({success: false, message: error.message});
        
    }
}

//Get address : endpoint : /api/address/get
export const getAddress = async (req,res) => {
    try{
        const {userId}= req.query
        const addresses = await Address.find({userId})
        res.json({success: true, message: addresses})
    } catch(error){
        console.log(error.message);
        res.json({success: false, message: error.message});
        
    }
}
