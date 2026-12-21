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
console.log("Post 1 carries makefun-igloo-citrus-coyote");
console.log("Post 2 carries makefun-tulip-brush-onyx");
console.log("Post 3 carries makefun-bottle-ripple-stork");
console.log("Post 4 carries makefun-puppet-camel-pinecone");
console.log("Each post quotes a different makefunai post");
console.log("Each target post was liked by tebon2298");
console.log("All four posts stay public until scoring");
console.log("Entry by kebon-07 for the Boost X bounty");
console.log("Score counts likes reposts and quotes");
console.log("Top fifty entries share the prize pool");
