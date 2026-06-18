import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { name, email, password, fullName, description, experience, age } = body;

    if (!name || !email || !password || !fullName) {
      return NextResponse.json({ error: "Name, email, password and full name are required" }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 });
    }

    const user = await User.create({
      name,
      email,
      password,
      fullName,
      description: description || "",
      experience: experience || "",
      age: age || 0,
      role: "user",
    });

    return NextResponse.json(
      {
        message: "Account created successfully!",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 });
  }
}
