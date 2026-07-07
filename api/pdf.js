export default async function handler(req, res) {
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: 'Falta el id' });

  try {
    const url = `https://drive.google.com/uc?export=download&id=${id}&confirm=t`;
    const r   = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      redirect: 'follow'
    });

    if (!r.ok) {
      return res.status(r.status).json({ error: `Drive respondió ${r.status}` });
    }

    const buffer = await r.arrayBuffer();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/pdf');
    res.send(Buffer.from(buffer));
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
}
