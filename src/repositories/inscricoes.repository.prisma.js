import { prisma } from '../config/database.js';

export class InscricoesRepositoryPrisma {
  async buscarPorParticipanteEvento(participanteId, eventoId) {
    return prisma.inscricao.findFirst({ where: { participanteId, eventoId } });
  }

  async contarPorEvento(eventoId) {
    return prisma.inscricao.count({ where: { eventoId } });
  }

  async listarPorEvento(eventoId) {
    return prisma.inscricao.findMany({
      where: { eventoId },
      include: { participante: true },
    });
  }

  async criar({ participanteId, eventoId }) {
    return prisma.inscricao.create({ data: { participanteId, eventoId } });
  }
}
