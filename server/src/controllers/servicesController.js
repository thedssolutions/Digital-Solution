import Service from "../models/Service.js";
import { contentController } from "./contentController.js";
export default contentController(Service, ["title", "slug", "summary", "content", "image", "price", "published", "order", "updatedAt"]);
