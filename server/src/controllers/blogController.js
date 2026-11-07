import BlogPost from "../models/BlogPost.js";
import { contentController } from "./contentController.js";
export default contentController(BlogPost, [
  "title",
  "slug",
  "summary",
  "content",
  "image",
  "author",
  "data",
  "published",
  "order",
  "updatedAt",
], {
  publicListFields: [
    "title",
    "slug",
    "summary",
    "image",
    "author",
    "data",
    "published",
    "order",
    "updatedAt",
  ],
});
