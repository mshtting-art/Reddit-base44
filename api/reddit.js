import fetch from "node-fetch";

export default async function handler(req, res) {
  const auth = Buffer.from(
    `${process.env.REDDIT_CLIENT_ID}:${process.env.REDDIT_CLIENT_SECRET}`
  ).toString("base64");

  const tokenRes = await fetch(
    "https://www.reddit.com/api/v1/access_token",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "Base44PainPointFinder/1.0"
      },
      body: new URLSearchParams({
        grant_type: "password",
        username: process.env.REDDIT_USERNAME,
        password: process.env.REDDIT_PASSWORD
      })
    }
  );

  const tokenData = await tokenRes.json();

  const redditRes = await fetch(
    `https://oauth.reddit.com/r/${req.query.subreddit}/hot`,
    {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        "User-Agent": "Base44PainPointFinder/1.0"
      }
    }
  );

  const data = await redditRes.json();
  res.status(200).json(data);
}
