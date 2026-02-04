import {createContext,useState} from "react";
export const AuthContext=createContext();
export default function Provider({children}){
 const [token,setToken]=useState(localStorage.getItem("token"));
 if(token) localStorage.setItem("token",token);
 return <AuthContext.Provider value={{token,setToken}}>
  {children}
 </AuthContext.Provider>
}
