import express from 'express';
import { getEstudiante } from '../controllers/estudianteController';
import { getMateriasPorCedula } from '../controllers/materiaController';
import { getHorariosPorMateria } from '../controllers/horarioController';
import { crearTutoria } from '../controllers/tutoriaController';


export const estudianteRouter = express.Router();
estudianteRouter.get('/:cedula', getEstudiante);


export const materiaRouter = express.Router();
materiaRouter.get('/:cedula', getMateriasPorCedula);


export const horarioRouter = express.Router();
horarioRouter.get('/:materiaId', getHorariosPorMateria);


export const tutoriaRouter = express.Router();
tutoriaRouter.post('/', crearTutoria);