import { Request, Response } from 'express'; 
import { commentsService } from '../services/comments.service'; 
import { CreateCommentDto } from '../types/comment.types';
import { success, error } from '../utils/api-response'; 
 
export const commentsController = { 
 
  async getByTask(req: Request, res: Response): Promise<void> { 
    try { 
      const comments = await commentsService.findByTask(req.params.taskId as string); 
      success(res, comments);
      //res.json({ data: comments, count: comments.length }); 
    } catch (e: any) { //res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al obtener comentarios', e?.status ?? 500);
} 
  }, 
 
  async create(req: Request, res: Response): Promise<void> { 
    try { 
      const comment = await commentsService.create( 
        req.body as CreateCommentDto, 
        req.user!.userId 
      );
success(res, comment, 'Operación exitosa', 201);
      //res.status(201).json({ data: comment }); 
    } catch (e: any) {// res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al crear el comentario', e?.status ?? 500);
} 
  }, 
 
  async remove(req: Request, res: Response): Promise<void> { 
    try { 
      await commentsService.remove(req.params.id as string, req.user!.userId); 
      success(res, undefined, 'Operación exitosa', 200);
      //res.status(204).send(); 
    } catch (e: any) { //res.status(e?.status ?? 500).json({ error: e?.message }); 
      error(res, e?.message ?? 'Error al eliminar el comentario', e?.status ?? 500);
} 
  }, 
}; 