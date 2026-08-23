import express, { Request, Response, NextFunction } from 'express';
import { verifyWebhookSignature } from './middleware/verifyWebhook';

const app = express();
const PORT = process.env.PORT || 3000;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'super_secret_key_123';

// CRITICAL: Must use raw parser for webhook signature verification. 
// If we use express.json(), it parses the body into an object, altering the raw string and breaking the HMAC hash.
app.use('/api/webhook', express.raw({ type: 'application/json' }));

// Fallback for other routes
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', service: 'inventory-sync' });
});

app.post('/api/webhook', verifyWebhookSignature(WEBHOOK_SECRET), (req: Request, res: Response) => {
  // At this point, the payload is verified. 
  // req.body is a Buffer, so we parse it to JSON for processing.
  const payload = JSON.parse(req.body.toString('utf8'));
  console.log('✅ Verified Webhook Received:', payload);
  
  // TODO: Update local cache with new inventory data
  res.status(200).json({ received: true });
});

app.listen(PORT, () => {
  console.log(`🚀 Webhook receiver listening on port ${PORT}`);
});