import express from 'express'
import { PrismaClient } from '@prisma/client'
import sgMail from '@sendgrid/mail'
const router = express.Router()
const prisma = new PrismaClient()

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

router.post('/', async (req,res)=>{
  try{
    const { name, email, message } = req.body
    // save to DB
    await prisma.message.create({ data: { name, email, message }})
    // send email
    const msg = {
      to: process.env.CONTACT_EMAIL,
      from: process.env.SENDGRID_FROM, // must be verified sender
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    }
    await sgMail.send(msg)
    res.json({ status: 'sent' })
  }catch(err){
    console.error(err)
    res.status(500).json({ status: 'error', error: String(err) })
  }
})

export default router
