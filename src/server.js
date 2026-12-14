
import { app } from './app.js';
import { prisma } from './lib/prisma.js';

const server = app.listen(process.env.PORT ?? 3000, () => {
  console.log(`API running on http://localhost:${process.env.PORT ?? 3000}`);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  server.close();
});
