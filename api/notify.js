export default async function handler(req, res){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'})
  const { name, phone, age, job, amount, period } = req.body
  const id = Date.now().toString()
  await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/set/${id}/pending`, {
    headers:{ Authorization:`Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` }
  })
  const msg = `🔔 NEW LOAN REQUEST\n\n👤 Name: ${name}\n📞 Phone: +256${phone}\n🎂 Age: ${age}\n💼 Job: ${job}\n💰 Amount: ${Number(amount).toLocaleString()} UGX\n📅 Period: ${period} Months`
  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID, text: msg,
      reply_markup:{ inline_keyboard:[[{text:'✅ Approve', callback_data:'approve:'+id}, {text:'❌ Reject', callback_data:'reject:'+id}]] }
    })
  })
  res.status(200).json({ ok:true, id })
}
