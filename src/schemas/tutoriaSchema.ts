import { z } from 'zod';
import { cedulaSchema } from './estudianteSchema';
import { materiaIdSchema } from './materiaSchema';
import { horarioIdSchema } from './horarioSchema';


export const crearTutoriaSchema = z.object({
cedula: cedulaSchema,
materiaId: materiaIdSchema,
horarioId: horarioIdSchema
});