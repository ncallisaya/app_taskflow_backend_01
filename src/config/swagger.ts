import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'TaskFlow API',
      version: '1.0.0',
      description: 'API de gestión de tareas con Express + TypeScript + PostgreSQL',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        UserPublic: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID del usuario' },
            name: { type: 'string', description: 'Nombre del usuario' },
            email: { type: 'string', format: 'email', description: 'Correo electrónico' },
            createdAt: { type: 'string', format: 'date-time', description: 'Fecha de creación' },
            //updatedAt: { type: 'string', format: 'date-time', description: 'Fecha de actualización' },
          },
        },
        CreateUserDto: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', description: 'Nombre del usuario' },
            email: { type: 'string', format: 'email', description: 'Correo electrónico' },
            password: { type: 'string', format: 'password', description: 'Contraseña' },
          },
        },
        UpdateUserDto: {
          type: 'object',
          properties: {
            name: { type: 'string', description: 'Nombre del usuario' },
            email: { type: 'string', format: 'email', description: 'Correo electrónico' },
          },
        },
        ProjectPublic: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID del proyecto' },
            name: { type: 'string', description: 'Nombre del proyecto' },
            description: { type: 'string', description: 'Descripción del proyecto' },
            ownerId: { type: 'string', description: 'ID del propietario' },
            createdAt: { type: 'string', format: 'date-time', description: 'Fecha de creación' },
            updatedAt: { type: 'string', format: 'date-time', description: 'Fecha de actualización' },
          },
        },
        CreateProjectDto: {
          type: 'object',
          required: ['name', 'description', 'ownerId'],
          properties: {
            name: { type: 'string', description: 'Nombre del proyecto' },
            description: { type: 'string', description: 'Descripción del proyecto' },
            ownerId: { type: 'string', description: 'ID del propietario' },
          },
        },
        UpdateProjectDto: {
          type: 'object',
          properties: {
            name: { type: 'string', description: 'Nombre del proyecto' },
            description: { type: 'string', description: 'Descripción del proyecto' },
          },
        },
        RegisterDto: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', description: 'Nombre del usuario' },
            email: { type: 'string', format: 'email', description: 'Correo electrónico' },
            password: { type: 'string', format: 'password', description: 'Contraseña (mín. 6 caracteres)' },
          },
        },
        LoginDto: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', description: 'Correo electrónico' },
            password: { type: 'string', format: 'password', description: 'Contraseña' },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            token: { type: 'string', description: 'JWT token de autenticación' },
            user: {
              type: 'object',
              properties: {
                id: { type: 'string', description: 'ID del usuario' },
                name: { type: 'string', description: 'Nombre del usuario' },
                email: { type: 'string', format: 'email', description: 'Correo electrónico' },
              },
            },
          },
        },
        TaskPublic: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID de la tarea' },
            title: { type: 'string', description: 'Título de la tarea' },
            description: { type: 'string', description: 'Descripción de la tarea', nullable: true },
            status: { type: 'string', enum: ['TODO', 'IN_PROGRESS', 'DONE', 'CANCELLED'], description: 'Estado de la tarea' },
            projectId: { type: 'string', description: 'ID del proyecto al que pertenece' },
            assignedTo: { type: 'string', description: 'ID del usuario asignado', nullable: true },
            createdAt: { type: 'string', format: 'date-time', description: 'Fecha de creación' },
          },
        },
        CreateTaskDto: {
          type: 'object',
          required: ['title', 'projectId'],
          properties: {
            title: { type: 'string', description: 'Título de la tarea' },
            description: { type: 'string', description: 'Descripción de la tarea' },
            status: { type: 'string', enum: ['TODO', 'IN_PROGRESS', 'DONE', 'CANCELLED'], description: 'Estado inicial (por defecto TODO)' },
            projectId: { type: 'string', description: 'ID del proyecto' },
            assignedTo: { type: 'string', description: 'ID del usuario asignado' },
          },
        },
        UpdateTaskDto: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Título de la tarea' },
            description: { type: 'string', description: 'Descripción de la tarea' },
            status: { type: 'string', enum: ['TODO', 'IN_PROGRESS', 'DONE', 'CANCELLED'], description: 'Nuevo estado' },
            assignedTo: { type: 'string', description: 'ID del usuario asignado', nullable: true },
          },
        },
        CommentPublic: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID del comentario' },
            content: { type: 'string', description: 'Contenido del comentario' },
            taskId: { type: 'string', description: 'ID de la tarea asociada' },
            userId: { type: 'string', description: 'ID del autor' },
            createdAt: { type: 'string', format: 'date-time', description: 'Fecha de creación' },
          },
        },
        CreateCommentDto: {
          type: 'object',
          required: ['content', 'taskId'],
          properties: {
            content: { type: 'string', description: 'Contenido del comentario' },
            taskId: { type: 'string', description: 'ID de la tarea' },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
