import User from "../Models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'


//Register User
export const register = async (req,res) => {
    try{
        const {name,email,password} = req.body;
        if(!name || !email || !password){
            return res.json({success: false, message: 'Details Missing!!!'})
        }

        const existingUser = await User.findOne({email})

        if(existingUser){
            return res.json({success: false, message: 'User Already Exists!!!'})
        }


        const hashPassword = await bcrypt.hash(password, 10)

        const user = await User.create({name,email, password: hashPassword})

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token, {
            httpOnly: true, //prevent js to access the cookie
            secure: process.env.NODE_ENV === 'production',  //uses secure cookie in production
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',     //protection of csrf
            maxAge: 7 * 24 * 60 * 60 * 1000,      //cookie expiry time
        })

        return res.json({success: true, user: {email: user.email, name: user.name}})
    } catch (error) { 
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}



//login existing user
export const login = async (req,res) => {
    try{
        const {email,password} = req.body;

        if(!email || !password){
            return res.json({success: false, message: 'Email & password are required'});

        }
        const user = await User.findOne({email});

        if(!user){
            return res.json({success: false, message: 'invalid email or password'});
        }

        const isMatchPassword = await bcrypt.compare(password, user.password)
        if(!isMatchPassword){
            res.json({success: false, message: 'invalid email or password'});
        }
    
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token, {
            httpOnly: true, 
            secure: process.env.NODE_ENV === 'production',  
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',     
            maxAge: 7 * 24 * 60 * 60 * 1000,      
        })

        return res.json({success: true, user: {email: user.email, name: user.name}})

    } catch (error){
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

//auth check... endpoint-  /api/user/is-auth
export const isAuth = async (req, res) => {
    try {
      const user = await User.findById(req.userId).select('-password');
      if (!user) {
        return res.status(401).json({ success: false, message: 'User not found' });
      }
      return res.json({ success: true, user });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
  
//logout user  endpoint-  /api/user/logout

export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true, 
            // Only use secure cookies in production
            secure: process.env.NODE_ENV === 'production', 
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',        
        });
        
        return res.json({ success: true, message: "Logged Out" });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};

