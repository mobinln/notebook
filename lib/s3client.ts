import { S3Client } from "@aws-sdk/client-s3";

const isDevelopment = process.env.NODE_ENV === "development";

const s3Client = new S3Client({
  region: "gra",
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY!,
    secretAccessKey: process.env.S3_SECRET_KEY!,
  },
  endpoint: process.env.S3_ENDPOINT_URL!,
  forcePathStyle: isDevelopment,
});

const S3_BASE_URL = `http${isDevelopment ? "" : "s"}://${
  process.env.S3_CUSTOM_DOMAIN
}`;

export { s3Client, S3_BASE_URL };
