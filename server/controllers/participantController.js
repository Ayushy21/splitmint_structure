import Group from "../models/Group.js";
import Participant from "../models/Participant.js";

export const addParticipant=async(req,res)=>{
  const g=await Group.findById(req.params.id);
  if(g.participants.length>=3)
    return res.status(400).json("limit reached");

  const p=await Participant.create({
    name:req.body.name,
    color:req.body.color||"#60a5fa",
    groupId:g._id
  });
  g.participants.push(p._id);
  await g.save();
  res.json(p);
};

export const deleteParticipant=async(req,res)=>{
  const p=await Participant.findById(req.params.id);
  await Group.findByIdAndUpdate(p.groupId,{
    $pull:{participants:p._id}
  });
  await p.deleteOne();
  res.json("deleted");
};
