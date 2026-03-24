import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  if (email === "admin@test.com" && password === "123456") {
    const token = jwt.sign(
     { userId: "1", email },
      process.env.JWT_SECRET as string,
      { expiresIn: "1h" }
    );
    console.log("TOKEN GENERATED:", token);

    const response = NextResponse.json({ success: true });

  response.cookies.set("token", token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",  
  path: "/",
});

    return response;
  }

  return NextResponse.json(
    { success: false },
    { status: 401 }
  );
}