interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results?: T[] }>;
  run(): Promise<unknown>;
}

interface Env {
  DB?: {
    prepare(query: string): D1PreparedStatement;
  };
  TURNSTILE_SECRET_KEY?: string;
}

export const onRequestGet = async (context: { request: Request; env: Env }) => {
  if (!context.env.DB) {
    return Response.json({ items: [], total: 0, error: "DB binding not configured" }, { status: 503 });
  }

  const url = new URL(context.request.url);
  const limit = Math.min(20, Math.max(1, Number(url.searchParams.get("limit")) || 10));
  const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
  const offset = (page - 1) * limit;

  try {
    const countRow = await context.env.DB.prepare(
      "SELECT COUNT(*) AS total FROM guestbook WHERE status = 'approved'"
    ).first<{ total: number }>();

    const total = countRow?.total ?? 0;
    const rows = await context.env.DB.prepare(
      "SELECT id, apelido, mensagem, jogo_favorito, created_at FROM guestbook WHERE status = 'approved' ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?"
    )
      .bind(limit, offset)
      .all();

    return Response.json({
      items: rows.results ?? [],
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit))
    });
  } catch {
    return Response.json({ items: [], total: 0, error: "Failed to load guestbook" }, { status: 500 });
  }
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  if (!context.env.DB) {
    return Response.json({ error: "Banco de dados não configurado." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await context.request.json();
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const apelido = String(body.apelido ?? "").trim();
  const mensagem = String(body.mensagem ?? "").trim();
  const jogoFavorito = String(body.jogoFavorito ?? "").trim();
  const turnstileToken = String(body.turnstileToken ?? "").trim();

  if (apelido.length < 2 || apelido.length > 40) {
    return Response.json({ error: "O apelido deve ter entre 2 e 40 caracteres." }, { status: 400 });
  }
  if (mensagem.length < 3 || mensagem.length > 400) {
    return Response.json({ error: "A mensagem deve ter entre 3 e 400 caracteres." }, { status: 400 });
  }
  if (jogoFavorito.length > 60) {
    return Response.json({ error: "O jogo favorito deve ter no máximo 60 caracteres." }, { status: 400 });
  }

  if (context.env.TURNSTILE_SECRET_KEY) {
    if (!turnstileToken) {
      return Response.json({ error: "Complete a verificação anti-robô." }, { status: 400 });
    }

    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: context.env.TURNSTILE_SECRET_KEY,
        response: turnstileToken
      })
    });
    const verifyData = (await verifyRes.json()) as { success?: boolean };
    if (!verifyData.success) {
      return Response.json({ error: "Falha na verificação anti-robô. Tente novamente." }, { status: 400 });
    }
  }

  try {
    await context.env.DB.prepare(
      "INSERT INTO guestbook (apelido, mensagem, jogo_favorito, status) VALUES (?, ?, ?, 'pending')"
    )
      .bind(apelido, mensagem, jogoFavorito || null)
      .run();

    return Response.json(
      {
        ok: true,
        message: "Mensagem enviada! Ela será avaliada e aprovada em breve."
      },
      { status: 201 }
    );
  } catch {
    return Response.json({ error: "Não foi possível salvar sua mensagem." }, { status: 500 });
  }
};
