import { asyncHandler } from "ds-express-errors";
import { createProjectSchema } from "./schemas";
import { prisma } from "./prisma-instance";

export class ProjectController {

    static createProject = asyncHandler(async (req, res, next) => {
        const data = createProjectSchema.parse(req.body)

        const project = await prisma.project.create({ data })

        res.status(201).json({ project })
    })
}