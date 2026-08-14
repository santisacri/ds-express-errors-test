import z from "zod";

export const createProjectSchema = z.object({
    name: z.string().min(3).max(50).trim()
})

export const PriorityEnum = z.enum(['LOW','MEDIUM', 'HIGH'])

export const createTaskSchema = z.object({
    title: z.string().min(3).max(100),
    description: z.string().optional(),
    priority: PriorityEnum.optional(),
    dueDate: z.coerce.date().optional(),
})

export const updateTaskSchema = createTaskSchema.partial()

export const listTasksQuerySchema = z.object({
    priority: PriorityEnum.optional(),
})