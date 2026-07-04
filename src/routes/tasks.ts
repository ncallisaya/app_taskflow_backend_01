import { Router } from 'express'; 
import { tasksController } from '../controllers/tasks.controller'; 

import { validate } from '../middleware/validate.middleware'; 
import { createTaskSchema, updateTaskSchema } from '../schema/task.schemas'; 
 
const router = Router(); 
 
/**
 * @openapi
 * /api/task/project/{projectId}:
 *   get:
 *     tags:
 *       - Tareas
 *     summary: Lista tareas por proyecto
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del proyecto
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [TODO, IN_PROGRESS, DONE, CANCELLED]
 *         description: Filtrar por estado (opcional)
 *     responses:
 *       200:
 *         description: Lista de tareas del proyecto
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/TaskPublic'
 *                 count:
 *                   type: integer
 */
router.get('/project/:projectId', tasksController.getByProject); 

/**
 * @openapi
 * /api/task/{id}:
 *   get:
 *     tags:
 *       - Tareas
 *     summary: Obtiene una tarea por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la tarea
 *     responses:
 *       200:
 *         description: Datos de la tarea
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/TaskPublic'
 *       404:
 *         description: Tarea no encontrada
 */
router.get('/:id', tasksController.getById); 

/**
 * @openapi
 * /api/task:
 *   post:
 *     tags:
 *       - Tareas
 *     summary: Crea una nueva tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTaskDto'
 *     responses:
 *       201:
 *         description: Tarea creada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/TaskPublic'
 *       403:
 *         description: No tienes permiso para crear tareas en este proyecto
 *       404:
 *         description: Proyecto no encontrado
 */
router.post('/', validate(createTaskSchema), tasksController.create); 

/**
 * @openapi
 * /api/task/{id}:
 *   put:
 *     tags:
 *       - Tareas
 *     summary: Actualiza una tarea
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTaskDto'
 *     responses:
 *       200:
 *         description: Tarea actualizada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/TaskPublic'
 *       403:
 *         description: No tienes permiso para actualizar esta tarea
 *       404:
 *         description: Tarea no encontrada
 */
router.put('/:id', validate(updateTaskSchema), tasksController.update); 

/**
 * @openapi
 * /api/task/{id}:
 *   delete:
 *     tags:
 *       - Tareas
 *     summary: Elimina una tarea
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la tarea
 *     responses:
 *       204:
 *         description: Tarea eliminada (sin contenido)
 *       403:
 *         description: No tienes permiso para eliminar esta tarea
 *       404:
 *         description: Tarea no encontrada
 */
router.delete('/:id', tasksController.remove); 
 
export default router;