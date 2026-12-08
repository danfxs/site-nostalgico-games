# Como ativar o Livro de Visitas no Cloudflare

O código do livro de visitas já está pronto (`functions/api/livro-de-visitas.ts`, `migrations/0002_create_guestbook.sql`, `src/components/GuestbookSection.astro` e `src/pages/livro-de-visitas.astro`).

## 1. Criar a tabela `guestbook` no D1
1. No painel da Cloudflare, abra seu banco D1 (`nerdgeral-db`) → **Console**.
2. Execute o conteúdo de `migrations/0002_create_guestbook.sql`:

```sql
CREATE TABLE IF NOT EXISTS guestbook (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  apelido TEXT NOT NULL,
  mensagem TEXT NOT NULL,
  jogo_favorito TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_guestbook_status_created
  ON guestbook (status, created_at DESC);
```

*(O binding `DB` do Cloudflare Pages é o mesmo configurado para o contador de visitas.)*

## 2. Configurar o Cloudflare Turnstile (anti-robô)
1. No painel da Cloudflare, acesse **Turnstile** → **Add widget**.
2. Informe o domínio `nerdgeral.pages.dev` e escolha o modo **Managed**.
3. Copie a **Site Key** e a **Secret Key**.
4. No projeto Cloudflare Pages (**Settings** → **Environment variables**):
   - Adicione `PUBLIC_TURNSTILE_SITE_KEY` = sua Site Key (para **Production** e **Preview**).
   - Adicione `TURNSTILE_SECRET_KEY` = sua Secret Key (como **Secret**).
5. Faça um novo deploy para que `PUBLIC_TURNSTILE_SITE_KEY` entre no build.

## 3. Como aprovar ou reprovar mensagens pelo painel
Toda mensagem enviada entra com `status = 'pending'` e **não aparece no site** até ser aprovada:

1. Abra o banco D1 (`nerdgeral-db`) → **Console**.
2. Para listar as pendentes:
   ```sql
   SELECT id, apelido, mensagem, jogo_favorito, created_at
   FROM guestbook
   WHERE status = 'pending'
   ORDER BY id DESC;
   ```
3. Para **aprovar** uma mensagem (troque `1` pelo `id`):
   ```sql
   UPDATE guestbook SET status = 'approved' WHERE id = 1;
   ```
4. Para **reprovar**:
   ```sql
   UPDATE guestbook SET status = 'rejected' WHERE id = 1;
   ```
