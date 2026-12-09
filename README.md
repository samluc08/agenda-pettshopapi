# Agenda Pet

Agenda de atendimentos de um pet shop (banho, tosa, consulta veterinária e vacina).

- **Frontend** responsivo em HTML/CSS/JS puro (`public/index.html`)
- **API própria em Node.js** como Vercel Functions (`api/agendamentos.js`)
- **Banco PostgreSQL no Neon** (a tabela `agendamentos` é criada no primeiro acesso)
- **Deploy na Vercel** com HTTPS automático

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/agendamentos` | Lista os atendimentos por data |
| POST | `/api/agendamentos` | Cria `{ pet, tutor, servico, data_hora }` |
| PATCH | `/api/agendamentos?id=1` | Atualiza `{ status }` (`agendado`, `em_atendimento`, `concluido`) |
| DELETE | `/api/agendamentos?id=1` | Cancela o atendimento |

## Como publicar

1. **Neon:** crie um projeto em https://neon.tech e copie a connection string (`postgresql://...`).
2. **GitHub:** envie esta pasta para um repositório:
   ```bash
   git init && git add . && git commit -m "Agenda Pet"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/agenda-pet.git
   git push -u origin main
   ```
3. **Vercel:** em https://vercel.com/new importe o repositório, adicione a variável
   `DATABASE_URL` (connection string do Neon) e clique em **Deploy**.
4. Acesse `https://SEU-PROJETO.vercel.app`.

## Rodar localmente (opcional)

```bash
npm install
npm i -g vercel
echo "DATABASE_URL=postgresql://..." > .env
vercel dev
```
