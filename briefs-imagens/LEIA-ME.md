# Pedidos de imagem — como funciona

Fluxo entre o Claude (página, campanhas, tracking) e a agência de imagens.

## Papéis
- **Claude:** escreve o pedido aqui em `briefs-imagens/`, confere a imagem pronta e aplica na página.
- **Agência de imagens:** lê o pedido, gera a imagem e sobe SÓ na pasta `assets/`.
- **Anderson:** aprova antes de qualquer coisa ir pro ar.

## Regras
1. A agência só escreve em `assets/` (e marca o pedido como pronto). Não mexe em `index.html` nem em outros arquivos.
2. Nada é publicado sem o OK do Anderson no chat.
3. Padrão visual: realista, tangível, cores vivas, nada com "cara de IA". Feito no Canva sempre que der.
4. Sem preço, sem a palavra "PDF" (usar "material digital"), sem depoimento, estrela ou número de clientes inventado.
5. Nunca copiar texto, imagem, rosto ou voz de concorrente.
6. Imagem que já está no ar: manter quase idêntica (mesma cena e disposição), mudar só qualidade, cor e realismo.
7. Sem gastar créditos (Canva/Kie) sem avisar antes.

## Formato do pedido
Arquivo `AAAA-MM-DD-nome.md` com: o que é, onde entra, tamanho, referência atual, o que mudar, texto permitido, nome do arquivo de saída, e uma linha `Status:` (pendente / pronto / aprovado / publicado).

## Entrega
Salvar em `assets/<nome-do-arquivo>` (JPG ou WEBP, menos de 500 KB) e trocar o `Status:` do pedido para `pronto`.
