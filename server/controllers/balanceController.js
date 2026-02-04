import Expense from "../models/Expense.js";
import Group from "../models/Group.js";

const computeBalances=async(id)=>{
  const g=await Group.findById(id).populate("participants");
  const b={};
  g.participants.forEach(p=>b[p._id]=0);

  const e=await Expense.find({groupId:id});

  for(const x of e){
    if(x.splitMode==="equal"){
      const s=x.amount/x.splits.length;
      x.splits.forEach(p=>b[p.participantId]-=s);
    }
    if(x.splitMode==="custom")
      x.splits.forEach(p=>b[p.participantId]-=p.value);
    if(x.splitMode==="percentage")
      x.splits.forEach(p=>{
        b[p.participantId]-=(x.amount*p.value)/100;
      });
    b[x.payerParticipantId]+=x.amount;
  }
  return b;
};

const settle=(b)=>{
  const d=[],c=[];
  Object.entries(b).forEach(([i,v])=>{
    if(v<0) d.push({i,a:-v});
    if(v>0) c.push({i,a:v});
  });
  const r=[];
  let i=0,j=0;
  while(i<d.length && j<c.length){
    const x=Math.min(d[i].a,c[j].a);
    r.push({from:d[i].i,to:c[j].i,amount:+x.toFixed(2)});
    d[i].a-=x; c[j].a-=x;
    if(!d[i].a) i++;
    if(!c[j].a) j++;
  }
  return r;
};

export const getBalances=async(req,res)=>{
  const b=await computeBalances(req.params.id);
  res.json({balances:b,settlements:settle(b)});
};
