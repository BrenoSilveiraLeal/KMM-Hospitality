// Disponibilidade das residências a partir dos calendários iCal (Airbnb, Spotahome, Flatio)
// Configure na Vercel: ICAL_CASA_LEME e ICAL_CASA_PHILOXENOU (uma ou mais URLs separadas por vírgula)
export default async function handler(req, res) {
  const slug = String(req.query.h || '');
  const env = { 'casa-leme': process.env.ICAL_CASA_LEME, 'casa-philoxenou': process.env.ICAL_CASA_PHILOXENOU }[slug];
  if (!env) return res.status(404).json({ error: 'Calendário não configurado' });
  const booked = new Set();
  for (const url of env.split(',').map((u) => u.trim()).filter(Boolean)) {
    const ics = await (await fetch(url)).text();
    for (const ev of ics.split('BEGIN:VEVENT').slice(1)) {
      const s = (ev.match(/DTSTART[^:]*:(\d{8})/) || [])[1];
      const e = (ev.match(/DTEND[^:]*:(\d{8})/) || [])[1];
      if (!s || !e) continue;
      const d = new Date(`${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6)}T12:00:00Z`);
      const end = new Date(`${e.slice(0, 4)}-${e.slice(4, 6)}-${e.slice(6)}T12:00:00Z`);
      for (; d < end; d.setUTCDate(d.getUTCDate() + 1)) booked.add(d.toISOString().slice(0, 10));
    }
  }
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
  res.json({ booked: [...booked], updated: new Date().toISOString() });
}
