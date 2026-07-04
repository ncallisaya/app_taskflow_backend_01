import { Request, Response } from 'express'; 
import { tasksService } from '../services/tasks.service'; 
import { CreateTaskDto, UpdateTaskDto } from '../types/task.types'; 
import { success, error } from '../utils/api-response';
 
export const tasksController = { 
 
  async getByProject(req: Request, res: Response): Promise<void> { 
    try { 
      const projectId = req.params.projectId as string;
      const status = req.query.status as string | undefined;
      const tasks = await tasksService.findByProject(projectId, status);
      success(res, { data: tasks, count: tasks.length });
      //res.json({ data: tasks, count: tasks.length }); 
    } catch (e: any) { //res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al obtener tareas', e?.status ?? 500);
} 
  }, 
 
  async getById(req: Request, res: Response): Promise<void> { 
    try { 
      const task = await tasksService.findById(req.params.id as string); 
      if (!task) { //res.status(404).json({ error: 'Tarea no encontrada' }); 
//return; 
error(res, 'Tarea no encontrada', 404); return; 
} 
      success(res, { data: task });
      //res.json({ data: task }); 
    } catch (e: any) { //res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al obtener la tarea', e?.status ?? 500); 
} 
  }, 
 
  async create(req: Request, res: Response): Promise<void> { 
    try { 
      const task = await tasksService.create(req.body as CreateTaskDto, 
req.user!.userId); 
      success(res, { data: task }, 'Operación exitosa', 201);
      //res.status(201).json({ data: task }); 
    } catch (e: any) { //res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al crear la tarea', e?.status ?? 500); 
} 
  }, 
 
  async update(req: Request, res: Response): Promise<void> { 
    try { 
      const task = await tasksService.update( 
        req.params.id  as string, req.body as UpdateTaskDto, req.user!.userId 
      ); 
      success(res, { data: task });
      //res.json({ data: task }); 
    } catch (e: any) { //res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al actualizar la tarea', e?.status ?? 500);
} 
  }, 
 
  async remove(req: Request, res: Response): Promise<void> { 
    try { 
      await tasksService.remove(req.params.id  as string, req.user!.userId); 
      success(res, undefined, 'Operación exitosa', 200);
      //res.status(204).send(); 
    } catch (e: any) { //res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al eliminar la tarea', e?.status ?? 500); 
} 
  }, 
};