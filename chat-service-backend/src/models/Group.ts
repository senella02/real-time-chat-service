import { Schema, model, Types } from "mongoose";

const groupSchema = new Schema({
  name: String,
  members: [{ type: Types.ObjectId, ref: "User" }],
  createdAt: { type: Date, default: Date.now },
});

export default model("Group", groupSchema);