import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;

    if (decoded.id === "admin") {
      return NextResponse.json({
        user: { id: "admin", name: "Admin", email: decoded.email, role: "admin" },
      });
    }

    await connectDB();
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        package: user.package,
        packageStatus: user.packageStatus,
      },
    });
  } catch {
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
