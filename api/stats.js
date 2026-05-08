export default function handler(req, res) {
  // Static stats for serverless environment
  // In a real production app, connect to Vercel Postgres or KV here
  res.status(200).json({
    total: 14283 + Math.floor(Math.random() * 50),
    today: 124 + Math.floor(Math.random() * 10)
  });
}
