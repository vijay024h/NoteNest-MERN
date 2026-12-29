import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    // The password field is excluded from normal database queries.
    password: { type: String, required: true, select: false }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
