// Netlify Function — Webhook PagSeguro
// Recebe notificações de pagamento e atualiza o Supabase

export default async (req) => {
  if (req.method !== 'POST') return new Response('OK', { status: 200 });

  let body;
  try { body = await req.json(); }
  catch { return new Response('Body inválido', { status: 400 }); }

  console.log('Webhook PagSeguro:', JSON.stringify(body));

  const SUPABASE_URL     = Netlify.env.get('SUPABASE_URL');
  const SUPABASE_KEY     = Netlify.env.get('SUPABASE_SERVICE_KEY');

  const { reference_id, charges, qr_codes } = body;
  const match    = (reference_id || '').match(/pedido-(\d+)/);
  const pedidoId = match ? parseInt(match[1]) : null;

  if (!pedidoId) return new Response('OK', { status: 200 });

  const STATUS_MAP = {
    PAID: 'aprovado', AUTHORIZED: 'aprovado',
    DECLINED: 'recusado', CANCELED: 'cancelado',
    IN_ANALYSIS: 'pendente', WAITING: 'pendente',
  };

  let novoStatus = null;
  let pagseguroStatus = null;
  let pagseguroId = body.id || null;

  if (charges?.length) {
    const c = charges[0];
    pagseguroStatus = c.status;
    pagseguroId = c.id || pagseguroId;
    novoStatus = STATUS_MAP[c.status] || 'pendente';
  } else if (qr_codes?.length) {
    const q = qr_codes[0];
    pagseguroStatus = q.status;
    if (q.status === 'PAID') novoStatus = 'aprovado';
  }

  if (!novoStatus) return new Response('OK', { status: 200 });

  const patch = async (tabela, dados, filtro) => {
    await fetch(`${SUPABASE_URL}/rest/v1/${tabela}?${filtro}`, {
      method: 'PATCH',
      headers: {
        'Content-Type':  'application/json',
        'apikey':        SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
      },
      body: JSON.stringify(dados),
    });
  };

  await patch('pagamentos', { status: novoStatus, pagseguro_status: pagseguroStatus }, `pagseguro_id=eq.${pagseguroId}`);
  await patch('pedidos',    { status: novoStatus }, `id=eq.${pedidoId}`);

  console.log(`Pedido ${pedidoId} → ${novoStatus}`);
  return new Response('OK', { status: 200 });
};

export const config = {
  path: '/api/webhook-pagseguro',
};
