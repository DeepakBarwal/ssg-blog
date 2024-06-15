import fs from "fs";
import { config } from "./config.js";
import { createPost, createPosts } from "./posts.js";
import { addHomepage } from "./homepage.js";

const posts = fs
  .readdirSync(config.dev.srcDir)
  .map((post) => post.slice(0, -3))
  .map((post) => createPost(post))
  .sort((a, b) => b.attributes.date - a.attributes.date);

if (!fs.existsSync(config.dev.outDir)) {
  fs.mkdirSync(config.dev.outDir);
}

createPosts(posts);
addHomepage(posts);
