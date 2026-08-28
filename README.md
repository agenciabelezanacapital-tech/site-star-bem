# Star Bem Estética e Podologia — Landing Page

Landing page estática (HTML/CSS/JS puro, sem frameworks) para tráfego pago (Google Ads), com objetivo único: levar o visitante a iniciar uma conversa no WhatsApp.

## Estrutura

```
/index.html
/css/styles.css       (versão legível — editar em desenvolvimento)
/css/styles.min.css   (versão minificada — usada em produção pelo index.html)
/js/script.js         (versão legível — editar em desenvolvimento)
/js/script.min.js     (versão minificada — usada em produção pelo index.html)
/robots.txt
/sitemap.xml
/llms.txt
/img/                 (fotos, vídeos comprimidos e placeholders SVG — ver img/README.md)
/favicon.svg, /apple-touch-icon.png
/assets-originais/    (vídeos .MOV originais em alta resolução — NÃO publicar; listado no .gitignore, mantido só como backup)
```

A seção "Serviços" tem uma seção de largura total por serviço (texto primeiro, foto/vídeo em seguida), com Podologia+Reflexologia Podal agrupadas e Terapia Capilar+Cabelo agrupadas — ver `img/README.md` para o mapa completo.

Para desenvolver, edite `css/styles.css` e `js/script.js`, depois regenere os `.min` (minificador simples: remover comentários e espaços; qualquer minificador CSS/JS padrão serve) e aponte o `index.html` de volta para as versões não minificadas se quiser depurar mais fácil.

## Como publicar

1. Suba os arquivos para qualquer hospedagem de site estático (Vercel, Netlify, Hostgator, cPanel etc.) ou para o servidor do domínio do cliente.
2. Aponte o domínio `starbem.com.br` (ou o domínio real escolhido) para a hospedagem.
3. Depois de publicar, atualize todas as URLs de placeholder (veja checklist abaixo) para o domínio real.
4. Reenvie o `sitemap.xml` no Google Search Console.

## Checklist — o que o cliente precisa substituir

- [ ] **Foto ou vídeo da Estética Corporal** — essa seção está só com texto (o placeholder foi removido a pedido do cliente); some uma imagem quando houver. A galeria também teve os itens sem foto real removidos (sala de podologia, equipe, atendimento facial) e pode ganhá-los de volta quando houver material. Vídeos de podologia, limpeza de pele, manicure e depilação já foram incorporados (comprimidos de 4K para 720×1280) — ver `img/README.md`.
- [ ] **Logo oficial** (`img/logo.svg`) — arte vetorial da marca.
- [ ] **Favicon oficial** (`favicon.svg`, `img/favicon-48.png`, `apple-touch-icon.png`).
- [ ] **Domínio definitivo** — hoje o código usa `https://www.starbem.com.br` como placeholder em: `index.html` (canonical, og:url, og:image, twitter:image), `robots.txt` (linha `Sitemap:`), `sitemap.xml` (`<loc>`) e `llms.txt` (linha "Página").
- [ ] **IDs do Google Ads e GA4** — no `<head>` do `index.html`, dentro do bloco comentado `<!-- Google Ads (gtag.js) -->`: substituir `AW-XXXXXXXXX` (Google Ads) e `G-XXXXXXXXXX` (GA4), e descomentar o bloco. O mesmo `AW-XXXXXXXXX/XXXXXXXXXXXXXX` também precisa ser atualizado em `js/script.js` e `js/script.min.js` (evento de conversão).
- [ ] **Link do perfil no Google** — botão "Ver avaliações no Google" na seção de Avaliações (`href="#"` a substituir).
- [ ] **Botão "Como chegar"** — `href="#"` a substituir pelo link real do Google Maps.
- [ ] **Embed do Google Maps** — o `iframe` na seção de Localização usa uma URL de busca por endereço; o ideal é gerar o embed oficial pelo Google Maps ("Compartilhar" → "Incorporar um mapa") para o endereço exato e substituir o `src`.
- [ ] **Coordenadas exatas** (`geo` no JSON-LD) — hoje aproximadas para o Cruzeiro Velho (`-15.7889, -47.9339`); confirmar no Google Maps.
- [ ] **Horário de funcionamento oficial** — o print do Google Meu Negócio usado como referência mostrava "Fecha 18:30" no dia da captura; o site usa 09h–20h (seg-sex) e 09h–17h (sáb). Confirmar com o cliente e atualizar em: `index.html` (seção de contato, footer, JSON-LD) e `llms.txt`.
- [ ] **Formas de pagamento aceitas** — não informadas; hoje a FAQ diz "a confirmar". Atualizar a resposta em `index.html` (HTML visível e JSON-LD do FAQ) quando o cliente informar.
- [ ] **Nomes (e fotos, se autorizado) dos autores dos 3 depoimentos** — hoje aparecem como "Cliente Star Bem" com avatar genérico.
- [ ] **Redes sociais** — links do Instagram e Facebook no footer (`href="#"` a substituir).
- [ ] **Anos de experiência** — item da barra de confiança está marcado como "a confirmar".
- [x] **Divergência de bairro (Cruzeiro Velho × Sudoeste)** — resolvida: o site agora só afirma o endereço físico real (Cruzeiro Velho) e deixou de listar Sudoeste, Cruzeiro Novo, Octogonal, Plano Piloto e Park Way como "região atendida", já que a Star Bem é uma loja com atendimento só presencial no próprio endereço, não um negócio que se desloca a outros bairros.

## Como testar a conversão do Google Ads

1. Preencha os IDs reais (`AW-XXXXXXXXX`, `G-XXXXXXXXXX`) e descomente o snippet do gtag.js no `<head>` do `index.html`.
2. Atualize o mesmo `send_to` em `js/script.js` (e regenere `js/script.min.js`).
3. Abra a página com as Ferramentas do Desenvolvedor do Chrome → aba **Network**, filtre por `google` ou `collect`.
4. Clique em qualquer botão de WhatsApp da página. Confirme que:
   - O WhatsApp abre imediatamente em nova aba, **sem atraso perceptível**.
   - Uma requisição de conversão (beacon) é disparada em paralelo, sem bloquear a navegação.
5. No Google Ads, confirme a conversão em **Ferramentas → Conversões** (pode levar algumas horas para aparecer).
6. Teste também com a extensão "Google Tag Assistant" ou o modo de visualização do GA4 (Realtime).

**Importante:** o clique no WhatsApp nunca deve esperar resposta do Google para abrir — é isso que o código em `js/script.js` garante (listener delegado + `transport_type: "beacon"`, sem `preventDefault`/`return false`/`setTimeout`).
