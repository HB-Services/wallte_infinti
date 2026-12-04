export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (req.headers["x-admin-secret"] !== process.env.ADMIN_SECRET) {
    return res.status(403).json({ error: "forbidden" });
  }
  const { balance } = req.body;
  await fetch(process.env.UPSTASH_REDIS_REST_URL + "/set/global_balance/" + balance, {
    headers: { Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN }
  });
  res.status(200).json({ ok: true });
}
