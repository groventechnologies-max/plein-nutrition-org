// Netlify Function — Configura o template de email no Supabase
// Chamada uma única vez para sincronizar o template de confirmação de cadastro

const EMAIL_TEMPLATE = "<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Confirme seu e-mail \u2014 Plein Nutrition</title>\n</head>\n<body style=\"margin:0;padding:0;background:#F5F5F3;font-family:Arial,sans-serif;\">\n\n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"background:#F5F5F3;padding:40px 20px;\">\n  <tr>\n    <td align=\"center\">\n      <table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"max-width:560px;background:#ffffff;border-radius:28px;overflow:hidden;box-shadow:0 4px 32px rgba(28,27,59,0.10);\">\n\n        <!-- HEADER -->\n        <tr>\n          <td style=\"background:#1C1B3B;padding:40px 48px 32px;text-align:center;\">\n            <svg width=\"360\" height=\"120\" viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:0 auto 0;\">\n              <circle cx=\"320\" cy=\"10\" r=\"90\" fill=\"rgba(204,191,247,0.10)\"/>\n              <circle cx=\"340\" cy=\"80\" r=\"60\" fill=\"rgba(96,232,255,0.07)\"/>\n              <circle cx=\"40\" cy=\"100\" r=\"80\" fill=\"rgba(43,217,132,0.06)\"/>\n              <circle cx=\"20\" cy=\"10\" r=\"50\" fill=\"rgba(191,204,42,0.06)\"/>\n            </svg>\n            <div style=\"margin-top:-80px;\">\n              <div style=\"width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#CCBFF7,#60E8FF);display:inline-block;line-height:60px;text-align:center;margin-bottom:14px;\">\n                <span style=\"font-family:Georgia,serif;font-style:italic;font-weight:700;font-size:30px;color:#1C1B3B;\">p</span>\n              </div>\n              <br>\n              <span style=\"font-size:24px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;\">plein</span>\n              <span style=\"font-size:24px;font-weight:300;color:rgba(255,255,255,0.5);letter-spacing:-0.5px;\"> nutrition</span>\n            </div>\n          </td>\n        </tr>\n\n        <!-- FAIXA GRADIENTE -->\n        <tr>\n          <td style=\"background:linear-gradient(180deg,#1C1B3B 0%,#F5F5F3 100%);text-align:center;padding:16px 0 0;\">\n            <div style=\"width:64px;height:4px;border-radius:4px;background:linear-gradient(90deg,#CCBFF7,#60E8FF,#2BD984);margin:0 auto 20px;\"></div>\n          </td>\n        </tr>\n\n        <!-- CONTE\u00daDO -->\n        <tr>\n          <td style=\"padding:8px 48px 24px;\">\n            <p style=\"margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#1C1B3B;opacity:0.4;\">BEM-VINDO(A)</p>\n            <h1 style=\"margin:0 0 20px;font-size:30px;font-weight:700;color:#1C1B3B;letter-spacing:-1px;line-height:1.15;\">\n              Ol&#225;, {{ .Name }}! &#128075;\n            </h1>\n            <div style=\"width:44px;height:4px;border-radius:4px;background:linear-gradient(90deg,#CCBFF7,#60E8FF);margin-bottom:24px;\"></div>\n            <p style=\"margin:0 0 14px;font-size:16px;line-height:1.7;color:#1C1B3B;opacity:0.72;\">\n              Estamos felizes em ter voc&#234; aqui! Seu cadastro na <strong>Plein Nutrition</strong> foi criado com sucesso.\n            </p>\n            <p style=\"margin:0 0 32px;font-size:16px;line-height:1.7;color:#1C1B3B;opacity:0.72;\">\n              Clique no bot&#227;o abaixo para confirmar seu e-mail e acessar sua conta.\n            </p>\n\n            <!-- BOT\u00c3O -->\n            <table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"margin:0 0 28px;\">\n              <tr>\n                <td style=\"background:#1C1B3B;border-radius:100px;\">\n                  <a href=\"{{ .ConfirmationURL }}\"\n                     style=\"display:inline-block;padding:18px 44px;font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:100px;\">\n                    &#9989; Confirmar meu e-mail\n                  </a>\n                </td>\n              </tr>\n            </table>\n\n            <!-- Link alternativo -->\n            <p style=\"margin:0 0 28px;font-size:12px;color:#1C1B3B;opacity:0.4;line-height:1.7;\">\n              Se o bot&#227;o n&#227;o funcionar, copie este link:<br>\n              <a href=\"{{ .ConfirmationURL }}\" style=\"color:#1C1B3B;word-break:break-all;\">{{ .ConfirmationURL }}</a>\n            </p>\n          </td>\n        </tr>\n\n        <!-- BENEF\u00cdCIOS -->\n        <tr>\n          <td style=\"padding:0 48px 32px;\">\n            <table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n              <tr>\n                <td width=\"33%\" style=\"padding-right:6px;\">\n                  <div style=\"background:#CCBFF7;border-radius:14px;padding:16px 10px;text-align:center;\">\n                    <div style=\"font-size:20px;margin-bottom:6px;\">&#10024;</div>\n                    <div style=\"font-size:11px;font-weight:700;color:#1C1B3B;line-height:1.4;\">99% puro</div>\n                  </div>\n                </td>\n                <td width=\"33%\" style=\"padding:0 3px;\">\n                  <div style=\"background:#60E8FF;border-radius:14px;padding:16px 10px;text-align:center;\">\n                    <div style=\"font-size:20px;margin-bottom:6px;\">&#128167;</div>\n                    <div style=\"font-size:11px;font-weight:700;color:#1C1B3B;line-height:1.4;\">Alta solubilidade</div>\n                  </div>\n                </td>\n                <td width=\"33%\" style=\"padding-left:6px;\">\n                  <div style=\"background:#2BD984;border-radius:14px;padding:16px 10px;text-align:center;\">\n                    <div style=\"font-size:20px;margin-bottom:6px;\">&#127807;</div>\n                    <div style=\"font-size:11px;font-weight:700;color:#1C1B3B;line-height:1.4;\">Sem sabor</div>\n                  </div>\n                </td>\n              </tr>\n            </table>\n          </td>\n        </tr>\n\n        <!-- AVISO -->\n        <tr>\n          <td style=\"padding:0 48px 32px;\">\n            <div style=\"background:#F5F5F3;border-radius:14px;padding:14px 18px;border-left:4px solid #CCBFF7;\">\n              <p style=\"margin:0;font-size:13px;color:#1C1B3B;opacity:0.55;line-height:1.6;\">\n                &#128274; Se voc&#234; n&#227;o criou esta conta, ignore este e-mail com seguran&#231;a.\n              </p>\n            </div>\n          </td>\n        </tr>\n\n        <!-- FOOTER -->\n        <tr>\n          <td style=\"background:#1C1B3B;padding:24px 48px;border-radius:0 0 28px 28px;\">\n            <table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n              <tr>\n                <td>\n                  <p style=\"margin:0 0 3px;font-size:14px;font-weight:700;color:#ffffff;\">plein <span style=\"font-weight:300;opacity:0.5;\">nutrition</span></p>\n                  <a href=\"mailto:contato@pleinnutrition.com.br\" style=\"font-size:12px;color:rgba(255,255,255,0.4);text-decoration:none;\">contato@pleinnutrition.com.br</a>\n                </td>\n                <td align=\"right\">\n                  <p style=\"margin:0;font-size:11px;color:rgba(255,255,255,0.25);line-height:1.6;\">&#169; 2025 Plein Nutrition<br>Todos os direitos reservados.</p>\n                </td>\n              </tr>\n            </table>\n          </td>\n        </tr>\n\n      </table>\n\n      <p style=\"margin:20px 0 0;font-size:11px;color:rgba(28,27,59,0.35);text-align:center;\">Suplemento alimentar. Consulte seu m&#233;dico.</p>\n    </td>\n  </tr>\n</table>\n\n</body>\n</html>";

export default async (req) => {
  const SUPABASE_URL         = Netlify.env.get('SUPABASE_URL');
  const SUPABASE_SERVICE_KEY = Netlify.env.get('SUPABASE_SERVICE_KEY');
  const SUPABASE_PROJECT_ID  = 'halsmaiythyllfgtrqsd';

  if (!SUPABASE_SERVICE_KEY) {
    return new Response(JSON.stringify({ erro: 'SUPABASE_SERVICE_KEY não configurada' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }

  // Supabase Management API — atualizar template de email de confirmação
  const resp = await fetch(
    `https://api.supabase.com/v1/projects/${SUPABASE_PROJECT_ID}/config/auth`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      },
      body: JSON.stringify({
        mailer_subjects_confirmation:  'Confirme seu e-mail — Plein Nutrition 🌿',
        mailer_templates_confirmation_content: EMAIL_TEMPLATE,
      }),
    }
  );

  const data = await resp.json();

  if (!resp.ok) {
    return new Response(JSON.stringify({ erro: 'Erro na Management API', detalhe: data }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response(JSON.stringify({ sucesso: true, msg: 'Template configurado com sucesso!' }), {
    status: 200, headers: { 'Content-Type': 'application/json' }
  });
};

export const config = {
  path: '/api/setup-email-template',
};
