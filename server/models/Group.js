import mongoose from "mongoose";

export default mongoose.model("Group",
  new mongoose.Schema({
    name: String,
    ownerId: mongoose.Schema.Types.ObjectId,
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "Participant" }]
  })
);
