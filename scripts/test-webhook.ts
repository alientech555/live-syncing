import http from 'http';
import crypto from 'crypto';

const SECRET = 'super_secret_key_123';
const PORT = 3000;

function sendWebhook(payload: any, signature: string | null) {
  const data = JSON.stringify(payload);
  
  const options = {
    hostname: 'localhost',
    port: PORT,
    path: '/api/webhook',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length,
      ...(signature && { 'X-Webhook-Signature': signature })
    }
  };

  const req = http.request(options, (res) => {
    let responseData = '';
    res.on('data', (chunk) => responseData += chunk);
    res.on('end', () => console.log(`Response [${res.statusCode}]:`, responseData));
  });

  req.write(data);
  req.end();
}

// Test 1: Valid Webhook
const validPayload = { item_id: "SKU-992", stock: 45, timestamp: Date.now() };
const validHmac = crypto.createHmac('sha256', SECRET).update(JSON.stringify(validPayload)).digest('hex');
console.log('--- Sending VALID webhook ---');
sendWebhook(validPayload, `sha256=${validHmac}`);

// Test 2: Invalid Signature (Tampered)
setTimeout(() => {
  console.log('\n--- Sending INVALID webhook (bad signature) ---');
  sendWebhook(validPayload, 'sha256=invalid_hash_here');
}, 1000);

// Test 3: Missing Signature
setTimeout(() => {
  console.log('\n--- Sending INVALID webhook (missing signature) ---');
  sendWebhook(validPayload, null);
}, 2000);