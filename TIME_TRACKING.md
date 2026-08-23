# Time-Box vs. Actual Time Tracking
**Task:** Day 1-2 Solo Recon - Webhook Verification Mini-Prototype
**Mandated Time-Box:** 4 Hours

## Time Breakdown
| Phase | Task Description | Estimated | Actual | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Setup** | Project init, TS config, Express install | 15 mins | 15 mins | Smooth sailing. |
| **Implementation** | Building naive endpoint & parsing logic | 45 mins | 1 hr 15 mins | **Overran.** Hit the `express.json()` raw body blocker (See Journal Entry 1 & 2). |
| **Troubleshooting** | Researching raw buffers & HMAC implementation | 30 mins | 45 mins | Reading docs on `crypto.createHmac` and Express raw middleware. |
| **Security Hardening**| Implementing `timingSafeEqual` | 20 mins | 20 mins | Straightforward once I knew what to look for. |
| **Testing** | Writing the simulation script & debugging headers | 30 mins | 40 mins | Caught the lowercase header quirk in Node.js. |
| **Documentation** | Writing Blocker Journal & Commit messages | 20 mins | 20 mins | Standard wrap-up. |
| **TOTAL** | | **3 hrs 20 mins** | **4 hrs 35 mins** | **Exceeded time-box by 1 hr 15 mins.** |

## Reflection on Time-Box
I exceeded the 4-hour time-box by 1 hour and 15 minutes. The primary cause was the "Dead End" with `express.json()` destroying the raw payload. In the future, when dealing with cryptographic verification of HTTP payloads, I will immediately default to raw body parsers rather than assuming standard JSON middleware will work. Despite the overrun, the autonomy maintained (no instructor help) resulted in a deeper understanding of HTTP body streams in Node.js.