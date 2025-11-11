import { PrismaClient } from '@prisma/client';

// Crear una única instancia global de PrismaClient
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'], // Opcional: logs útiles en desarrollo
});

// Cerrar conexión correctamente al finalizar el proceso
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

export default prisma;