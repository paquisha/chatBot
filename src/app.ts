import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import { estudianteRouter, materiaRouter, horarioRouter, tutoriaRouter } from './routes/routers';


dotenv.config();
const app = express();
app.use(express.json());


// Rutas
app.use('/estudiantes', estudianteRouter);
app.use('/materias', materiaRouter);
app.use('/horarios', horarioRouter);
app.use('/tutorias', tutoriaRouter);


// Middleware de errores
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
console.error(err);
res.status(500).json({ mensaje: 'Error interno del servidor', detalle: err.message || err });
});


// Iniciar servidor
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(PORT, () => console.log(`Servidor iniciado en http://localhost:${PORT}`));