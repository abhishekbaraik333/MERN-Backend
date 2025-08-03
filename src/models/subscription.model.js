import mongoose, { Schema } from "mongoose";

const SubscriptionSchema = new Schema({
    channel:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    user:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }
})

export const Subscription = mongoose.model("Subscription", SubscriptionSchema)