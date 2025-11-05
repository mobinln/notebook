import { JWT_MAX_AGE_SECONDS } from "@/lib/constants";
import { generateJwt } from "@/lib/jwt";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const username = data.username as string;
    const password = data.password as string;

    if (
      !username ||
      !password ||
      username !== process.env.AUTH_USERNAME ||
      password !== process.env.AUTH_PASSWORD
    ) {
      return NextResponse.json(
        { error: "Username or password is incorrect" },
        { status: 400 }
      );
    }

    const response = NextResponse.json({
      details: "ok",
    });
    response.cookies.set("access-token", generateJwt({ username }), {
      maxAge: JWT_MAX_AGE_SECONDS,
      httpOnly: true,
    });

    return response;
  } catch (error) {
    console.log(error);

    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
