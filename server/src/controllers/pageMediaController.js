import { randomUUID } from "node:crypto";
import multer from "multer";
import mongoose from "mongoose";

const bucketName = "pageImages";
const maximumImageSize = 8 * 1024 * 1024;
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: maximumImageSize,
    files: 1,
    fields: 0,
    parts: 1,
  },
  fileFilter(_req, file, callback) {
    if (
      !["image/jpeg", "image/png", "image/gif", "image/webp"].includes(
        file.mimetype,
      )
    ) {
      callback(new Error("Choose a JPG, PNG, GIF, or WebP image."));
      return;
    }
    callback(null, true);
  },
});

export function parsePageImageUpload(req, res, next) {
  upload.single("image")(req, res, (error) => {
    if (!error) return next();
    const tooLarge =
      error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE";
    return res.status(tooLarge ? 413 : 400).json({
      error: tooLarge ? "Image must be 8 MB or smaller." : error.message,
    });
  });
}

function getImageType(buffer) {
  if (
    buffer.length >= 8 &&
    buffer
      .subarray(0, 8)
      .equals(
        Buffer.from([
          0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
        ]),
      )
  )
    return { extension: "png", contentType: "image/png" };
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  )
    return { extension: "jpg", contentType: "image/jpeg" };
  if (
    buffer.length >= 6 &&
    ["GIF87a", "GIF89a"].includes(buffer.toString("ascii", 0, 6))
  )
    return { extension: "gif", contentType: "image/gif" };
  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  )
    return { extension: "webp", contentType: "image/webp" };
  return null;
}

function getBucket() {
  if (!mongoose.connection.db) throw new Error("Image storage is not available.");
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName });
}

export async function uploadPageImage(req, res) {
  if (!req.file)
    return res.status(400).json({ error: "Select an image to upload." });
  const imageType = getImageType(req.file.buffer);
  if (!imageType)
    return res
      .status(400)
      .json({
        error:
          "The selected file is not a supported JPG, PNG, GIF, or WebP image.",
      });

  const filename = `${randomUUID()}.${imageType.extension}`;
  const stream = getBucket().openUploadStream(filename, {
    metadata: { contentType: imageType.contentType },
  });
  await new Promise((resolve, reject) => {
    stream.once("error", reject);
    stream.once("finish", resolve);
    stream.end(req.file.buffer);
  });
  return res.status(201).json({
    url: `/api/pages/media/${stream.id.toString()}`,
  });
}

export async function getPageImage(req, res) {
  if (!/^[a-f\d]{24}$/i.test(req.params.id))
    return res.status(404).json({ error: "Image not found." });
  const id = new mongoose.mongo.ObjectId(req.params.id);
  const database = mongoose.connection.db;
  const file = await database
    .collection(`${bucketName}.files`)
    .findOne({ _id: id });
  if (!file) return res.status(404).json({ error: "Image not found." });

  const allowedTypes = new Set([
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
  ]);
  const mediaType = file.metadata?.contentType;
  const contentType = allowedTypes.has(mediaType)
    ? mediaType
    : "application/octet-stream";
  res.set({
    "Content-Type": contentType,
    "Content-Length": String(file.length),
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  });
  const stream = getBucket().openDownloadStream(id);
  stream.once("error", (error) => {
    if (!res.headersSent) res.status(404).json({ error: "Image not found." });
    else res.destroy(error);
  });
  stream.pipe(res);
}
