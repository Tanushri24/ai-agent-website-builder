import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    prompt: { type: String, required: true },
    html: { type: String, required: true },
    isPublic: { type: Boolean, default: false },
    history: [{ html: String, instruction: String }],
   title: { type: String, trim: true, maxlength: 60 },
    
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);