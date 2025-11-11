import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { cedulaSchema } from '../schemas/estudianteSchema';


export const getEstudiante = async (req: Request, res: Response) => {
const parseResult = cedulaSchema.safeParse(req.params.cedula);
//if (!parseResult.success) return res.status(400).json({ error: parseResult.error.message });

if(!parseResult.success){
    const errores = parseResult.error.issues.map(issue =>({
        campo: issue.path.join('.'),
        mensaje: issue.message
    }));
    return res.status(400).json({ errores });
}

const estudiante = await prisma.estudiante.findUnique({
where: { cedula: parseResult.data },
include: { curso: true }
});


if (!estudiante) return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
res.json({
id: estudiante.id,
cedula: estudiante.cedula,
nombre: estudiante.nombre,
curso: estudiante.curso ? { id: estudiante.curso.id, nombre: estudiante.curso.nombre } : null
});
};