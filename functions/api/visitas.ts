interface Env {
  DB?: {
    prepare(query: string): {
      first<T = unknown>(): Promise<T | null>;
      run(): Promise<unknown>;
    };
  };
}

export const onRequestGet = async (context: { env: Env }) => {
  if (!context.env.DB) {
    return Response.json({ total: null, error: "DB binding not configured" }, { status: 503 });
  }

  try {
    const row = await context.env.DB.prepare("SELECT total FROM visitas WHERE id = 1").first<{ total: number }>();
    return Response.json({ total: row?.total ?? 0 });
  } catch {
    return Response.json({ total: null, error: "Failed to read counter" }, { status: 500 });
  }
};

export const onRequestPost = async (context: { env: Env }) => {
  if (!context.env.DB) {
    return Response.json({ total: null, error: "DB binding not configured" }, { status: 503 });
  }

  try {
    await context.env.DB.prepare(
      "INSERT INTO visitas (id, total) VALUES (1, 1) ON CONFLICT(id) DO UPDATE SET total = total + 1"
    ).run();

    const row = await context.env.DB.prepare("SELECT total FROM visitas WHERE id = 1").first<{ total: number }>();
    return Response.json({ total: row?.total ?? 1 });
  } catch {
    return Response.json({ total: null, error: "Failed to increment counter" }, { status: 500 });
  }
};
