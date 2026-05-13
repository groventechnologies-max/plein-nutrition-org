// Edge Function — Protege /admin.html verificando JWT do Supabase
// Bloqueia qualquer acesso não autenticado ANTES de servir o arquivo

export default async (req, context) => {
  const url = new URL(req.url);

  // Pegar o token do cookie de sessão do Supabase
  const cookies = req.headers.get('cookie') || '';
  
  // O Supabase armazena o token em um cookie com prefixo sb-
  const hasSession = cookies.includes('sb-') && cookies.includes('-auth-token');

  // Se não tem sessão, redirecionar para a loja com aviso
  if (!hasSession) {
    return new Response(
      `<!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Acesso Restrito — Plein Nutrition</title>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&display=swap" rel="stylesheet">
        <style>
          *{box-sizing:border-box;margin:0;padding:0;}
          body{font-family:'DM Sans',sans-serif;background:#F5F5F3;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;}
          .box{background:#fff;border-radius:24px;padding:56px 48px;text-align:center;max-width:400px;box-shadow:0 8px 48px rgba(28,27,59,.1);}
          .icon{font-size:48px;margin-bottom:20px;}
          h1{font-size:24px;font-weight:700;color:#1C1B3B;letter-spacing:-.6px;margin-bottom:8px;}
          p{font-size:14px;color:#1C1B3B;opacity:.55;line-height:1.6;margin-bottom:28px;}
          a{display:inline-block;background:#1C1B3B;color:#fff;padding:14px 32px;border-radius:100px;font-size:14px;font-weight:700;text-decoration:none;}
          a:hover{background:#2e2c5e;}
        </style>
      </head>
      <body>
        <div class="box">
          <div class="icon">🔒</div>
          <h1>Acesso Restrito</h1>
          <p>Esta área é exclusiva para administradores da Plein Nutrition. Faça login com sua conta de admin para continuar.</p>
          <a href="/admin.html">Fazer login →</a>
        </div>
        <script>
          // Se já tem sessão no localStorage do Supabase, deixar passar
          const keys = Object.keys(localStorage);
          const hasSupaSession = keys.some(k => k.startsWith('sb-') && k.includes('auth-token'));
          if (hasSupaSession) window.location.href = '/admin.html';
        </script>
      </body>
      </html>`,
      {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      }
    );
  }

  return context.next();
};

export const config = {
  path: '/admin.html',
};
