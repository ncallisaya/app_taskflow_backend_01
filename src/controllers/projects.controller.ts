import { Request, Response } from 'express'; 
import { projectsService } from '../services/projects.service';
import { CreateProjectDto, UpdateProjectDto } from '../types/projects.types';
import { success, error } from '../utils/api-response';

export const projectsController = {

    async getAll(req: Request, res: Response): Promise<void> {
        try {
            const projects = await projectsService.findAll();
            success(res, { data: projects, count: projects.length });
            //res.json({ data: projects, count: projects.length });
        } catch (e) {
            error(res, 'Error al obtener proyectos', 500);
            //res.status(500).json({ error: "Error al obtener proyectos" });
        }
    },

    async getById(req: Request, res: Response): Promise<void> {
        try {
            const project = await projectsService.findById(req.params.id as string);
            if (!project) {
                error(res, 'Proyecto no encontrado', 404);
                //res.status(404).json({ error: "Proyecto no encontrado" });
                return;
            }
            success(res, { data: project });
            //res.json({ data: project });
        } catch (e) {
            error(res, 'Error al obtener el proyecto', 500);
            //res.status(500).json({ error: "Error al obtener el proyecto" });
        }
    },

    async create(req: Request, res: Response): Promise<void> {
        try {
            const { name, description, ownerId } = req.body as CreateProjectDto;
            if (!name || !ownerId) {
                //res.status(400).json({ error: "name y ownerId son requeridos" });
                error(res, 'name y ownerId son requeridos', 400);
                return;
            }
            const project = await projectsService.create({
                name, description, ownerId
            });
            success(res, { data: project }, 'Operación exitosa', 201);
            //res.status(201).json({ data: project });
        } catch (e: any) {
            if (e?.code === 'P2003') {
        error(res, 'El ownerId no existe en la base de datos', 400);
        return;
      }
      error(res, 'Error al crear el proyecto', 500);
            //const prismaError = error as { code?: string };
            //if (prismaError?.code === 'P2003') {
                // P2003 = Foreign key constraint: el ownerId no existe en users 
              //  res.status(404).json({ error: "Usuario propietario no encontrado" });
                //return;
            //}
            //res.status(500).json({ error: "Error al crear el proyecto" });
        }
    },

    async update(req: Request, res: Response): Promise<void> {
        try {
            const { name, description } = req.body as UpdateProjectDto;
            const project = await projectsService.update(req.params.id as string, {
                name,
                description
            });
            success(res, { data: project });
            //res.json({ data: project });
        } catch (e: any) {
            if (e?.code === 'P2025') {
        error(res, 'Proyecto no encontrado', 404);
        return;
      }
      error(res, 'Error al actualizar el proyecto', 500);
            //const prismaError = error as { code?: string };
            //if (prismaError?.code === 'P2025') {
             //   res.status(404).json({ error: "Proyecto no encontrado" });
             //   return;
            //}
            //res.status(500).json({ error: "Error al actualizar el proyecto" });
        }
    },

    async remove(req: Request, res: Response): Promise<void> {
        try {
            await projectsService.remove(req.params.id as string);
            success(res, undefined, 'Operación exitosa', 200);
            //res.status(204).send();
        } catch (e: any) {
            if (e?.code === 'P2025') {
        error(res, 'Proyecto no encontrado', 404);
        return;
      }
      error(res, 'Error al eliminar el proyecto', 500);
           // const prismaError = error as { code?: string };
           // if (prismaError?.code === 'P2025') {
           //     res.status(404).json({ error: "Proyecto no encontrado" });
           //     return;
           // }
           // res.status(500).json({ error: "Error al eliminar el proyecto" });
        }
    },
};