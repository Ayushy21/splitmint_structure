import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register=async(req,res)=>{
  const hash=await bcrypt.hash(req.body.password,10);
  await User.create({...req.body,password:hash});
  res.json("registered");
};

export const login=async(req,res)=>{
  const u=await User.findOne({email:req.body.email});
  if(!u) return res.status(400).json("invalid");
  if(!await bcrypt.compare(req.body.password,u.password))
    return res.status(400).json("invalid");

  const token=jwt.sign({id:u._id},process.env.JWT_SECRET);
  res.json({token});
};
