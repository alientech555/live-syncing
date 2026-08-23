# live-syncing
A mini-prototype to a live inventory syncing service.
# 🔄 Meridian Live Inventory Sync Service
### Day 1–2 Solo Recon: Webhook Verification Mini-Prototype

> **Context:** This repository is part of the **Meridian Pivot**, a 1-week industry working simulation for Northstar Retail Co. This specific module represents the **Day 1–2 Solo Recon** phase, focusing on autonomous learning and implementation of an unfamiliar tool: **Webhook Verification (HMAC-SHA256)**.

## 🎯 Objective
To build a secure, real-time webhook receiver that validates incoming inventory update payloads from a warehouse system. This prototype replaces the legacy "5-minute polling" method (scaffolded in `src/services/polling.ts`) in preparation for the Day 4 non-negotiable client pivot.

## 📂 Project Structure
```text
live_syncing/
├── src/
│   ├── index.ts                   # Express server and route definitions
│   ├── middleware/
│   │   └── verifyWebhook.ts       # HMAC-SHA256 signature verification logic
│   └── services/
│       └── polling.ts             # Day 3 Original Spec: 5-min polling scaffold (to be deprecated on Day 4)
├── scripts/
│   └── test-webhook.ts            # Automated simulation script for valid/invalid payloads
├── BLOCKER_JOURNAL.md             # Assignment 1: Real-time troubleshooting & dead-end log
├── TIME_TRACKING.md               # Assignment 1: Time-box vs. actual time evidence
├── package.json                   # Dependencies and npm scripts
└── tsconfig.json                  # TypeScript configuration
