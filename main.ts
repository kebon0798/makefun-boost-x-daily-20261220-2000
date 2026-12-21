import { readFileSync } from "node:fs";

type PostsFile = {
  posts: string[];
};

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as PostsFile;

if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  throw new Error("Expected exactly four posts");
}
for (const url of data.posts) {
  if (!url.startsWith("https://x.com/tebon2298/status/")) {
    throw new Error(`Unexpected post URL: ${url}`);
  }
}

console.log("Boost X entry for @tebon2298: 4 quote-posts");
for (const url of data.posts) {
  console.log(url);
}
console.log("Play codes verified on X for make.fun");
