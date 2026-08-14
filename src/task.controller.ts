import { asyncHandler, Errors } from "ds-express-errors";
import { prisma } from "./prisma-instance";
import { createTaskSchema, listTasksQuerySchema, updateTaskSchema } from "./schemas";

export class TaskController {

    static createTask = asyncHandler(async (req, res, next) => {
        const projectId = req.params.projectId as string
        const data = createTaskSchema.parse(req.body)

        const task = await prisma.task.create({
            data: { ...data, projectId },
        })

        res.status(201).json({ task })
    })

    static getTaskById = asyncHandler(async (req, res, next) => {
        const id = req.params.id as string

        const task = await prisma.task.findUnique({ where: { id } })
        if (!task) return next(Errors.NotFound('Task not found'))

        res.json({ task })
    })

    static listTasks = asyncHandler(async (req, res, next) => {
        const { priority } = listTasksQuerySchema.parse(req.query)

        const tasks = await prisma.task.findMany({
            where: priority ? { priority } : undefined,
        })

        res.json({ tasks })
    })

    static updateTask = asyncHandler(async (req, res, next) => {
        const id = req.params.id as string
        const data = updateTaskSchema.parse(req.body)

        const task = await prisma.task.update({
            where: { id },
            data,
        })

        res.json({ task })
    })
}