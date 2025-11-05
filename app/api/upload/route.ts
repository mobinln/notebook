import { PutObjectCommand } from "@aws-sdk/client-s3";
import { NextApiRequest } from "next";
import { NextResponse } from "next/server";

import { authorize } from "@/lib/auth";
import { s3Client } from "@/lib/s3client";

export async function POST(req: NextApiRequest) {
  try {
    const isAuthorized = await authorize();
    if (!isAuthorized.authorized) {
      return NextResponse.json(
        { error: "Missing or invalid Authorization header" },
        { status: 401 }
      );
    }

    const data = req.body;

    const note = data.get("note") as string;

    if (!note) throw new Error("No note provided");

    const uploadPath = `notebook/notes.md`;

    const command = new PutObjectCommand({
      ACL: "public-read",
      Bucket: process.env.S3_BUCKET_NAME,
      Key: uploadPath,
      Body: note,
      ContentType: "text/markdown",
    });
    await s3Client.send(command);

    return NextResponse.json({ details: "ok" });
  } catch (error) {
    console.log(error);

    return NextResponse.json({ error }, { status: 500 });
  }
}
