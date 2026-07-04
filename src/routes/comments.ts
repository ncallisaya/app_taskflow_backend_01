import { Router } from 'express'; 
import { commentsController } from '../controllers/comments.controller'; 
//import { authMiddleware } from '../middleware/auth.middleware'; 
 
const router = Router(); 
 
/**
 * @openapi
 * /api/comments/task/{taskId}:
 *   get:
 *     tags:
 *       - Comentarios
 *     summary: Lista comentarios de una tarea
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la tarea
 *     responses:
 *       200:
 *         description: Lista de comentarios
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CommentPublic'
 *                 count:
 *                   type: integer
 */
router.get('/task/:taskId',  commentsController.getByTask); 

/**
 * @openapi
 * /api/comments:
 *   post:
 *     tags:
 *       - Comentarios
 *     summary: Crea un nuevo comentario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCommentDto'
 *     responses:
 *       201:
 *         description: Comentario creado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/CommentPublic'
 *       404:
 *         description: Tarea no encontrada
 */
router.post('/', commentsController.create); 

/**
 * @openapi
 * /api/comments/{id}:
 *   delete:
 *     tags:
 *       - Comentarios
 *     summary: Elimina un comentario
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del comentario
 *     responses:
 *       204:
 *         description: Comentario eliminado (sin contenido)
 *       403:
 *         description: No tienes permiso para eliminar este comentario
 *       404:
 *         description: Comentario no encontrado
 */
router.delete('/:id', commentsController.remove); 
 
export default router; 