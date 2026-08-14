import { errorHandler, setConfig } from 'ds-express-errors'
import express from 'express'
import { ProjectController } from './project.controller'
import { TaskController } from './task.controller'
import { Prisma } from '../generated/prisma/client'
import z from 'zod'
import { DebugController } from './debug.controller'

setConfig({
    errorClasses: {
        Zod: z,
        Prisma
    },
    needMappers: ['zod', 'prisma']
})

const app = express()

app.use(express.json())

app.post('/api/project/', ProjectController.createProject)
app.post('/api/project/:projectId/task', TaskController.createTask)
app.get('/api/task/:id', TaskController.getTaskById)
app.get('/api/task', TaskController.listTasks)
app.patch('/api/task/:id', TaskController.updateTask)

app.get('/api/debug/explode', DebugController.explode)
app.get('/api/debug/explode-sync', DebugController.explodeSync)
app.get('/api/debug/forbidden', DebugController.forbidden)


app.use(errorHandler)

app.listen(3000, () => {
    console.log('server up on port:3000')
})