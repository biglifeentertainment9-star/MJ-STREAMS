export default async function handler(req, res) {
  const message_id = req.query.message_id;
  if(!message_id) return res.status(400).send('No id');
  const projectId = "mjstreams-new";
  const apiKey = process.env.FIREBASE_API_KEY;
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/streamhub_movies/${message_id}?key=${apiKey}`;
  const data = await fetch(url).then(r=>r.json());
  if(!data.fields || !data.fields.file_path) return res.status(404).send('Not found');
  const file_path = data.fields.file_path.stringValue;
  const telegramUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${file_path}`;
  if(req.query.download === '1'){
    res.setHeader('Content-Disposition', `attachment; filename="${data.fields.file_name.stringValue}"`);
  }
  return res.redirect(302, telegramUrl);
}
