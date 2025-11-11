import { z } from 'zod';
export const cedulaSchema = z.string().min(5, 'La cédula debe tener al menos 5 caracteres');