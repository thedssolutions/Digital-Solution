import BlogPost from "../models/BlogPost.js";
import { contentController } from "./contentController.js";
export default contentController(BlogPost, [
  "title",
  "slug",
  "summary",
  "content",
  "image",
  "author",
  "published",
  "order",
  "updatedAt",
]);
