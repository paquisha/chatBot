import { z } from 'zod';
export const horarioIdSchema = z.number().int().positive('El ID de horario debe ser un número positivo');