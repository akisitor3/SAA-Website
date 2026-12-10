# WIKI — serralangola.com (SAA Website)

← Brain: `Serral/saa-website/WIKI.md`

## Estado Actual (10/12/2026 — site 1.4.2 EM PROD)

- **Último trabalho:** Portfólio com 3 obras novas no topo — SRL-049 CEMEDIC Luanda (Miramar, 2026, 4 fotos + vídeo), SRL-051 Edifício Ingombota Palace (alumínio preto, 2026), SRL-050 Apartamento — Rua dos Heróis (sem ano) — e vídeos juntados a Patriota 2025, Maianga SRL-038 (3) e Rainha Ginga SRL-039. Leitor de vídeo na galeria; ano opcional; códigos SRL fixos (próxima: SRL-052).
- **Commits:** `ab946d7` (1.1.0) · `9e9953a` (1.1.1) · `8374bca` (1.2.0) · `0cb76bc` (1.3.0) · `4ce4bf0` (1.3.1) · `03e80a3` (1.4.0) · `5a8b9ce` (1.4.1) · `c6af6fe` (1.4.2); etiquetas `v1.1.0`…`v1.4.2`.
- **Confirmar o que está no ar:** https://serralangola.com/version.json
- **Próximos passos:** Beia rever no telemóvel; fotos de dia do Ingombota Palace.
- Handoff: 2026-12-10__cemedic-portfolio-video · Lessons: LESSON-UX-001, LESSON-DEPLOYMENT-001

## Como publicar

1. Media (`assets/portfolio/`) por `scp` para o VPS + `chown hestiamail:hestiamail` (fora do rsync).
2. `VERSION` + secção no `CHANGELOG.md` (Novas funcionalidades · Melhorias · Correcções + Git log) + `docs/release-notes/<versão>.md`.
3. Push em `main` → GitHub Actions (rsync, gera `version.json`) · etiqueta `v<versão>`.
4. E-mail das notas para evaristo.beia@serralangola.com (script do bot com ROOT do site, `railway run`).

## Infra

VPS Hetzner 204.168.149.97 (HestiaCP) · `public_html` = `/home/akisitor3/web/serralangola.com/public_html/` · repo `akisitor3/SAA-Website` · cópia local `/Volumes/THOTH/Developer/worktrees/serral-site/SAA-Website`.
