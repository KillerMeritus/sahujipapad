import bcrypt from 'bcrypt'
import customerModel from "../model/customer.model.js";
import { getToken } from "../utils/generateToken.js";

const isProduction = process.env.NODE_ENV === "production" || process.env.RENDER === "true";
const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

const register = async (req,res)=>{
    try{
    const {fullName,email,password,phone} = req.body

    if(!fullName || !email || !password || !phone){
        return res.status(400).json({message:'all fields are required'})
    }

    const exist = await customerModel.findOne({email})
    if(exist){
        return res.status(409).json({message:'customer already exists'})
    }

    if(password.length < 6){
        return res.status(400).json({message:'password is too short'})
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const customer = await customerModel.create({
        fullName: fullName,
        email: email,
        password: hashedPassword,
        phone: phone
    })

    const token = getToken(customer.id)
    res.cookie("token", token, cookieOptions);

    res.status(200).json({
        success: true,
        message: "Customer registered successfully",
        token: token,
        customer: {
            id: customer._id,
            fullName: customer.fullName,
            email: customer.email,
            phone: customer.phone,
            role: customer.role
        }
    })

    }catch(error) {
    res.status(500).json({
        message: "Internal server error",
        error: error.message
    })
}

}

const login = async (req,res)=>{
    try{
    const {email,password} = req.body
    if(!email || !password){
        return res.status(400).json({message:'all fields are required'})
    }

    const customer = await customerModel.findOne({email})
    if(!customer){
        return res.status(401).json({message:'Invalid credentials'})
    }

    const isMatch = await bcrypt.compare(password, customer.password)

    if(!isMatch){
        return res.status(401).json({message:'Invalid credentials'})
    }

    const token = getToken(customer.id)
    res.cookie("token", token, cookieOptions);

    res.status(200).json({
        success: true,
        message: "Login successful",
        token: token,
        customer: {
            id: customer._id,
            fullName: customer.fullName,
            email: customer.email,
            phone: customer.phone,
            role: customer.role
        }
    });

    }catch(error){
        res.status(500).json({
            message: "Interval Server Error",
            error:error.message
        })
    }
}

const getMe = async (req, res) => {
    return res.status(200).json({ 
    customer: { ...req.customer.toObject(), password: undefined, role: req.customer.role }
    });
};

const logout = async (req, res) => {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

export { register, login, getMe,logout };

