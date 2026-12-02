# Roteiro de prints — Pesca Total

Use os prints abaixo como comprovação visual das funcionalidades. Faça as capturas no navegador com a aplicação publicada, sempre mostrando a URL quando o print for usado para comprovar o deploy.

## Prints principais para a entrega

### 01 — Página inicial e catálogo

Arquivo: `docs/screenshots/01-home-catalogo.png`

Mostrar a página inicial com o cabeçalho, cards de produtos, preços, categorias, botões de detalhes/editar/excluir e paginação.

### 02 — Busca, filtro e ordenação

Arquivo: `docs/screenshots/02-filtros-catalogo.png`

Preencher uma busca, selecionar uma categoria ou ordenar por menor preço. O resultado filtrado deve aparecer na mesma captura.

### 03 — Detalhes de um produto

Arquivo: `docs/screenshots/03-detalhes-produto.png`

Abrir um produto e mostrar imagem, nome, descrição, preço, estoque e botão de adicionar ao carrinho.

### 04 — Favoritos

Arquivo: `docs/screenshots/04-favoritos.png`

Marcar um produto com o coração e abrir a área **Favoritos**, mostrando o item salvo.

### 05 — Login

Arquivo: `docs/screenshots/05-login.png`

Mostrar a tela de login preenchida ou com o formulário visível. Para o teste, use `admin@pescatotal.com` e `123456`.

### 06 — Cadastro de produto

Arquivo: `docs/screenshots/06-cadastro-produto.png`

Após entrar, abrir **Novo produto** e mostrar o formulário preenchido antes de salvar, ou o produto novo já aparecendo na Home depois do cadastro.

### 07 — Edição de produto

Arquivo: `docs/screenshots/07-edicao-produto.png`

Abrir **Editar** em um produto existente e mostrar o formulário com os dados carregados. Se possível, faça uma pequena alteração e capture o resultado na Home.

### 08 — Exclusão com confirmação

Arquivo: `docs/screenshots/08-confirmacao-exclusao.png`

Clicar em **Excluir** e capturar o modal de confirmação antes de confirmar. Não é necessário excluir um produto importante da base; use um produto de teste.

### 09 — Carrinho

Arquivo: `docs/screenshots/09-carrinho.png`

Adicionar um produto, abrir o carrinho e mostrar quantidade, preço unitário, subtotal, total e controles de aumentar, diminuir e remover.

### 10 — Compra finalizada

Arquivo: `docs/screenshots/10-confirmacao-pedido.png`

Finalizar a compra e capturar a tela **Compra realizada com sucesso**, com número do pedido, itens e total.

### 11 — Tema escuro

Arquivo: `docs/screenshots/11-tema-escuro.png`

Clicar em **Escuro** e mostrar a mesma aplicação com o tema escuro ativo.

### 12 — Deploy da API

Arquivo: `docs/screenshots/12-api-render.png`

Abrir no navegador o endpoint público da API, por exemplo `https://SEU-SERVICO.onrender.com/produtos`, mostrando a resposta JSON ou a confirmação de que a API está acessível.

### 13 — Deploy do front-end

Arquivo: `docs/screenshots/13-deploy-vercel.png`

Abrir o endereço público da Vercel com a aplicação funcionando. A URL deve estar visível na barra do navegador.

## Prints extras, se o enunciado pedir tratamento de erros

- `docs/screenshots/14-validacao-formulario.png`: enviar o cadastro vazio e mostrar as mensagens de validação.
- `docs/screenshots/15-produto-esgotado.png`: abrir o produto com estoque zero e mostrar o estado de esgotado.
- `docs/screenshots/16-rota-404.png`: abrir uma rota inexistente e mostrar a tela 404.
- `docs/screenshots/17-api-indisponivel.png`: desligar a API local e mostrar a mensagem de erro com o botão para tentar novamente.

## Ordem mais eficiente para capturar

1. Home.
2. Filtros.
3. Detalhes.
4. Favoritos.
5. Login.
6. Cadastro.
7. Edição.
8. Exclusão.
9. Carrinho.
10. Confirmação do pedido.
11. Tema escuro.
12. Render.
13. Vercel.
14. Prints extras de validação, caso sejam necessários.

## Comandos para organizar os arquivos

Execute na raiz do projeto:

```bash
mkdir -p docs/screenshots
```

Depois de tirar cada captura, salve ou mova os arquivos com os nomes do roteiro. Exemplo:

```bash
mv ~/Downloads/home.png docs/screenshots/01-home-catalogo.png
mv ~/Downloads/filtros.png docs/screenshots/02-filtros-catalogo.png
```

Para conferir os arquivos:

```bash
find docs/screenshots -maxdepth 1 -type f | sort
```

Para versionar as capturas:

```bash
git add README.md docs/screenshots
git commit -m "docs: adiciona README e evidencias do projeto"
git push origin main
```

> Remova o espaço antes de `git commit` se copiar o bloco exatamente. O comando correto é `git commit -m "docs: adiciona README e evidencias do projeto"`.

## Como adicionar prints ao README

Depois de colocar as imagens na pasta `docs/screenshots`, adicione uma seção como esta ao final do README:

```md
## Evidências visuais

### Catálogo

![Página inicial e catálogo](docs/screenshots/01-home-catalogo.png)

### Carrinho e pedido

![Carrinho](docs/screenshots/09-carrinho.png)

![Confirmação do pedido](docs/screenshots/10-confirmacao-pedido.png)
```

Não é necessário colocar todos os prints no README se o professor pedir apenas os arquivos separados. Nesse caso, mantenha a pasta `docs/screenshots` no repositório e entregue o link ou o arquivo compactado conforme a orientação da disciplina.
