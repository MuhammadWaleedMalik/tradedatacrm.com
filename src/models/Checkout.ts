import mongoose, { Schema, Document } from "mongoose";

export interface ICheckout extends Document {
  userId: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  package: "basic" | "standard" | "premium";
  cardName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  createdAt: Date;
}

const CheckoutSchema = new Schema<ICheckout>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    package: { type: String, enum: ["basic", "standard", "premium"], required: true },
    cardName: { type: String, select: false },
    cardNumber: { type: String, select: false },
    expiryDate: { type: String, select: false },
    cvv: { type: String, select: false },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["completed", "pending", "failed"], default: "completed" },
  },
  { timestamps: true }
);

const Checkout = mongoose.models.Checkout || mongoose.model<ICheckout>("Checkout", CheckoutSchema);
export default Checkout;
