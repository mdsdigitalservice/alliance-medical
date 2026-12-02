# Alliance Medical — prévia visual da reformulação

Home + 3 páginas de produto, para aprovação visual. Não altera o site em produção, não tem painel, banco ou autenticação. Sem dependências (só Node 18+).

## Como abrir

```bash
npm start            # gera dist/ e serve em http://localhost:4173
```

Ou, sem servidor: `npm run build` e abra `dist/index.html` com duplo clique (todos os caminhos são relativos). As fontes (Google Fonts) exigem internet; offline usa fontes do sistema.

Outros comandos: `npm run check` (valida links/âncoras/arquivos) e `npm run shots` (capturas desktop 1440 / celular 390 em `shots/`, requer Chrome ou Edge).

## Estrutura

```
src/content/   site.mjs (contato, textos, rodapé) · categories.mjs · products.mjs   <- dados locais
src/components/ui.mjs   cabeçalho, rodapé, botões, layout
src/pages/     home.mjs · product.mjs
src/assets/    styles.css · main.js
public/images/ brand/ (logos oficiais) · products/ · categories/   <- imagens reais de wp-content/uploads
build.mjs      gera dist/   ·   serve.mjs   servidor estático
```

Para evoluir: trocar `src/content/*.mjs` por leitura de banco/CMS mantendo o mesmo formato; os componentes não mudam.

## Origem dos dados

Tudo veio do site atual: texto da home, Quem somos, Serviços, Atendimento, logos, contatos e as páginas dos produtos (catálogo público WooCommerce). Produtos escolhidos: **Revolution™ Apex** (Tomografia), **OEC One ASD** (Arco Cirúrgico), **Vscan Air™** (Ultrassom). Nenhuma imagem gerada.

## Pontos a confirmar com o cliente

- Textos dos produtos foram normalizados para pt-BR e **sem superlativos** do original ("o mais potente da indústria", "padrão-ouro", "primeira do mundo", "referência mundial", "elimina betabloqueadores", "certificação de nível militar"). Se quiserem mantê-los, confirmar com a GE HealthCare.
- Não há preços, registro ANVISA ou certificações: não constam nas páginas de origem.
- WhatsApp usado: `+55 65 98130-0022` (o do botão principal do site). Existe outro, `65 99256-9223`, no rodapé atual.
- Redes sociais: usei o conjunto do cabeçalho atual (o rodapé atual aponta para outros perfis).
- Categorias sem produto de amostra (Ressonância, Cardiovascular, Densitometria) levam ao WhatsApp, não a páginas inexistentes. Links legais abrem as páginas do site em produção.
- Sem formulário, busca ou newsletter: nada que não funcione nesta etapa.
