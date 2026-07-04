import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { RegisterDto, LoginDto } from '../types/auth.types';
import { success, error } from '../utils/api-response';

export const authController = {

    async register(req: Request, res: Response): Promise<void> {
        try {
            const result = await authService.register(req.body as RegisterDto);
            success(res,result, 'Operacion exitosa', 201);
            //res.status(201).json(result);

        } catch (e: any) {
            error(res, e?.message ?? 'Error al registrar', e?.status ?? 500);
            //res.status(e?.status ?? 500).json({ error: e?.message ?? 'Error al registrar' }); 
    } 
  }, 
 
  async login(req: Request, res: Response): Promise<void> {
            try {
                const result = await authService.login(req.body as LoginDto);
                success(res, result);
                // res.json(result);
            } catch(e: any) {
                error(res, e?.message ?? 'Error al iniciar sesión', e?.status ?? 500);
                //res.status(e?.status ?? 500).json({ error: e?.message ?? 'Error al iniciar sesión' }); 
    } 
  },

            // req.user fue adjuntado por el authMiddleware 
            async me(req: Request, res: Response): Promise<void> {
   try { 
    success(res, { data: req.user });
    } catch (e: any) {
      error(res, 'Error al obtener el usuario', 500);
    }               
            },
        }; 