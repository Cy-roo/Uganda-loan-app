export default async function handler(req, res){
  const cb = req.body.callback_query
  if(!cb) return res.status(200).json({ok:true})
  const [action, id] = cb.data.split(':')
  const status = action === 'approve' ? 'approved' : 'rejected'
  await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/set/${id}/${status}`, {
    headers:{ Authorization:`Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` }
  })
  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ callback_query_id: cb.id, text: status === 'approved' ? '✅ Approved' : '❌ Rejected' })
  })
  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/editMessageText`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ chat_id: cb.message.chat.id, message_id: cb.message.message_id, text: cb.message.text + `\n\nStatus: ${status === 'approved' ? '✅ APPROVED' : '❌ REJECTED'}` })
  })
  res.status(200).json({ok:true})
}
