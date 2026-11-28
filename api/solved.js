// Only read the three configured public profiles. The counts expire after 15 minutes.
const ttl = 15 * 60 * 1000;
let cached;
let pending;

async function load(platform) {
  const options = { signal: AbortSignal.timeout(9000) };
  let value;
  if (platform === "leetcode") {
    const response = await fetch("https://leetcode.com/graphql/", {
      ...options, method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({query: "query { matchedUser(username: \"arjunpanneerselvam\") { submitStats { acSubmissionNum { difficulty count } } } }"})
    });
    if (!response.ok) throw Error("Profile unavailable");
    const json = await response.json();
    value = json.data?.matchedUser?.submitStats?.acSubmissionNum?.find(row => row.difficulty === "All")?.count;
  } else {
    const gfg = platform === "gfg";
    const response = await fetch(gfg ? "https://www.geeksforgeeks.org/profile/arjunpanneerselvam" : "https://www.codechef.com/users/arjun_selvam", options);
    if (!response.ok) throw Error("Profile unavailable");
    const html = (await response.text()).replaceAll('\\"', '"');
    const match = gfg ? html.match(/"total_problems_solved"\s*:\s*(\d+)/) : html.match(/Total Problems Solved:\s*(\d+)\s*<\/h3>/i);
    if (match) value = Number(match[1]);
  }
  if (!Number.isSafeInteger(value) || value < 0) throw Error("Count unavailable");
  return {count: value, updated: Date.now()};
}

async function refresh() {
  const platforms = ["leetcode", "gfg", "codechef"];
  const results = await Promise.allSettled(platforms.map(load));
  const counts = {...cached?.counts};
  results.forEach((result, index) => {
    if (result.status === "fulfilled") counts[platforms[index]] = result.value;
  });
  cached = {counts, fetched: Date.now()};
}

export default async function solved(req, res) {
  if (!cached || Date.now() - cached.fetched >= ttl) {
    pending ??= refresh().finally(() => {pending = undefined});
    await pending;
  }
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=900");
  res.end(JSON.stringify(cached.counts));
}
