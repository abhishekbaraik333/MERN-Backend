import jwt from 'jsonwebtoken'
import ApiError from '../utils/apiError.js'
import { User } from '../models/user.model.js'
import asynchandler from '../utils/asyncHandler.js'

export const verifyJWT = asynchandler(async(req,_,next)=>{
    const token = req.cookies.accessToken || req.body.accessToken || req.header("Authorization")?.replace("Bearer ", "")

    if(!token){
        throw new ApiError(401, "Unauthorized")
    }

    try {
        const decodedToken = await jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")
        
        if(!user){
            throw new ApiError(401,"User not found!")
        }

        req.user = user
        next()
        
    } catch (error) {
        throw new ApiError(401,error?.message || "Invalid Access Token")
    }
})