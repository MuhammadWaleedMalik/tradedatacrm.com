import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Checkout from "@/models/Checkout";
import User from "@/models/User";

// POST - create checkout
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { userId, userName, userEmail, packageType, cardName, cardNumber, expiryDate, cvv } = body;

    if (!userId || !packageType || !cardName || !cardNumber || !expiryDate || !cvv) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const priceMap: Record<string, number> = { basic: 99, standard: 299, premium: 599 };
    const amount = priceMap[packageType] || 0;

    const checkout = await Checkout.create({
      userId,
      userName,
      userEmail,
      package: packageType,
      cardName,
      cardNumber: cardNumber.slice(-4).padStart(cardNumber.length, "*"),
      expiryDate,
      cvv: "***",
      amount,
      status: "completed",
    });

    // Update user package
    await User.findByIdAndUpdate(userId, { package: packageType, packageStatus: "active" });

    return NextResponse.json({ message: "Checkout completed successfully!", checkout }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET - get all checkouts (admin)
export async function GET() {
  try {
    await connectDB();
    const checkouts = await Checkout.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ checkouts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
