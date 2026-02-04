import axios from "axios";
const api=axios.create({baseURL:"http://localhost:5000"});
api.interceptors.request.use(r=>{
  const t=localStorage.getItem("token");
  if(t) r.headers.Authorization=t;
  return r;
});
export default api;
