import { AppError } from '../utils/appError.js';

export class InscricoesService {
  constructor(repo, participantesRepo, eventosRepo) {
    this.repo = repo; this.participantesRepo = participantesRepo; this.eventosRepo = eventosRepo;
  }

  async inscrever({ participanteId, eventoId }) {
    const participante = await this.participantesRepo.buscarPorId(participanteId);
    if (!participante) throw new AppError('participante inexistente', 404);

    const evento = await this.eventosRepo.buscarPorId(eventoId);
    if (!evento) throw new AppError('evento inexistente', 404);

    const existente = await this.repo.buscarPorParticipanteEvento(participanteId, eventoId);
    if (existente) throw new AppError('participante já inscrito neste evento', 409);

    const total = await this.repo.contarPorEvento(eventoId);
    if (total >= evento.vagas) throw new AppError('evento sem vagas', 422);

    return this.repo.criar({ participanteId, eventoId });
  }

  async listarPorEvento(eventoId) {
    if (!Number.isInteger(eventoId)) throw new AppError('id do evento inválido', 400);

    const evento = await this.eventosRepo.buscarPorId(eventoId);
    if (!evento) throw new AppError('evento inexistente', 404);

    const inscricoes = await this.repo.listarPorEvento(eventoId);
    return inscricoes.map((inscricao) => inscricao.participante);
  }
}
