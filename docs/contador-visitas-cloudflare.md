# Como ativar o Contador de Visitas no Cloudflare

O código do contador já está pronto no repositório (`functions/api/visitas.ts`, `migrations/0001_create_visitas.sql` e `src/components/VisitCounter.astro`). Para ele funcionar em produção no Cloudflare Pages, siga os passos abaixo:

## 1. Criar o banco D1 no painel da Cloudflare
1. Acesse o painel da Cloudflare e vá em **Storage & Databases** → **D1 SQL Database**.
2. Clique em **Create** e dê um nome ao banco (ex: `nerdgeral-db`).

## 2. Criar a tabela `visitas`
1. Dentro do banco criado (`nerdgeral-db`), abra a aba **Console**.
2. Cole e execute o conteúdo de `migrations/0001_create_visitas.sql`:

```sql
CREATE TABLE IF NOT EXISTS visitas (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  total INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO visitas (id, total) VALUES (1, 0);
```

## 3. Conectar (Bind) o D1 ao projeto Cloudflare Pages
1. Vá em **Workers & Pages** e abra o projeto **nerdgeral**.
2. Acesse **Settings** → **Functions** (ou **Bindings**).
3. Clique em **Add** → **D1 database**.
4. Preencha exatamente:
   - **Variable name:** `DB`
   - **D1 database:** selecione `nerdgeral-db`
5. Salve e faça um novo deploy (ou aguarde o próximo push na branch `main`).

## 4. Como testar
- Após o deploy, acesse qualquer página do site: o painel **Contador de visitas** fará `POST /api/visitas` e exibirá o número incrementado.
- Se quiser testar apenas a leitura no navegador, acesse `https://nerdgeral.pages.dev/api/visitas` (deve retornar `{"total": ...}`).
