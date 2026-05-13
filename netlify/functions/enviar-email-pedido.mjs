export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ erro: 'Método não permitido' }), { status: 405 });
  }

  let body;
  try { body = await req.json(); } 
  catch { return new Response(JSON.stringify({ erro: 'Body inválido' }), { status: 400 }); }

  const RESEND_API_KEY = Netlify.env.get('RESEND_API_KEY');

  if (!RESEND_API_KEY) {
    return new Response(JSON.stringify({ erro: 'RESEND_API_KEY não configurada' }), { status: 500 });
  }

  const { nome, email, pedido_id, data, quantidade, pagamento, total, endereco, cep, estado } = body;

  if (!email || !nome || !pedido_id) {
    return new Response(JSON.stringify({ erro: 'nome, email e pedido_id são obrigatórios' }), { status: 400 });
  }

  const PAY_LABELS = {
    pix: 'PIX',
    credit_card: 'Cartão de Crédito',
    debit_card: 'Cartão de Débito',
    boleto: 'Boleto',
  };

  const dataFormatada = data
    ? new Date(data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
    : new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  const totalFormatado = total
    ? 'R$ ' + parseFloat(total).toFixed(2).replace('.', ',')
    : '—';

  const htmlBody = "<!DOCTYPE html><html lang=\"pt-BR\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Pedido Confirmado</title></head><body style=\"margin:0;padding:0;background:#F5F5F3;font-family:Arial,sans-serif;\"><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"background:#F5F5F3;padding:40px 20px;\">  <tr><td align=\"center\"><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"max-width:560px;background:#ffffff;border-radius:28px;overflow:hidden;box-shadow:0 4px 32px rgba(28,27,59,0.10);\">  <!-- HEADER -->  <tr><td style=\"background:#1C1B3B;padding:40px 48px 28px;text-align:center;\"><svg width=\"360\" height=\"90\" viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:0 auto;\">  <circle cx=\"320\" cy=\"10\" r=\"90\" fill=\"rgba(204,191,247,0.10)\"/>  <circle cx=\"40\" cy=\"70\" r=\"80\" fill=\"rgba(43,217,132,0.06)\"/>  <circle cx=\"20\" cy=\"5\" r=\"50\" fill=\"rgba(191,204,42,0.06)\"/></svg><div style=\"margin-top:-55px;\">  <div style=\"width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#CCBFF7,#60E8FF);display:inline-block;line-height:56px;text-align:center;margin-bottom:10px;\"><span style=\"font-family:Georgia,serif;font-style:italic;font-weight:700;font-size:28px;color:#1C1B3B;\">p</span>  </div><br>  <span style=\"font-size:22px;font-weight:700;color:#ffffff;\">plein</span>  <span style=\"font-size:22px;font-weight:300;color:rgba(255,255,255,0.5);\"> nutrition</span></div>  </td></tr>  <!-- BADGE DE SUCESSO -->  <tr><td style=\"background:linear-gradient(180deg,#1C1B3B 0%,#F5F5F3 100%);text-align:center;padding:20px 0 0;\"><div style=\"display:inline-block;background:#2BD984;border-radius:100px;padding:10px 24px;margin-bottom:8px;\">  <span style=\"font-size:13px;font-weight:700;color:#1C1B3B;letter-spacing:0.06em;text-transform:uppercase;\">&#10003; Pedido Confirmado</span></div>  </td></tr>  <!-- CONTE\u00daDO -->  <tr><td style=\"padding:16px 48px 28px;\"><p style=\"margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#1C1B3B;opacity:0.4;\">OL&#193;</p><h1 style=\"margin:0 0 6px;font-size:28px;font-weight:700;color:#1C1B3B;letter-spacing:-1px;line-height:1.2;\">{{NOME}},</h1><div style=\"width:44px;height:4px;border-radius:4px;background:linear-gradient(90deg,#CCBFF7,#60E8FF,#2BD984);margin-bottom:20px;\"></div><p style=\"margin:0 0 24px;font-size:16px;line-height:1.7;color:#1C1B3B;opacity:0.72;\">  Recebemos seu pedido com sucesso e ele j&#225; est&#225; sendo processado! Em breve entraremos em contato para confirmar o envio.</p>  </td></tr>  <!-- DETALHES DO PEDIDO -->  <tr><td style=\"padding:0 48px 28px;\"><div style=\"background:#F5F5F3;border-radius:18px;padding:24px 28px;\">  <p style=\"margin:0 0 16px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#1C1B3B;opacity:0.45;\">Detalhes do Pedido</p>  <table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr>  <td style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;color:#1C1B3B;opacity:0.5;\">Pedido</span>  </td>  <td align=\"right\" style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;font-weight:700;color:#1C1B3B;\">#{{PEDIDO_ID}}</span>  </td></tr><tr>  <td style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;color:#1C1B3B;opacity:0.5;\">Data</span>  </td>  <td align=\"right\" style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;font-weight:700;color:#1C1B3B;\">{{DATA}}</span>  </td></tr><tr>  <td style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;color:#1C1B3B;opacity:0.5;\">Produto</span>  </td>  <td align=\"right\" style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;font-weight:700;color:#1C1B3B;\">Plein 99 &#x2014; 150g x{{QTDE}}</span>  </td></tr><tr>  <td style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;color:#1C1B3B;opacity:0.5;\">Pagamento</span>  </td>  <td align=\"right\" style=\"padding:8px 0;border-bottom:1px solid #DEDEDE;\"><span style=\"font-size:13px;font-weight:700;color:#1C1B3B;\">{{PAGAMENTO}}</span>  </td></tr><tr>  <td style=\"padding:12px 0 0;\"><span style=\"font-size:15px;font-weight:700;color:#1C1B3B;\">Total</span>  </td>  <td align=\"right\" style=\"padding:12px 0 0;\"><span style=\"font-size:20px;font-weight:700;color:#1C1B3B;letter-spacing:-0.5px;\">{{TOTAL}}</span>  </td></tr>  </table></div>  </td></tr>  <!-- ENDERE\u00c7O -->  <tr><td style=\"padding:0 48px 28px;\"><div style=\"background:#F5F5F3;border-radius:18px;padding:20px 28px;\">  <p style=\"margin:0 0 8px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#1C1B3B;opacity:0.45;\">&#128205; Entrega para</p>  <p style=\"margin:0;font-size:14px;color:#1C1B3B;opacity:0.7;line-height:1.6;\">{{ENDERECO}}<br>CEP {{CEP}} &mdash; {{ESTADO}}</p></div>  </td></tr>  <!-- MENSAGEM FRETE -->  <tr><td style=\"padding:0 48px 28px;\"><div style=\"background:#F5F5F3;border-radius:14px;padding:14px 20px;border-left:4px solid #BFCC2A;\">  <p style=\"margin:0;font-size:13px;color:#1C1B3B;opacity:0.65;line-height:1.6;\">&#128666; O frete ser&#225; calculado e informado por e-mail antes do envio. Voc&#234; receber&#225; um novo e-mail com o c&#243;digo de rastreio assim que o pedido for despachado.  </p></div>  </td></tr>  <!-- D\u00daVIDAS -->  <tr><td style=\"padding:0 48px 32px;text-align:center;\"><p style=\"margin:0 0 12px;font-size:14px;color:#1C1B3B;opacity:0.55;line-height:1.6;\">D&#250;vidas? Estamos aqui para ajudar.</p><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"margin:0 auto;\">  <tr><td style=\"background:#1C1B3B;border-radius:100px;\">  <a href=\"mailto:contato@pleinnutrition.com.br\" style=\"display:inline-block;padding:14px 32px;font-family:Arial,sans-serif;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:100px;\">&#9993; Falar com a equipe  </a></td>  </tr></table>  </td></tr>  <!-- FOOTER -->  <tr><td style=\"background:#1C1B3B;padding:24px 48px;border-radius:0 0 28px 28px;\"><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">  <tr><td>  <p style=\"margin:0 0 3px;font-size:14px;font-weight:700;color:#ffffff;\">plein <span style=\"font-weight:300;opacity:0.5;\">nutrition</span></p>  <a href=\"mailto:contato@pleinnutrition.com.br\" style=\"font-size:12px;color:rgba(255,255,255,0.4);text-decoration:none;\">contato@pleinnutrition.com.br</a></td><td align=\"right\">  <p style=\"margin:0;font-size:11px;color:rgba(255,255,255,0.25);line-height:1.6;\">&#169; 2025 Plein Nutrition<br>Todos os direitos reservados.</p></td>  </tr></table>  </td></tr></table><p style=\"margin:20px 0 0;font-size:11px;color:rgba(28,27,59,0.35);text-align:center;\">Suplemento alimentar. Consulte seu m&#233;dico.</p>  </td></tr></table></body></html>"
    .replace('{{NOME}}',      nome || '')
    .replace('{{PEDIDO_ID}}', String(pedido_id))
    .replace('{{DATA}}',      dataFormatada)
    .replace('{{QTDE}}',      String(quantidade || 1))
    .replace('{{PAGAMENTO}}', PAY_LABELS[pagamento] || pagamento || '—')
    .replace('{{TOTAL}}',     totalFormatado)
    .replace('{{ENDERECO}}',  endereco || 'Não informado')
    .replace('{{CEP}}',       cep || '—')
    .replace('{{ESTADO}}',    estado || '—');

  const emailResp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from:    'Plein Nutrition <contato@pleinnutrition.com.br>',
      to:      [email],
      subject: `✅ Pedido #${pedido_id} confirmado — Plein Nutrition`,
      html:    htmlBody,
    }),
  });

  const emailData = await emailResp.json();

  if (!emailResp.ok) {
    console.error('Resend error:', emailData);
    return new Response(JSON.stringify({ erro: 'Erro ao enviar email', detalhe: emailData }), { status: 500 });
  }

  return new Response(JSON.stringify({ sucesso: true, email_id: emailData.id }), { status: 200 });
};

export const config = {
  path: '/api/enviar-email-pedido',
};
