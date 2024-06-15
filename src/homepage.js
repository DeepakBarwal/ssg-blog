import fs from "fs";
import { config } from "./config.js";

const homepage = (posts) => `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="${config.blogDescription}" />
        <link rel="stylesheet" href="./assets/main.css" />
        <title>${config.blogName}</title>
    </head>
    <body>
        <div class="container">
            <header>
                <h1>${config.blogName}</h1>
                <p>—</p>
                <p>This blog is written by ${config.authorName}, ${
  config.authorDescription
}. To find out what he's up to follow him on <a href="${
  config.authorTwitter
}">twitter</a> or <a href="${config.authorLinkedIn}">linkedIn</a></p>
                <hr />
            </header>
            <div class="posts">
                ${posts
                  .map(
                    (post) => `<div class="post">
                    <h3><a href="./${post.path}">${
                      post.attributes.title
                    }</a></h3>
                        <small>${new Date(
                          parseInt(post.attributes.date)
                        ).toDateString()}</small>
                        <p>${post.attributes.description}</p>
                    </div>`
                  )
                  .join("")}
            </div>
            <footer>
                ${`<p>© ${new Date().getFullYear()} ${
                  config.authorName
                }, Find the code on <a href="https://github.com/DeepakBarwal">GitHub</a></p>`}
            </footer>
        </div>
    </body>
</html>
`;

export const addHomepage = (posts) => {
  fs.writeFileSync(`${config.dev.outDir}/index.html`, homepage(posts));
  console.log("Homepage index.html was created successfully");
};
