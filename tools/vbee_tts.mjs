// Tạo voice bằng Vbee Batch API. Không chứa khóa bí mật.
// Cách dùng:
//   VBEE_APP_ID=<app id> NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt \
//     node vbee_tts.mjs <kich_ban.txt> <voice.mp3> <voice_code> [toc_do]
// VBEE_TOKEN: nếu token đã lưu làm network secret của môi trường cho vbee.vn thì không cần đặt,
// proxy tự gắn header Authorization thật.
import fs from 'fs';
const [,, inFile, outFile, voice = process.env.VBEE_VOICE_CODE, speed = process.env.VBEE_SPEED || '1.0'] = process.argv;
const appId = process.env.VBEE_APP_ID;
if (!inFile || !outFile || !voice || !appId) {
  console.error('Thiếu tham số: <kich_ban> <voice.mp3> <voice_code> và biến VBEE_APP_ID');
  process.exit(1);
}
const H = { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.VBEE_TOKEN || 'dummy.dummy.dummy'}` };
const r = await fetch('https://vbee.vn/api/v1/tts', { method: 'POST', headers: H, body: JSON.stringify({
  app_id: appId, response_type: 'indirect', callback_url: 'http://localhost/vbee-callback',
  input_text: fs.readFileSync(inFile, 'utf8').trim(), voice_code: voice, audio_type: 'mp3',
  bitrate: Number(process.env.VBEE_BITRATE || 128), speed_rate: speed }) });
const j = await r.json();
if (!j.status || !j.result?.request_id) { console.error('Lỗi gửi:', r.status, JSON.stringify(j)); process.exit(1); }
const id = j.result.request_id;
console.log('request_id', id);
for (let i = 0; i < 180; i++) {
  await new Promise(s => setTimeout(s, 5000));
  const q = await (await fetch(`https://vbee.vn/api/v1/tts/${id}`, { headers: H })).json();
  const st = q.result?.status;
  if (st === 'SUCCESS') {
    const a = await fetch(q.result.audio_link);
    fs.writeFileSync(outFile, Buffer.from(await a.arrayBuffer()));
    console.log('Đã lưu', outFile);
    process.exit(0);
  }
  if (st === 'FAILURE') { console.error(JSON.stringify(q)); process.exit(1); }
}
console.error('Hết thời gian chờ');
process.exit(1);
