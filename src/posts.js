import fs from "fs";
import fm from "front-matter";
import { marked } from "marked";
import { config } from "./config.js";

export const createPost = (postPath) => {
  const data = fs.readFileSync(`${config.dev.srcDir}/${postPath}.md`, "utf-8");
  const content = fm(data);
  content.body = marked(content.body);
  content.path = postPath;
  return content;
};

const posthtml = (data) => `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="${data.attributes.description}" />
        <title>${data.attributes.title}</title>
    </head>
    <body>
        <header>
            <a href="/">Go back home</a>
        </header>
        <div class="content">
                <h1>${data.attributes.title}</h1>
            <p>${new Date(parseInt(data.attributes.date)).toDateString()}</p>
            <hr />
            ${data.body}
        </div>
    </body>
</html>
`;

export const createPosts = (posts) => {
  posts.forEach((post) => {
    if (!fs.existsSync(`${config.dev.outDir}/${post.path}`)) {
      fs.mkdirSync(`${config.dev.outDir}/${post.path}`);
    }
    try {
      fs.writeFileSync(
        `${config.dev.outDir}/${post.path}/index.html`,
        posthtml(post)
      );
      console.log(`${post.path}/index.html was created successfully`);
    } catch (error) {
      console.error(error);
    }
  });
};
