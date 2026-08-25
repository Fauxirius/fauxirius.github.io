# Security policy

## Public-content boundary

This project is public. It must contain only public or synthetic workshop material. Never commit credentials, access tokens, private prompts, customer source code, customer data, internal policies, or non-public architecture.

## Workshop safety baseline

- Start with least-privilege and read-only access.
- Require explicit approval for writes, deployments, messages, purchases, destructive actions, and external side effects.
- Pin upstream revisions and dependencies used by a released lab.
- Treat model output as untrusted until tested and reviewed.
- Keep logs and evaluation data free of secrets and personal/customer information.
- Provide a reset or recovery path for every exercise that changes a repository.

## Reporting

Do not open a public issue for a vulnerability or accidental secret exposure. Until a dedicated private reporting channel is published, contact Deepak Yadav through the contact route on `https://deepak-y.com` with only the minimum non-sensitive detail needed to coordinate a secure report.
