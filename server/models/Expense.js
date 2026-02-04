import mongoose from "mongoose";

export default mongoose.model("Expense",
  new mongoose.Schema({
    groupId: mongoose.Schema.Types.ObjectId,
    description: String,
    amount: Number,
    payerParticipantId: mongoose.Schema.Types.ObjectId,
    splitMode: String,
    splits: [{
      participantId: mongoose.Schema.Types.ObjectId,
      value: Number
    }],
    date: { type: Date, default: Date.now }
  })
);
