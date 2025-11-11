import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { materiaIdSchema } from '../schemas/materiaSchema';


export const getHorariosPorMateria = async (req: Request, res: Response) => {
const materiaIdNum = Number(req.params.materiaId);
const parseResult = materiaIdSchema.safeParse(materiaIdNum);
//if (!parseResult.success) return res.status(400).json({ error: parseResult.error.message });

if(!parseResult.success){
    const errores = parseResult.error.issues.map(issue =>({
        campo: issue.path.join('.'),
        mensaje: issue.message
    }));
    return res.status(400).json({ errores });
}

const tutores = await prisma.tutor.findMany({
where: { materiaId: parseResult.data },
include: { horarios: { where: { disponible: true } } }
});


const resultados = tutores.flatMap((tutor: { horarios: { id: any; diaSemana: any; horaInicio: any; horaFin: any; }[]; id: any; nombre: any; }) =>
tutor.horarios.map((h: { id: any; diaSemana: any; horaInicio: any; horaFin: any; }) => ({
horarioId: h.id,
tutorId: tutor.id,
tutorNombre: tutor.nombre,
dia: h.diaSemana,
horaInicio: h.horaInicio,
horaFin: h.horaFin
}))
);
res.json(resultados);
};