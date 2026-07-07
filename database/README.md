# database/README.md

Esquema planejado (Supabase / PostgreSQL)

Tabelas propostas (fase inicial — sem criação automatica):

- users
  - id (uuid, pk)
  - email (text, unique)
  - name (text)
  - created_at (timestamp)
  - metadata (jsonb)

- profiles
  - id (uuid, pk)
  - user_id (uuid -> users.id)
  - display_name
  - avatar_url

- watchlists
  - id
  - user_id -> users.id
  - name
  - created_at

- favorite_companies
  - id
  - user_id
  - company_id
  - added_at

- user_settings
  - id
  - user_id
  - key
  - value (jsonb)

- search_history
  - id
  - user_id
  - query
  - created_at

- company_cache
  - id
  - ticker
  - isin
  - cik
  - payload (jsonb)
  - updated_at

- financial_cache
  - id
  - company_id
  - period
  - payload (jsonb)
  - updated_at

- api_logs
  - id
  - provider
  - endpoint
  - request (jsonb)
  - response (jsonb)
  - status
  - created_at

Observações:
- Preparado para integração com Supabase Auth e Row Level Security (RLS).
- Use migrations controladas via supabase/ e scripts SQL em produção.
