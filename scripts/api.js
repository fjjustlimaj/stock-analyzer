/* scripts/api.js
   API Manager — arquitetura para múltiplos provedores (esqueleto)
   Recursos planejados:
   - registro dinâmico de providers (>20)
   - prioridade e fallback
   - cache e normalização
   - timeouts, retries, rate-limit handling
   Nesta fase: apenas contratos e estruturas de dados. Não há integrações.
*/

export class ApiProvider {
  constructor(meta){
    // meta: { id, name, priority, init, fetchFn, healthCheck }
    this.id = meta.id;
    this.name = meta.name;
    this.priority = meta.priority || 100;
    this.init = meta.init || (async ()=>{});
    this.fetchFn = meta.fetchFn || (async ()=>{ throw new Error('not implemented'); });
    this.healthCheck = meta.healthCheck || (async ()=>({ok:true}));
  }
}

export const ApiManager = {
  providers: new Map(),
  cache: new Map(), // simple in-memory placeholder (must be replaced by persistent cache)

  registerProvider(meta){
    if(!meta || !meta.id) throw new Error('provider meta.id is required');
    if(this.providers.has(meta.id)) throw new Error('provider already registered');
    const p = new ApiProvider(meta);
    this.providers.set(p.id, p);
    return p;
  },

  listProviders(){
    return Array.from(this.providers.values()).sort((a,b)=>a.priority - b.priority);
  },

  // placeholder: fetch via selected provider (no network calls in this phase)
  async fetch(resource, opts = {}){
    // Select providers by priority and attempt sequentially (fallback)
    const providers = this.listProviders();
    for(const p of providers){
      try{
        // provider.fetchFn should be an async function returning normalized payload
        const res = await p.fetchFn(resource, opts);
        return res;
      }catch(err){
        // continue to next provider
        continue;
      }
    }
    throw new Error('no providers available or all failed');
  }
};
