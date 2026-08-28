# Imagens e vídeos — Star Bem Estética e Podologia

A seção "Serviços" foi reformulada: cada serviço (ou par de serviços agrupado a pedido do cliente) tem sua própria seção de largura total, com texto primeiro e depois uma foto ou vídeo.

## Vídeos reais (enviados pelo cliente, comprimidos para web)

Os arquivos originais eram `.MOV` verticais em 4K (2160×3840, H.265) com 50 a 160 MB cada — pesados demais para uma landing page. Foram recomprimidos com `ffmpeg` para MP4 (H.264 + AAC, 720×1280, `faststart`) e cada um ganhou uma imagem de poster (primeiro quadro) para não carregar o vídeo inteiro antes do clique em play.

| Arquivo | Tamanho final | Usado em | Poster |
|---|---|---|---|
| `video-podologia.mp4` | ~6 MB | Seção Podologia + Reflexologia Podal | `poster-podologia.jpg` |
| `video-limpeza-de-pele.mp4` | ~5 MB | Seção Estética Facial | `poster-limpeza-de-pele.jpg` |
| `video-manicure.mp4` | ~2 MB | Seção Manicure e Pedicure | `poster-manicure.jpg` |
| `video-depilacao.mp4` | ~2,5 MB | Seção Depilação com Cera | `poster-depilacao.jpg` |

Os `<video>` usam `controls`, `preload="metadata"` e `poster`: o navegador só baixa o vídeo completo quando a pessoa clica em play, então eles não pesam no carregamento inicial da página. Os arquivos `.MOV` originais (390 MB) foram movidos para `/assets-originais/videos/` na raiz do projeto — essa pasta **não é publicada** (está no `.gitignore`) e serve só de backup/fonte caso seja preciso recomprimir com outra configuração.

## Já são fotos reais (enviadas pelo cliente)

| Arquivo(s) | Onde aparece |
|---|---|
| `hero-salao.webp` / `.jpg` | Hero (primeira dobra) |
| `recepcao-ambiente.webp` / `.jpg` | Seção "Sobre" |
| `fachada-salao.webp` / `.jpg` | Galeria |
| `galeria-ambiente.webp` / `.jpg` | Galeria |
| `servico-maquiagem.avif` / `.jpg` | Seção de serviço: Maquiagem |
| `servico-cabelo.avif` / `.jpg` | Seção de serviço: Terapia Capilar, Corte e Coloração |
| `galeria-cabelo-1/2/3.avif` / `.jpg` | Galeria (trabalhos de cabelo) |

Todas usam `<picture>` com formato moderno (AVIF ou WebP) como fonte principal e JPG como fallback.

## Placeholders removidos do site

Os placeholders SVG que ainda restavam foram retirados a pedido do cliente (não é mais exibido nenhum "espaço vazio" com rótulo no site):

- **Estética Corporal**: a seção ficou só com texto (sem imagem), até que uma foto ou vídeo real seja enviado.
- **Galeria**: os itens de sala de podologia, equipe e atendimento facial foram removidos (só ficaram os itens com foto real).
- **Avaliações**: o avatar genérico dos depoimentos foi removido — os cards mostram só o texto e o nome.

Quando houver foto/vídeo real para Estética Corporal, sala de podologia, equipe ou atendimento facial, basta adicionar o arquivo aqui e reinserir o bloco correspondente no `index.html` (seguindo o padrão `<picture>`/`<video>` já usado nas outras seções).

A logo (`logo.svg`) foi mantida — é a marca provisória do salão, não um placeholder de conteúdo.

## Mapa das seções de serviço (ordem no `index.html`)

1. Podologia + Reflexologia Podal e Spa dos Pés — vídeo
2. Estética Facial — vídeo
3. Estética Corporal — só texto (sem foto/vídeo enviado)
4. Terapia Capilar + Cabelo: Corte e Coloração — foto real
5. Manicure e Pedicure — vídeo
6. Maquiagem — foto real
7. Depilação com Cera — vídeo

## Ícones fora desta pasta (raiz do projeto)

| Arquivo | Dimensão | Descrição |
|---|---|---|
| `/favicon.svg` | 64×64 | Favicon vetorial — círculo dourado com monograma "S" branco |
| `/img/favicon-48.png` | 48×48 | Favicon PNG de fallback |
| `/apple-touch-icon.png` | 180×180 | Ícone para tela inicial em iOS |
| `/img/og-image.jpg` | 1200×630 | Imagem de compartilhamento (Open Graph / Twitter Card) |
