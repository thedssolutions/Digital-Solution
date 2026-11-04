import { slugify } from "@/lib/utils/textConverter";

const taxonomyFilter = (posts, name, key) =>
  posts.filter((post) =>
    post.data[name].map((name) => slugify(name)).includes(key),
  );

export default taxonomyFilter;
