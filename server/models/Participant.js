import mongoose from "mongoose";

export default mongoose.model("Participant",
  new mongoose.Schema({
    name: String,
    color: String,
    groupId: mongoose.Schema.Types.ObjectId
  })
);
