import express from "express";
import auth from "../middleware/authMiddleware.js";
import {createExpense,getExpenses} from "../controllers/expenseController.js";
const r=express.Router();
r.post("/expenses",auth,createExpense);
r.get("/groups/:id/expenses",auth,getExpenses);
export default r;
