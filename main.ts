import { mkdir, writeFile } from "node:fs/promises";

const username = "otterzap";

if (!/^[a-z]+$/.test(username)) {
  throw new Error("username must be one word, lowercase a-z only");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", username, "utf8");

console.log(`wrote ${username} to /output/entry.txt`);
