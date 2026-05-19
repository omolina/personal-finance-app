import { getCurrentUser } from '../../lib/auth'

export default async function handler(req, res){
  const user = await getCurrentUser(req)
  res.status(200).json({ user })
}
