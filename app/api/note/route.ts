import { GetObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

import { s3Client } from "@/lib/s3client";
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

    const filepath = `notebook/notes.md`;

    const command = new GetObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: filepath,
    });
    const resp = await s3Client.send(command);

    if (!resp.Body) {
      return NextResponse.json({ error: "file not found" }, { status: 400 });
    }

    const content = await resp.Body?.transformToString();

    return NextResponse.json({ content });
  } catch (error) {
    console.log(error);

    return NextResponse.json({ error }, { status: 500 });
  }
}
