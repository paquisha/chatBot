import express from 'express';
import { getEstudiante } from '../controllers/estudianteController';

export const estudianteRouter = express.Router();
estudianteRouter.get('/:cedula', getEstudiante);