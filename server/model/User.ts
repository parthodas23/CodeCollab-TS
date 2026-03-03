import mongoose, { Document } from "mongoose";

interface User extends Document {
  name?: string;
  email: string;
  password: string;
  refreshToken?: string;
}

const userSchema = new mongoose.Schema<User>(
  {
    name: { type: String },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    refreshToken: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model<User>("User", userSchema);
