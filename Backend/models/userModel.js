import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
    },
    isVerified : {
        type : Boolean,
        default : false,
    },
    isLoggin : {
        type : Boolean,
        default : false,
    },
    token : {
        type : String,
        default : null
    },
    otpExpiry : {
        type : Date,
        default : null
    },
    bio : {
        type : String,
        default : ""
    },
    profilePic : {
        type : String,
        default : ""
    },
    havingSkill : {
        type : String,
        default : ""
    },
    learningSkill : {
        type : String,
        default : ""
    },
    isOnBoarded : {
        type : Boolean,
        default : false
    },
    friends : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User"
        }
    ]
}, { timestamps : true});

export const User = mongoose.model("User", userSchema);