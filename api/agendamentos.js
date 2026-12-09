import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);
const STATUS = ['agendado', 'em_atendimento', 'concluido'];
const SERVICOS = ['Banho', 'Tosa', 'Banho e tosa', 'Consulta veterinária', 'Vacina'];

let pronto;
const prepararTabela = () =>
  (pronto ??= sql`
    CREATE TABLE IF NOT EXISTS agendamentos (
      id        SERIAL PRIMARY KEY,
      pet       TEXT NOT NULL,
      tutor     TEXT NOT NULL,
      servico   TEXT NOT NULL,
      data_hora TIMESTAMPTZ NOT NULL,
      status    TEXT NOT NULL DEFAULT 'agendado',
      criado_em TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);

export default async function handler(req, res) {
  try {
    await prepararTabela();
    const id = Number(req.query.id);

    if (req.method === 'GET') {
      const lista = await sql`SELECT * FROM agendamentos ORDER BY data_hora ASC`;
      return res.status(200).json(lista);
    }

    if (req.method === 'POST') {
      const { pet, tutor, servico, data_hora } = req.body ?? {};
      if (!pet?.trim() || !tutor?.trim())
        return res.status(400).json({ erro: 'Informe o nome do pet e do tutor.' });
      if (!SERVICOS.includes(servico))
        return res.status(400).json({ erro: 'Serviço inválido.' });
      if (!data_hora || Number.isNaN(Date.parse(data_hora)))
        return res.status(400).json({ erro: 'Informe uma data e hora válidas.' });
      const [novo] = await sql`
        INSERT INTO agendamentos (pet, tutor, servico, data_hora)
        VALUES (${pet.trim()}, ${tutor.trim()}, ${servico}, ${data_hora})
        RETURNING *`;
      return res.status(201).json(novo);
    }

    if (req.method === 'PATCH') {
      const { status } = req.body ?? {};
      if (!id || !STATUS.includes(status))
        return res.status(400).json({ erro: 'Envie ?id= e um status válido.' });
      const [item] = await sql`
        UPDATE agendamentos SET status = ${status} WHERE id = ${id} RETURNING *`;
      return item
        ? res.status(200).json(item)
        : res.status(404).json({ erro: 'Agendamento não encontrado.' });
    }

    if (req.method === 'DELETE') {
      if (!id) return res.status(400).json({ erro: 'Envie ?id=.' });
      await sql`DELETE FROM agendamentos WHERE id = ${id}`;
      return res.status(204).end();
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ erro: 'Método não permitido.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ erro: 'Erro interno no servidor.' });
  }
}
