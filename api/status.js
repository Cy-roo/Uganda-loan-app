export default async function handler(req, res){
  const { id } = req.query
  const r = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/get/${id}`, {
    headers:{ Authorization:`Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` }
  })
  const data = await r.json()
  res.status(200).json({ status: data.result || 'pending' })
}
