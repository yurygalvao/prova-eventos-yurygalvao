import { prisma } from '../config/database.js';

export class EventosRepositoryPrisma {
  async listarTodos() {
    return prisma.evento.findMany({ include: { local: true } });
  }

  async buscarPorId(id) {
    return prisma.evento.findUnique({ where: { id }, include: { local: true } });
  }

  async criar({ titulo, data, vagas, localId }) {
    return prisma.evento.create({
      data: { titulo, data, vagas, localId },
      include: { local: true },
    });
  }
}
