# Learning & Blocker Journal: Webhook Verification
**Learner:** Full-Stack Engineer (Solo Recon)
**Tool:** Webhook Verification (HMAC-SHA256)

## Entry 1: 09:00 AM - Initial Setup & Naive Implementation
- **Action:** Set up Express and created a basic `/webhook` endpoint using `express.json()`.
- **Expectation:** Thought I could just hash `req.body` directly.
- **Result:** ❌ Failed. The hashes never matched the sender's signature.

## Entry 2: 10:15 AM - Dead End: Stringifying Parsed JSON
- **Blocker:** Signature mismatch persisted. 
- **Dead End Attempt:** I tried to fix it by doing `JSON.stringify(req.body)` before hashing. 
- **Why it failed:** `express.json()` parses the payload into a JavaScript object. When stringified back, the key order might change, and whitespace is lost. The raw byte-for-byte string sent by the server was destroyed.
- **Emotion/State:** Frustrated. Spent 45 minutes trying to manipulate the parsed object.

## Entry 3: 11:00 AM - Breakthrough: Raw Body Parsing
- **Research:** Read Express documentation on body parsing and StackOverflow threads regarding Stripe webhook verification.
- **Fix:** Realized I need the *exact raw buffer* sent by the client. Switched the middleware for the webhook route to `express.raw({ type: 'application/json' })`. 
- **Result:** ✅ Hashing `req.body` (which is now a Buffer) using `hmac.update(req.body)` resulted in a matching signature!

## Entry 4: 01:30 PM - Security Review: Timing Attacks
- **Blocker:** Code review realization. I was using `===` to compare the generated hash with the incoming header signature.
- **Research:** Looked up "webhook security best practices". Learned about Timing Attacks (where an attacker can guess the hash character-by-character based on how long the string comparison takes).
- **Fix:** Replaced `===` with Node's built-in `crypto.timingSafeEqual()`. Had to convert both strings to Buffers first, as the function requires Buffer inputs of the exact same length. Added a length check to prevent crashes on mismatched lengths.

## Entry 5: 02:45 PM - Header Casing Quirk
- **Blocker:** The verification middleware kept failing in production-like tests, saying "Missing signature".
- **Dead End:** Checked the test script, the header was definitely being sent as `X-Webhook-Signature`.
- **Fix:** Realized Node.js automatically lowercases all incoming HTTP headers. Changed `req.headers['X-Webhook-Signature']` to `req.headers['x-webhook-signature']`. 
- **Result:** ✅ All tests passing. Prototype is fully functional and secure.