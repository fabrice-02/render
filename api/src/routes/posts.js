import express from 'express'
import { PrismaClient } from '@prisma/client'
const router = express.Router()
const prisma = new PrismaClient()

router.get('/', async (req,res)=>{
  try{
    const posts = await prisma.post.findMany({orderBy:{createdAt:'desc'}})
    res.json({posts})
  }catch(err){ res.status(500).json({error:String(err)})}
})

router.post('/', async (req,res)=>{
  const { title, body } = req.body
  try{
    const post = await prisma.post.create({ data: { title, body }})
    res.json({post})
  }catch(err){ res.status(500).json({error:String(err)}) }
})

export default router
