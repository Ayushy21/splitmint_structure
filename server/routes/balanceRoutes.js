import express from "express";
import auth from "../middleware/authMiddleware.js";
import {getBalances} from "../controllers/balanceController.js";
const r=express.Router();
r.get("/groups/:id/balances",auth,getBalances);
export default r;
