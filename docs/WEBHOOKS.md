# Webhooks

This repo is designed to be compatible with a security-first agent runtime.

## GitHub → Runtime (high level)

Recommended production posture:
- Terminate TLS at a reverse proxy (e.g. Caddy/Nginx)
- Keep the daemon bound to localhost only
- Verify webhook signatures (HMAC secret)
- Allowlist repositories and event types

Example:

```
https://latch.hertzfelt.io/github/webhook  ->  http://127.0.0.1:8787/github/webhook
```

## Event handling (minimal)

Start narrow:
- `pull_request.opened`
- `pull_request.closed` where `merged=true`

Everything else should be ignored.
