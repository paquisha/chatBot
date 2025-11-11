import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { crearTutoriaSchema } from '../schemas/tutoriaSchema';


export const crearTutoria = async (req: Request, res: Response) => {
const parseResult = crearTutoriaSchema.safeParse(req.body);
//if (!parseResult.success) return res.status(400).json({ error: parseResult.error.message });

if(!parseResult.success){
    const errores = parseResult.error.issues.map(issue =>({
        campo: issue.path.join('.'),
        mensaje: issue.message
    }));
    return res.status(400).json({ errores });
}

const { cedula, materiaId, horarioId } = parseResult.data;
const estudiante = await prisma.estudiante.findUnique({ where: { cedula } });
if (!estudiante) return res.status(404).json({ mensaje: 'Estudiante no encontrado' });


const horario = await prisma.horario.findUnique({ where: { id: horarioId } });
if (!horario) return res.status(404).json({ mensaje: 'Horario no encontrado' });
if (!horario.disponible) return res.status(409).json({ mensaje: 'Horario no disponible' });


const tutor = await prisma.tutor.findUnique({ where: { id: horario.tutorId } });
if (!tutor) return res.status(404).json({ mensaje: 'Tutor no encontrado' });
if (tutor.materiaId && tutor.materiaId !== materiaId) {
return res.status(400).json({ mensaje: 'El tutor no imparte la materia solicitada' });
}


const [tutoria] = await prisma.$transaction([
prisma.tutoria.create({
data: {
estudianteId: estudiante.id,
tutorId: tutor.id,
materiaId,
horarioId
}
}),
prisma.horario.update({ where: { id: horario.id }, data: { disponible: false } })
]);


res.status(201).json({ mensaje: 'Tutoría creada con éxito', tutoriaId: tutoria.id });
};