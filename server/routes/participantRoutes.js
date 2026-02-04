import express from "express";
import auth from "../middleware/authMiddleware.js";
import {addParticipant,deleteParticipant} from "../controllers/participantController.js";
const r=express.Router();
r.post("/groups/:id/participants",auth,addParticipant);
r.delete("/participants/:id",auth,deleteParticipant);
export default r;
