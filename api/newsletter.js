// Inscrição na newsletter (lista própria no Brevo). Variáveis: BREVO_API_KEY, BREVO_LIST_ID.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, lang, utm_source } = req.body || {};
  if (!email) return res.status(400).json({ error: 'E-mail obrigatório' });
  if (process.env.BREVO_API_KEY) {
    await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, listIds: [Number(process.env.BREVO_LIST_ID)], attributes: { LANG: lang, ORIGEM: utm_source || 'site' }, updateEnabled: true })
    });
  }
  res.json({ ok: true });
}
