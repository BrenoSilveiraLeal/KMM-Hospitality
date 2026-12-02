# KMM Hospitality

Site global da marca, mobile first, em inglês e português, com preços em EUR e BRL (99Freelas · projeto 801668).

Páginas: home, residência (modelo reutilizável para Casa Leme e Casa PhiloXenou com galeria, vídeo, planta, regras, mapa, calendário iCal e FAQ), concierge, guia do hóspede (endereços fixos para QR codes: /guest/casa-leme), jurídico (LGPD/GDPR) e banner de cookies. Funções na pasta api: ical.js (variáveis ICAL_CASA_LEME e ICAL_CASA_PHILOXENOU), inquiry.js e newsletter.js (BREVO_API_KEY, KMM_TEAM_EMAIL, BREVO_LIST_ID). Consultas guardam a origem UTM.

## Tecnologia
- HTML, CSS e JavaScript, sem build: publica direto na Vercel (Framework: Other).
- Animações: GSAP + ScrollTrigger e rolagem suave com Lenis (arquivos locais em `assets/js`).
- Fontes locais em `assets/fonts` (carregam rápido e sem depender do Google Fonts).
- Mobile first, sem rolagem horizontal (testado em 360 px, 390 px e 1366 px) e respeita `prefers-reduced-motion`.

## Publicar
1. Na Vercel: **Add New › Project › Import** este repositório.
2. Framework Preset: **Other**. Sem comando de build.
3. Deploy.

> Prévia de layout feita por Breno Silveira Leal. Textos, fotos (Unsplash) e números são ilustrativos e serão trocados pelo conteúdo real do cliente.
