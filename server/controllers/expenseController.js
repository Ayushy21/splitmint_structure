import Expense from "../models/Expense.js";

const valid=(amount,mode,splits)=>{
  if(mode==="equal") return true;
  const t=splits.reduce((a,b)=>a+b.value,0);
  if(mode==="custom") return Math.abs(t-amount)<0.01;
  if(mode==="percentage") return Math.abs(t-100)<0.01;
};

export const createExpense=async(req,res)=>{
  if(!valid(req.body.amount,req.body.splitMode,req.body.splits))
    return res.status(400).json("Invalid splits");

  res.json(await Expense.create(req.body));
};

export const getExpenses=async(req,res)=>{
  res.json(await Expense.find({groupId:req.params.id}));
};
