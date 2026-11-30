import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { v2 as cloudinary } from "cloudinary";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const serverDirectory = path.resolve(scriptDirectory, "..");
const repositoryDirectory = path.resolve(serverDirectory, "..");
const publicDirectory = path.join(repositoryDirectory, "client", "public");

const {
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET,
} = process.env;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.error(
    "Missing Cloudinary credentials. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
  );
  process.exit(1);
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
  secure: true,
});

const imageExtensions = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".avif",
  ".svg",
]);
const replaceableExtensions = new Set([
  ".js",
  ".jsx",
  ".json",
  ".html",
  ".css",
]);

function listFiles(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...listFiles(fullPath));
    else files.push(fullPath);
  }
  return files;
}

function uploadFile(filePath) {
  const relativePath = path.relative(publicDirectory, filePath).split(path.sep).join("/");
  const webPath = `/${relativePath}`;
  const parsed = path.posix.parse(relativePath);
  const publicId = `digital-solution/assets/${parsed.dir}/${parsed.name}`
    .replace(/\/+/g, "/")
    .replace(/^\/+/, "");

  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      filePath,
      {
        folder: publicId.split("/").slice(0, -1).join("/"),
        public_id: parsed.name,
        resource_type: "image",
        overwrite: true,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve({ webPath, url: result.secure_url });
      },
    );
  });
}

async function main() {
  const imageFiles = listFiles(publicDirectory).filter((filePath) =>
    imageExtensions.has(path.extname(filePath).toLowerCase()),
  );
  const mapping = new Map();

  for (let index = 0; index < imageFiles.length; index += 1) {
    const filePath = imageFiles[index];
    try {
      const result = await uploadFile(filePath);
      mapping.set(result.webPath, result.url);
      console.log(
        `[${index + 1}/${imageFiles.length}] ${result.webPath} -> ${result.url}`,
      );
    } catch (error) {
      console.error(`Failed: ${path.relative(publicDirectory, filePath)}: ${error.message}`);
      process.exitCode = 1;
    }
  }

  if (!mapping.size) return;

  const sourceDirectories = [
    path.join(repositoryDirectory, "client"),
    path.join(repositoryDirectory, "admin"),
    path.join(repositoryDirectory, "server"),
  ];

  for (const sourceDirectory of sourceDirectories) {
    for (const filePath of listFiles(sourceDirectory)) {
      const relativePath = path.relative(repositoryDirectory, filePath);
      if (
        relativePath.split(path.sep).includes("node_modules") ||
        relativePath.split(path.sep).includes(".next") ||
        !replaceableExtensions.has(path.extname(filePath).toLowerCase())
      )
        continue;

      let content = fs.readFileSync(filePath, "utf8");
      let changed = false;
      for (const [webPath, cloudinaryUrl] of mapping) {
        if (content.includes(webPath)) {
          content = content.split(webPath).join(cloudinaryUrl);
          changed = true;
        }
        const encodedWebPath = encodeURI(webPath);
        if (encodedWebPath !== webPath && content.includes(encodedWebPath)) {
          content = content.split(encodedWebPath).join(cloudinaryUrl);
          changed = true;
        }
      }
      if (changed) fs.writeFileSync(filePath, content);
    }
  }

  console.log(`Migrated ${mapping.size} image references to Cloudinary.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
