# dev-playground

Repo de prueba para **Forge**, el agente de desarrollo de la agencia (proyecto Agencia-IA-Slack).
Contenido descartable: sirve para validar el flujo Slack → agente → rama → PR → preview → merge humano.

- `src/` + `test/` — mini proyecto Node con tests (`npm test`, usa `node --test`, cero dependencias).
- `public/` — página estática que Cloudflare Pages sirve como preview por rama/PR.

Reglas del repo: `main` protegida (require PR + 1 approval). Nadie mergea salvo Fausto.
