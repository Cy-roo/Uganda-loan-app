export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { name, phone, age, job, amount, period } = req.body;

  const msg = `🔔 NEW LOAN REQUEST\n\n👤 Name: ${name}\n📞 Phone: +256${phone}\n🎂 Age: ${age}\n💼 Job: ${job}\n💰 Amount: ${Number(amount).toLocaleString()} UGX\n📅 Period: ${period} Months`;

  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: msg,
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Approve', callback_data: 'approve' },
            { text: '❌ Reject', callback_data: 'reject' }
          ]
        ]
      }
    })
  });

  const data = await r.json();
  res.status(200).json(data);
}
