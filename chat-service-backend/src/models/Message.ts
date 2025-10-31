import { Schema, model, Types } from "mongoose";

const messageSchema = new Schema({
  sender: { type: Types.ObjectId, ref: "User", required: true },
  receiver: { type: Types.ObjectId, ref: "User" }, // for 1-on-1
  group: { type: Types.ObjectId, ref: "Group" }, // for group chat
  text: String,
  createdAt: { type: Date, default: Date.now },
});

export default model("Message", messageSchema);
