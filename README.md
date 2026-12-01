# Site Tiago Vieira | Conteúdo & Sites

Recriado em 24/11/2026 a partir do site antigo (https://tiagovieira-films.vercel.app/), no design da referência que o Tiago mandou: carvão quente, dourado, moldura de linha fina, faixa de serviços no alto e uma palavra gigante ("CRIATIVO") atrás da foto.

O foco mudou: em vez de "videomaker", o site vende **sites** e **conteúdo para redes**. Vídeo institucional e cobertura de eventos ficaram como "também faço". O logo agora é só **TIAGO VIEIRA** (recorte do logo antigo sem "VIDEOMAKER", com o roxo trocado por dourado).

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Página única: topo, Serviços, Sites no ar, Vídeos, Como funciona, Sobre, Contato |
| `links/index.html` | Página de links para a bio do Instagram (endereço `/links`): foto, logo, Agenda aberta, Fazer orçamento (WhatsApp), Conhecer o site, Sites que eu fiz, Vídeos que eu produzi |
| `assets/css/site.css` | Visual |
| `assets/js/site.js` | Entrada do topo, "CRIATIVO" que se ajusta à largura, profundidade com o mouse, menu que aparece depois do topo, vídeos em tela cheia, formulário → WhatsApp e Pixel |
| `assets/vendor/` | GSAP 3.13 (ScrollTrigger) e Lenis 1.3.4 |
| `assets/img/` | Recorte da foto (`tiago-recorte.webp`), foto original, logo, capas dos vídeos, prints dos sites dos clientes e imagem de compartilhamento |
| `assets/originais/` | Foto, logo, capas do YouTube e HTML do site antigo, como vieram |

O que vem do site antigo:
- WhatsApp (73) 98157-9948, e-mail, Instagram, YouTube e LinkedIn.
- Pixel da Meta `2765851380415973`.
- Os 4 vídeos: Empório Minas, Balada VIP, VCA Construtora e Carvalho e Souto.
- Os 3 sites: Natan, Laysa e Gustavo.

## Ver no computador

No Claude Code: servidor `tiago-site` (porta 4500) do `.claude/launch.json` da Área de Trabalho. Ou, nesta pasta:

```
python -m http.server 4500
```

## Pendências

- [x] Fotos novas (24/11): topo = foto com o notebook (`originais/foto-notebook.webp`), recortada com `npx hyperframes remove-background` e com as laterais suavizadas porque os cotovelos encostam na borda; Sobre = foto com as mãos juntas (`originais/foto-maos.webp`), recorte 4:5.
- [x] 4 Reels do Instagram (24/11): Dra. Daiana (Bate-bola), Nina Festas (casamento Karen e Wilton), Emanuel Lacerda e Ícaro Bandeira (Adega LVM). O botão usa `data-insta="<código do post>"` e abre o player do Instagram na janela. As capas foram baixadas do próprio post para `assets/img/videos/`.
  - Para incluir outro vídeo: copie um card e troque o código, a capa, o título e o cliente.
  - O post precisa ser público.
- [ ] "Voz e violão" é o título que eu dei ao vídeo do Emanuel, porque a legenda não dizia o que era. Confirmar.
- [ ] Confirmar os textos de "Como funciona" e o "Vim do audiovisual" no Sobre.
- [ ] Se tiver: números (sites entregues, vídeos, clientes) e depoimentos reais para uma seção de prova.
- [ ] Publicar: o repositório `Tiago-Santos-Vieira/tiago-vieira` no GitHub é outro projeto (Google AI Studio), não o site que está no ar. Falta saber de onde a Vercel publica o `tiagovieira-films` para trocar.
