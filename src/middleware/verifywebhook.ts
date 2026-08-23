import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

export const verifyWebhookSignature = (secret: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const signature = req.headers['x-webhook-signature'] as string;
    
    if (!signature) {
      return res.status(401).json({ error: 'Missing signature header' });
    }

    // req.body is a Buffer because we used express.raw()
    const hmac = crypto.createHmac('sha256', secret);
    const digest = hmac.update(req.body).digest('hex');
    
    // Format expected signature (simulating a standard 'sha256=<hash>' format)
    const expectedSignature = `sha256=${digest}`;

    // Use timingSafeEqual to prevent timing attacks
    const sigBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (sigBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(sigBuffer, expectedBuffer)) {
      console.warn('⚠️ Invalid webhook signature rejected.');
      return res.status(403).json({ error: 'Invalid signature' });
    }

    next();
  };
};