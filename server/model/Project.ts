import mongoose, { Document } from "mongoose";

interface Files {
  name?: string;
  content?: string | "";
}

interface Project extends Document {
  name?: string;
  userId: string;
  files: Files[];
  members: string[];
  inviteToken?: string;
  inviteExpires?: Date;
}

const fileSchema = new mongoose.Schema<Files>({
  name: { type: String },
  content: { type: String, default: "" },
});

const projectSchema = new mongoose.Schema({
  name: { type: String },
  userId: { type: String, required: true }, // owner
  files: [fileSchema],
  members: [{ type: String }],
  inviteToken: { type: String },
  inviteExpires: { type: Date },
});

export default mongoose.model<Project>("Project", projectSchema);
