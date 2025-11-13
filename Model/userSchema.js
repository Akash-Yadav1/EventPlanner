import mongoose, { mongo, Schema } from "mongoose";

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["User", "Admin"],
    required: true,
  },
});

const User = mongoose.model("User", userSchema);
export default User;
