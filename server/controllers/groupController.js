import Group from "../models/Group.js";

export const createGroup=async(req,res)=>{
  res.json(await Group.create({
    name:req.body.name,
    ownerId:req.user.id,
    participants:[]
  }));
};

export const getGroups=async(req,res)=>{
  res.json(await Group.find({ownerId:req.user.id})
    .populate("participants"));
};

export const deleteGroup=async(req,res)=>{
  await Group.findByIdAndDelete(req.params.id);
  res.json("deleted");
};
