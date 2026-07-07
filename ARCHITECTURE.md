# ARCHITECTURE.md

Visão geral de arquitetura (resumo):

- Frontend: HTML/CSS/JS estático servido via CDN ou host estático (Render)
- Backend: Supabase (Postgres) para autenticação, armazenamento e cache. Serviços opcionais em Render
- API Manager: camada de orquestração para múltiplos provedores de dados financeiros
- Caching: combinação de cache em banco (jsonb) e cache em memória para resultados de baixa latência

Pastas chave:
- pages/ — arquivos HTML por rota
- components/ — componentes estáticos (header, sidebar, footer, etc.)
- scripts/ — lógica client-side modular
- services/ — futuros serviços de backend (placeholders)
- database/ & supabase/ — scripts e documentação para migrations

Decisões de segurança iniciais:
- Não commitar secrets
- Preparar RLS para Supabase
- Sanitização de entradas no cliente e servidor
