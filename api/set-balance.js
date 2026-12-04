import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export default async function handler(req, res) {
  if (req.method === 'GET') {
    let val = await redis.get('global_balance');
    if (val === null || val === undefined || val === 'undefined' || isNaN(val)) {
      val = 0;
    }
    return res.status(200).json({ balance: Number(val) });
  }

  if (req.method === 'POST') {
    const { password, balance, amount } = req.body;
    
    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }

    // نقبل balance أو amount، المهم لا نقبل undefined أبدا
    const newBalance = Number(balance ?? amount);

    if (isNaN(newBalance)) {
      return res.status(400).json({ error: 'Balance invalide' });
    }

    await redis.set('global_balance', newBalance);
    return res.status(200).json({ balance: newBalance });
  }
}
