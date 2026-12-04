export default async function handler(req, res) {
  try {
    const r = await fetch(process.env.UPSTASH_REDIS_REST_URL + "/get/global_balance", {
      headers: { Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN }
    });
    const data = await r.json();
    res.status(200).json({ balance: Number(data.result || 0) });
  } catch(e) {
    res.status(500).json({ balance: 0 });
  }
}
