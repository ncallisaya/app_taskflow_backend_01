import express, { Application, Request, Response } from 'express'; 
import cors from 'cors'; 
import dotenv from 'dotenv'; 
import swaggerUi from 'swagger-ui-express';
import healthRouter from './routes/health';
import routesUsers from './routes/users';
import routesProjects from './routes/projects';
import taskRoute from './routes/tasks';
//import authRouter from './routes/auth';
import authRoute from './routes/auth';
import commentsRouter from './routes/comments';
import swaggerSpec from './config/swagger';
import { createAuthMiddleware } from './middleware/auth.middleware';
import { success, error } from './utils/api-response';


 
 
// Cargar variables de entorno (SIEMPRE primero) 
dotenv.config(); 
 
// Crear la aplicación Express con tipado TypeScript 
const app: Application = express(); 
const PORT = process.env.PORT || 3000;
//const PORT: number = parseInt(process.env.PORT || "3000", 10); 
 
// ──────────────────────────────────────────────────── 
// MIDDLEWARES GLOBALES 
// Los middlewares se ejecutan en ORDEN para cada request 
// ──────────────────────────────────────────────────── 
 
// Permitir requests desde otros dominios (necesario para el frontend) 
//app.use(cors()); 
// Reemplaza app.use(cors()) con esta versión específica: 
app.use(cors({ 
  origin: ['http://localhost:5173',
           'http://localhost:5174',
           'http://localhost:4173'], 
  credentials: true, 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'], 
  allowedHeaders: ['Content-Type', 'Authorization'], 
})); 
 
// Parsear JSON del body de los requests 
app.use(express.json()); 
 
// Parsear form data del body 
app.use(express.urlencoded({ extended: true })); 
 
// ── Documentación Swagger ────────────────────────
//app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: `.opblock-summary .authorization__btn { display: none }`,
}));

// Auth global para /api (excluye POST /auth/register y POST /auth/login)
const authMw = createAuthMiddleware();
app.use('/api', authMw);

// ──────────────────────────────────────────────────── 
// RUTAS 
// ──────────────────────────────────────────────────── 
 
// Ruta de health check 
app.use('/health', healthRouter); 

app.use('/api/users', routesUsers);

app.use('/api/projects', routesProjects);

app.use('/api/auth', authRoute);

app.use('/api/task', taskRoute);

app.use('/api/comments', commentsRouter); 

 
// Ruta raíz informativa 
app.get('/', (req: Request, res: Response) => { 
   success(res, {
    version: '1.0.0',
    docs: '/api-docs',
  }, 'TaskFlow API');
  //res.json({ 
    //project: 'TaskFlow API', 
    //message: 'TaskFlow API - clase 1', 
    //version: '1.0.0', 
    //clase: 1, 
    //description: 'Servidor Express con TypeScript + PostgreSQL', 
    //endpoints: { 
    //  health: 'GET /health', 
    //}, 
  //}); 
}); 
 

// ──────────────────────────────────────────────────── 
// MANEJO DE RUTAS NO ENCONTRADAS (404) 
// ──────────────────────────────────────────────────── 
app.use((req: Request, res: Response) => { 
  error(res, 'Ruta no encontrada', 404);
  //res.status(404).json({ 
   // error: 'Ruta no encontrada', 
   // path: req.path, 
   // method: req.method, 
  //}); 
}); 
 
// ──────────────────────────────────────────────────── 
// INICIAR EL SERVIDOR 
// ──────────────────────────────────────────────────── 
app.listen(PORT, () => { 
  console.log('\n🚀 TaskFlow API iniciada'); 
  console.log(`📡 Puerto: ${PORT}`); 
  console.log(`🔍 Health: http://localhost:${PORT}/health`);
  console.log(`📖 Docs:  http://localhost:${PORT}/api-docs`); 
  console.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}\n`); 
}); 
 
export default app; 