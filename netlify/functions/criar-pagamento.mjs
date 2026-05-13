// Netlify Function — Criar pagamento PagSeguro
// Suporta: PIX, Cartão de Crédito, Cartão de Débito

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'POST') {
    return json({ erro: 'Método não permitido' }, 405);
  }

  let body;
  try { body = await req.json(); }
  catch { return json({ erro: 'Body inválido' }, 400); }

  const { metodo, pedido, cliente, cartao } = body;

  if (!metodo || !pedido || !cliente) {
    return json({ erro: 'Dados incompletos: metodo, pedido e cliente são obrigatórios' }, 400);
  }

  const PAGSEGURO_TOKEN = Netlify.env.get('PAGSEGURO_TOKEN');
  const SANDBOX = Netlify.env.get('PAGSEGURO_SANDBOX') === 'true';
  const API_BASE = SANDBOX
    ? 'https://sandbox.api.pagseguro.com'
    : 'https://api.pagseguro.com';

  if (!PAGSEGURO_TOKEN) {
    return json({ erro: 'PAGSEGURO_TOKEN não configurado. Configure nas variáveis de ambiente do Netlify.' }, 500);
  }

  const chamarAPI = async (path, payload) => {
    const resp = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PAGSEGURO_TOKEN}`,
        'x-api-version': '4.0',
      },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok) {
      const msg = data.error_messages?.[0]?.description || data.message || `HTTP ${resp.status}`;
      throw new Error(msg);
    }
    return data;
  };

  const ddd = (tel = '') => tel.replace(/\D/g, '').substring(0, 2) || '11';
  const num = (tel = '') => tel.replace(/\D/g, '').substring(2) || '999999999';
  const centavos = (v) => Math.round(parseFloat(v) * 100);

  const customer = {
    name:   cliente.nome,
    email:  cliente.email,
    tax_id: (cliente.cpf || '00000000000').replace(/\D/g, ''),
    phones: [{ country: '55', area: ddd(cliente.whatsapp), number: num(cliente.whatsapp) }],
  };

  const items = [{
    reference_id: 'plein99',
    name:         'Plein 99 — Colágeno Puro 150g',
    quantity:     pedido.quantidade,
    unit_amount:  4490,
  }];

  try {
    let resultado;

    if (metodo === 'pix') {
      const data = await chamarAPI('/orders', {
        reference_id: `pedido-${pedido.id}-${Date.now()}`,
        customer,
        items,
        qr_codes: [{
          amount: { value: centavos(pedido.valor_total) },
          expiration_date: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        }],
        notification_urls: [`${Netlify.env.get('URL')}/.netlify/functions/webhook-pagseguro`],
      });

      const qr = data.qr_codes?.[0];
      resultado = {
        sucesso:       true,
        pagseguro_id:  data.id,
        status:        data.status,
        metodo:        'pix',
        qr_code:       qr?.links?.find(l => l.rel === 'QRCODE.PNG')?.href || null,
        qr_code_texto: qr?.text || null,
        expiracao:     qr?.expiration_date || null,
        valor:         pedido.valor_total,
      };

    } else if (metodo === 'credit_card' || metodo === 'debit_card') {
      const data = await chamarAPI('/orders', {
        reference_id: `pedido-${pedido.id}-${Date.now()}`,
        customer,
        items,
        charges: [{
          reference_id: `charge-${pedido.id}`,
          description:  'Plein 99 Colágeno',
          amount: { value: centavos(pedido.valor_total), currency: 'BRL' },
          payment_method: {
            type:         metodo === 'credit_card' ? 'CREDIT_CARD' : 'DEBIT_CARD',
            installments: metodo === 'credit_card' ? (cartao?.parcelas || 1) : undefined,
            capture:      true,
            card: {
              number:        (cartao?.numero || '').replace(/\s/g, ''),
              exp_month:     (cartao?.validade || '').split('/')[0],
              exp_year:      '20' + ((cartao?.validade || '').split('/')[1] || ''),
              security_code: cartao?.cvv || '',
              holder: { name: cartao?.nome || '' },
            },
          },
          notification_urls: [`${Netlify.env.get('URL')}/.netlify/functions/webhook-pagseguro`],
        }],
      });

      const charge = data.charges?.[0];
      resultado = {
        sucesso:      true,
        pagseguro_id: data.id,
        charge_id:    charge?.id,
        status:       charge?.status || data.status,
        metodo,
        valor:        pedido.valor_total,
        link_3ds:     charge?.links?.find(l => l.rel === '3DS')?.href || null,
        mensagem:     charge?.payment_response?.message || null,
      };

    } else {
      return json({ erro: `Método desconhecido: ${metodo}` }, 400);
    }

    return json(resultado, 200);

  } catch (err) {
    console.error('Erro PagSeguro:', err.message);
    return json({ erro: err.message || 'Erro ao processar pagamento' }, 500);
  }
};

export const config = {
  path: '/api/criar-pagamento',
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
