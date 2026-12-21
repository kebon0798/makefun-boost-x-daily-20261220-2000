import { readFileSync } from "node:fs";

type Post = {
  url: string;
  quotedPost: string;
  playCode: string;
  liked: boolean;
};

type PostsFile = {
  competition: string;
  account: string;
  handle: string;
  posts: Post[];
};

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as PostsFile;

if (data.competition !== "boost-x-daily-20261220-2000") {
  throw new Error("Unexpected competition");
}
if (data.handle !== "tebon2298") {
  throw new Error("Unexpected X handle");
}
if (data.posts.length !== 4) {
  throw new Error("Expected exactly four posts");
}
for (const post of data.posts) {
  if (!post.url.startsWith("https://x.com/tebon2298/status/")) {
    throw new Error(`Unexpected post URL: ${post.url}`);
  }
  if (!post.quotedPost.startsWith("https://x.com/makefunai/status/")) {
    throw new Error(`Unexpected quoted post: ${post.quotedPost}`);
  }
  if (!post.playCode.startsWith("makefun-")) {
    throw new Error(`Unexpected play code: ${post.playCode}`);
  }
  if (!post.liked) {
    throw new Error(`Quoted post was not liked: ${post.quotedPost}`);
  }
}

console.log(`Boost X entry for ${data.account}: ${data.posts.length} quote-posts`);
for (const post of data.posts) {
  console.log(`${post.url} quotes ${post.quotedPost} (${post.playCode})`);
}
