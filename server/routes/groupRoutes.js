import express from "express";
import auth from "../middleware/authMiddleware.js";
import {createGroup,getGroups,deleteGroup} from "../controllers/groupController.js";
const r=express.Router();
r.post("/",auth,createGroup);
r.get("/",auth,getGroups);
r.delete("/:id",auth,deleteGroup);
export default r;
