import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import bodyParser from 'body-parser'
import projectsRouter from './routes/projects.js'
import postsRouter from './routes/posts.js'
import contactRouter from './routes/contact.js'

dotenv.config()
const app = express()
app.use(cors())
app.use(bodyParser.json())

app.use('/api/projects', projectsRouter)
app.use('/api/posts', postsRouter)
app.use('/api/contact', contactRouter)

const PORT = process.env.PORT || 3001
app.listen(PORT, ()=> console.log(`API running on ${PORT}`))
