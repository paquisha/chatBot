import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { cedulaSchema } from '../schemas/estudianteSchema';


export const getMateriasPorCedula = async (req: Request, res: Response) => {
const parseResult = cedulaSchema.safeParse(req.params.cedula);
//if (!parseResult.success) return res.status(400).json({ error: parseResult.error.message });

if(!parseResult.success){
    const errores = parseResult.error.issues.map(issue =>({
        campo: issue.path.join('.'),
        mensaje: issue.message
    }));
    return res.status(400).json({ errores });
}

const estudiante = await prisma.estudiante.findUnique({ where: { cedula: parseResult.data } });
if (!estudiante) return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
if (!estudiante.cursoId) return res.status(404).json({ mensaje: 'El estudiante no está asociado a ningún curso' });


const curso = await prisma.curso.findUnique({
where: { id: estudiante.cursoId },
include: { materias: { include: { materia: true } } }
});
if (!curso) return res.status(404).json({ mensaje: 'Curso no encontrado' });


const materias = curso.materias.map((cm: { materia: { id: any; nombre: any; }; }) => ({ id: cm.materia.id, nombre: cm.materia.nombre }));
res.json(materias);
};