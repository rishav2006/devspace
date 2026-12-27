import { GetObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { s3client } from "../utils/utils";
import path from "node:path";
import fs from "fs";
import { pipeline } from "node:stream/promises";

const bucket = process.env.AWS_S3_BUCKET;
export const downloadProjectFromS3 = async (
  projectCodeName: string,
  userCodeName: string,
  localDir: string,
) => {
  const bucket = process.env.AWS_S3_BUCKET;
  if (!bucket) {
    throw new Error("AWS_S3_BUCKET is not defined in .env");
  }
  const prefix = `projects/${userCodeName}/${projectCodeName}`;
  const listRes = await s3client.send(
    new ListObjectsV2Command({
      Bucket: bucket,
      Prefix: prefix,
    }),
  );

  if (!listRes.Contents || listRes.Contents.length === 0) {
    throw new Error(`No files found in S3 at ${prefix}`);
  }

  for (const item of listRes.Contents) {
    if (!item.Key || item.Key.endsWith("/")) continue;

    const relativePath = item.Key.slice(prefix.length);
    const localFilePath = path.join(localDir, relativePath);

    await fs.promises.mkdir(path.dirname(localFilePath), { recursive: true });

    const getRes = await s3client.send(
      new GetObjectCommand({
        Bucket: bucket,
        Key: item.Key,
      }),
    );

    if (getRes.Body) {
      await pipeline(
        getRes.Body as NodeJS.ReadableStream,
        fs.createWriteStream(localFilePath),
      );
    }
  }
};
