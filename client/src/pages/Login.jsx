import api from "../api";
import {useContext,useState} from "react";
import {AuthContext} from "../context/AuthContext";

export default function(){
 const {setToken}=useContext(AuthContext);
 const [email,setE]=useState("");
 const [password,setP]=useState("");

 const submit=async()=>{
  const r=await api.post("/auth/login",{email,password});
  setToken(r.data.token);
  location="/dashboard";
 };

 return <div className="h-screen flex justify-center items-center">
  <div className="space-y-3 w-64">
   <input className="border p-2 w-full" placeholder="Email" onChange={e=>setE(e.target.value)}/>
   <input className="border p-2 w-full" type="password" placeholder="Password" onChange={e=>setP(e.target.value)}/>
   <button className="bg-black text-white w-full p-2" onClick={submit}>Login</button>
   <p className="text-center underline" onClick={()=>location="/register"}>Register</p>
  </div>
 </div>;
}
