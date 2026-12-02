// Recebe a consulta do hóspede (com UTM) e avisa a equipe da KMM por e-mail via Brevo.
// Variáveis: BREVO_API_KEY, KMM_TEAM_EMAIL. Pode também enviar para a WhatsApp Business API / ManyChat.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const d = req.body || {};
  if (!d.email || !d.name) return res.status(400).json({ error: 'Dados incompletos' });
  const html = Object.entries(d).map(([k, v]) => `<b>${k}</b>: ${String(v).replace(/</g, '&lt;')}`).join('<br>');
  if (process.env.BREVO_API_KEY) {
    await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'KMM Website', email: process.env.KMM_TEAM_EMAIL },
        to: [{ email: process.env.KMM_TEAM_EMAIL }],
        replyTo: { email: d.email, name: d.name },
        subject: `Nova consulta: ${d.home || ''} ${d.in || ''} → ${d.out || ''} (${d.utm_source || 'direto'})`,
        htmlContent: html
      })
    });
  }
  res.json({ ok: true });
}
