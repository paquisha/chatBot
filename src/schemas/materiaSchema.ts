import { z } from 'zod';
export const materiaIdSchema = z.number().int().positive('El ID de materia debe ser un número positivo');