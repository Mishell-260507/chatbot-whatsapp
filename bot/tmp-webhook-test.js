import http from 'http';
import crypto from 'crypto';

const payload = {
  event: 'message.received',
  sessionId: '195c2ef5-0648-410c-9c51-e4a60500cea3',
  timestamp: '2026-06-01T00:00:00Z',
  data: {
    id: 'testmsgid123',
    from: '51912345678@c.us',
    to: '51970165200@c.us',
    body: 'hola desde prueba',
    type: 'chat',
    fromMe: false,
    isGroup: false,
    contact: { pushName: 'Prueba' },
  },
};

const rawBody = JSON.stringify(payload);
const signature = 'sha256=' + crypto.createHmac('sha256', 'cambia-este-secreto').update(rawBody).digest('hex');
const options = {
  hostname: '127.0.0.1',
  port: 3000,
  path: '/webhook',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(rawBody),
    'X-OpenWA-Signature': signature,
  },
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    console.log('BODY', body);
  });
});

req.on('error', (e) => {
  console.error('ERR', e);
});

req.write(rawBody);
req.end();
