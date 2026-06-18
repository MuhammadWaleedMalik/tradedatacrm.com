import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: "user" | "admin";
  package: "none" | "basic" | "standard" | "premium";
  packageStatus: "active" | "seized";
  createdAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    fullName: { type: String, required: true },
    description: { type: String, default: "" },
    experience: { type: String, default: "" },
    age: { type: Number, default: 0 },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    package: { type: String, enum: ["none", "basic", "standard", "premium"], default: "none" },
    packageStatus: { type: String, enum: ["active", "seized"], default: "active" },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = async function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
