import api from "../api";
import {useState} from "react";

export default function(){
 const [n,setN]=useState("");
 const [e,setE]=useState("");
 const [p,setP]=useState("");

 const submit=async()=>{
  await api.post("/auth/register",{name:n,email:e,password:p});
  location="/";
 };

 return <div className="h-screen flex justify-center items-center">
  <div className="space-y-3 w-64">
   <input className="border p-2" placeholder="Name" onChange={x=>setN(x.target.value)}/>
   <input className="border p-2" placeholder="Email" onChange={x=>setE(x.target.value)}/>
   <input className="border p-2" type="password" placeholder="Password" onChange={x=>setP(x.target.value)}/>
   <button className="bg-black text-white p-2" onClick={submit}>Register</button>
  </div>
 </div>;
}
