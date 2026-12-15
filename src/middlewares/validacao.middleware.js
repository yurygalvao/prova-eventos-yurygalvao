function textoPreenchido(valor) {
  return typeof valor === 'string' && valor.trim() !== '';
}

function inteiroPositivo(valor) {
  return Number.isInteger(valor) && valor > 0;
}

function dataValida(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const data = new Date(valor);
  return !isNaN(data) && data.toISOString().startsWith(valor);
}

function emailValido(valor) {
  return typeof valor === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

export function validarLocal(req, res, next) {
  const { nome, cidade } = req.body;
  const erros = [];
  if (!textoPreenchido(nome)) erros.push('nome é obrigatório');
  if (!textoPreenchido(cidade)) erros.push('cidade é obrigatória');

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}

export function validarEvento(req, res, next) {
  const { titulo, data, vagas, localId } = req.body;
  const erros = [];
  if (!textoPreenchido(titulo)) erros.push('titulo é obrigatório');
  if (!dataValida(data)) erros.push('data é obrigatória, no formato AAAA-MM-DD');
  if (!inteiroPositivo(vagas)) erros.push('vagas deve ser um inteiro maior que zero');
  if (!inteiroPositivo(localId)) erros.push('localId deve ser um inteiro válido');

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}

export function validarParticipante(req, res, next) {
  const { nome, email } = req.body;
  const erros = [];
  if (!textoPreenchido(nome)) erros.push('nome é obrigatório');
  if (!emailValido(email)) erros.push('email deve ser válido');

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}

export function validarInscricao(req, res, next) {
  const { participanteId, eventoId } = req.body;
  const erros = [];
  if (!inteiroPositivo(participanteId)) erros.push('participanteId deve ser um inteiro válido');
  if (!inteiroPositivo(eventoId)) erros.push('eventoId deve ser um inteiro válido');

  if (erros.length > 0) return res.status(400).json({ erros });
  next();
}
