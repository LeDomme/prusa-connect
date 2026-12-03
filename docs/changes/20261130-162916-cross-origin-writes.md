### Security
- A write that a browser sends from an origin off the allowed-origins list is refused with 403 `CROSS_ORIGIN_REFUSED`, so a malicious page can no longer install a module. A reverse proxy that rewrites `Host` over plain HTTP needs its public origin under `core.api.allowed_origins`.
