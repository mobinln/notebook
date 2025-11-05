import { NextResponse } from "next/server";
import { authorize } from "@/lib/auth";

export async function GET() {
  try {
    const isAuthorized = await authorize();
    if (!isAuthorized.authorized) {
      return NextResponse.json(
        { error: "Missing or invalid Authorization header" },
        { status: 401 }
      );
    }

    return NextResponse.json({ details: "ok" });
  } catch (error) {
    console.log(error);

    return NextResponse.json({ error }, { status: 500 });
  }
}
