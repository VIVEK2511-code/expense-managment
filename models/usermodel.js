import mongoose from "mongoose";
import { type } from "os";


const userschema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is required"],
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:[true,"password is required"],

    }
},{timestamps:true})

const Usermodel=mongoose.model("Usermodel",userschema)
export default Usermodel;