import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import Checkout from "@/models/Checkout";
import User from "@/models/User";

function getAccountId(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return null;
  try {
    const session = jwt.verify(token, secret);
    return typeof session !== "string" && typeof session.id === "string" ? session.id : null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  const accountId = getAccountId(request);
  if (!accountId) return NextResponse.json({ error: "Sign in to continue" }, { status: 401 });
  if (accountId === "admin") return NextResponse.json({ error: "A standard account is required" }, { status: 403 });
  try {
    const { packageType } = await request.json();
    if (!["basic", "standard", "premium"].includes(packageType)) {
      return NextResponse.json({ error: "Choose a valid package" }, { status: 400 });
    }
    await connectDB();
    const user = await User.findById(accountId).select("name email role");
    if (!user || user.role === "admin") {
      return NextResponse.json({ error: "A standard account is required" }, { status: 403 });
    }
    const checkout = await Checkout.create({
      userId: user._id, userName: user.name, userEmail: user.email,
      package: packageType, amount: 0, status: "completed",
    });
    await User.findByIdAndUpdate(user._id, { package: packageType, packageStatus: "active" });
    return NextResponse.json({ message: "Demo checkout complete.", checkout }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Demo checkout failed" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  if (getAccountId(request) !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  try {
    await connectDB();
    const checkouts = await Checkout.find({}).select("userId userName userEmail package amount status createdAt").sort({ createdAt: -1 });
    return NextResponse.json({ checkouts });
  } catch {
    return NextResponse.json({ error: "Could not load checkouts" }, { status: 500 });
  }
}
