import { Schema, model } from "mongoose";

const userSchema = new Schema({
  uid: { type: String, required: true, unique: true },
  email: String,
  name: String,
  avatarUrl: String,
  isOnline: { type: Boolean, default: false },
});

export default model("User", userSchema);
