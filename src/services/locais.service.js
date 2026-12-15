export class LocaisService {
  constructor(repo) { this.repo = repo; }

  async listar() {
    return this.repo.listarTodos();
  }

  async criar(dados) {
    return this.repo.criar(dados);
  }
}
