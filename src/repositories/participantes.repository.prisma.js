import { prisma } from '../config/database.js';

export class ParticipantesRepositoryPrisma {
  async buscarPorId(id) {
    return prisma.participante.findUnique({ where: { id } });
  }

  async buscarPorEmail(email) {
    return prisma.participante.findUnique({ where: { email } });
  }

  async criar({ nome, email }) {
    return prisma.participante.create({ data: { nome, email } });
  }
}
