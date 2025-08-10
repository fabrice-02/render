import express from 'express'
import { PrismaClient } from '@prisma/client'
const router = express.Router()
const prisma = new PrismaClient()

router.get('/', async (req,res)=>{
  try{
    const projects = await prisma.project.findMany({orderBy:{createdAt:'desc'}})
    res.json({projects})
  }catch(err){ res.status(500).json({error:String(err)}) }
})

router.post('/', async (req,res)=>{
  // admin create (insecure: protect this in production)
  const { title, slug, summary, tech, link } = req.body
  try{
    const project = await prisma.project.create({ data: { title, slug, summary, tech: JSON.stringify(tech||[]), link }})
    res.json({project})
  }catch(err){ res.status(500).json({error:String(err)}) }
})

export default router
