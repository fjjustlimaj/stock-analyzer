# API_GUIDE.md

API Manager (visão e contratos)

Objetivos:
- Registrar múltiplos providers (>=20)
- Prioridade + fallback
- Normalização de respostas para modelo interno
- Timeout, retry e rate-limit handling
- Logs e health checks

Contratos:
- Provider deve expor async init(), async fetch(resource, opts), async healthCheck()
- ApiManager deve suportar registro dinâmico e seleção por prioridade

Esta fase: apenas a arquitetura e contratos (scripts/api.js).
