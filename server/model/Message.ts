import mongoose from "mongoose";

interface Message extends Document {
  projectId: string;
  userName?: string;
  userId?: string;
  text: string;
}

const messageSchema = new mongoose.Schema<Message>(
  {
    projectId: { type: String, required: true },
    userName: { type: String },
    userId: { type: String },
    text: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model<Message>("Message", messageSchema);
