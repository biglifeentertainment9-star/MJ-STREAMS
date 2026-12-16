export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).send('StreamHub Webhook is live');
  try {
    const update = req.body;
    const msg = update.channel_post || update.message;
    if (!msg) return res.status(200).send('No msg');
    const file = msg.document || msg.video || msg.audio || msg.voice;
    if (!file) return res.status(200).send('Not a file');
    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    // Get direct file path from Telegram
    const getFile = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getFile?file_id=${file.file_id}`).then(r=>r.json());
    const file_path = getFile.result ? getFile.result.file_path : '';
    const fileName = file.file_name || msg.caption || `video_${msg.message_id}.mp4`;
    const movie = {
      title: (msg.caption || fileName).replace(/\.mp4|\.mkv/gi,''),
      file_name: fileName,
      file_size: file.file_size || 0,
      message_id: msg.message_id,
      file_id: file.file_id,
      file_path: file_path,
      date: msg.date * 1000
    };
    const projectId = "mjstreams-new";
    const apiKey = process.env.FIREBASE_API_KEY;
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/streamhub_movies/${movie.message_id}?key=${apiKey}`;
    const fields = {
      title: { stringValue: movie.title },
      file_name: { stringValue: movie.file_name },
      file_size: { integerValue: String(movie.file_size) },
      message_id: { integerValue: String(movie.message_id) },
      file_id: { stringValue: movie.file_id },
      file_path: { stringValue: movie.file_path },
      date: { integerValue: String(movie.date) }
    };
    await fetch(url, { method: 'PATCH', headers: {'Content-Type':'application/json'}, body: JSON.stringify({fields}) });
    return res.status(200).send('Saved');
  } catch(e){ return res.status(200).send('Error but ok'); }
}
