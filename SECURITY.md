# Security

## Reporting a vulnerability

Please do not open a public issue for a security problem. Use GitHub's private vulnerability reporting for this repository, or contact the maintainers directly if that is unavailable.

## How this app runs code

CS50P Studio executes Python that a learner types in the browser. For local development, that means Python runs on your own machine inside a temporary directory with a timeout. That is convenient for a local learning tool, but it is **not a hardened multi-tenant sandbox**.

If you deploy this app publicly:

- assume visitors can run arbitrary Python on the server;
- add process isolation and resource limits that fit your host;
- consider running the execution service in a separate container or VM;
- do not give the Python process access to secrets, private networks, or writable host folders;
- put rate limiting in front of `/api/grade` and `/ws`.

The current server does not require accounts, does not store projects on a server, and saves learner progress in browser local storage only.

## Secrets

Never commit API keys, credentials, or real environment values. Use environment variables and document them by name only.
