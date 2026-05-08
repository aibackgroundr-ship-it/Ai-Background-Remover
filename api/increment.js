export default function handler(req, res) {
  // Static stats for serverless environment
  res.status(200).json({
    total: 14284,
    today: 125
  });
}
