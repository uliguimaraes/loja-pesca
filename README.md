# Pesca Total

Aplicação web de uma loja de artigos para pesca, desenvolvida com React e Vite. O sistema permite consultar produtos, filtrar e ordenar o catálogo, visualizar detalhes, favoritar itens, montar um carrinho, finalizar pedidos e administrar o cadastro de produtos após o login.

## Demonstração

- Front-end: **https://loja-pesca.vercel.app/**
- API: **https://loja-pesca.onrender.com**
- Repositório: [github.com/uliguimaraes/loja-pesca](https://github.com/uliguimaraes/loja-pesca)


## Funcionalidades

- Listagem de produtos consumidos por uma API REST.
- Busca por nome, filtro por categoria e ordenação por preço.
- Paginação do catálogo.
- Página de detalhes do produto.
- Cadastro, edição e exclusão de produtos.
- Confirmação antes da exclusão de um produto.
- Login de administrador e proteção das rotas de cadastro e edição.
- Favoritos persistidos no navegador.
- Carrinho com aumento, diminuição, remoção e limpeza de itens.
- Validação do estoque antes da finalização da compra.
- Criação de pedido e atualização do estoque na API.
- Página de confirmação do pedido.
- Tema claro e escuro.
- Tratamento de carregamento, erros de API, produto inexistente e rota 404.
- Layout responsivo e recursos básicos de acessibilidade, como rótulos de formulário, foco visível, mensagens de erro e navegação por teclado.

## Tecnologias

- React 19
- Vite
- React Router
- Tailwind CSS
- JSON Server
- Render, para hospedagem da API
- Vercel, para hospedagem do front-end

## Estrutura principal

```text
public/img/          Imagens dos produtos
src/components/      Componentes reutilizáveis da interface
src/context/         Contextos de autenticação, carrinho, favoritos e tema
src/hooks/           Hooks personalizados
src/pages/           Páginas e rotas da aplicação
src/services/        Comunicação com a API
db.json              Dados da API JSON Server
vercel.json          Rewrite para o React Router na Vercel
```

## Pré-requisitos

- Node.js 18 ou superior.
- npm.

## Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/uliguimaraes/loja-pesca.git
cd loja-pesca
npm install
```

Crie o arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3001
```

O arquivo `.env` define o endereço da API que será usado pelo front-end. Em produção, ele deve receber a URL pública da API publicada no Render.

## Execução local

Abra dois terminais.

No primeiro, inicie a API:

```bash
npm run server
```

A API ficará disponível em `http://localhost:3001`.

No segundo, inicie o front-end:

```bash
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`.

Para testar uma versão de produção do front-end:

```bash
npm run build
npm run preview
```

## Comandos disponíveis

| Comando | Função |
| --- | --- |
| `npm run dev` | Inicia o front-end em modo de desenvolvimento. |
| `npm run server` | Inicia o JSON Server local usando `db.json` na porta 3001. |
| `npm run build` | Gera a versão de produção do front-end. |
| `npm run preview` | Serve localmente a versão gerada em `dist/`. |
| `npm run server:prod` | Inicia a API em produção usando a porta fornecida pelo ambiente. |

## Acesso de teste

O projeto possui um usuário de demonstração no arquivo `db.json`:

```text
E-mail: admin@pescatotal.com
Senha: 123456
```

Esse acesso é somente para demonstração acadêmica. A autenticação atual consulta os dados do JSON Server e não deve ser utilizada como autenticação real em um sistema de produção.

## API

A API é baseada no JSON Server e possui os seguintes recursos principais:

- `GET /produtos`
- `GET /produtos/:id`
- `POST /produtos`
- `PUT /produtos/:id`
- `PATCH /produtos/:id`
- `DELETE /produtos/:id`
- `GET /usuarios`
- `POST /pedidos`
- `GET /pedidos/:id`

Os dados iniciais ficam em `db.json`. Durante o desenvolvimento, as imagens dos produtos são carregadas a partir da pasta `public/img` publicada no GitHub.

## Deploy

### API no Render

Crie um serviço web apontando para o repositório e configure:

- **Build command:** `npm install`
- **Start command:** `npm run server:prod`
- **Environment:** Node

O script `server:prod` usa a variável `PORT` fornecida pelo Render e inicia o JSON Server aceitando conexões externas.

Depois do deploy, teste a API acessando, por exemplo:

```text
https://SEU-SERVICO.onrender.com/produtos
```

### Front-end na Vercel

Importe o repositório na Vercel e configure:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variable:** `VITE_API_URL=https://SEU-SERVICO.onrender.com`

O arquivo `vercel.json` redireciona as rotas do React Router para `index.html`, permitindo abrir diretamente páginas como `/produto/1`, `/carrinho` e `/login`.

## Uso de inteligência artificial

A inteligência artificial foi utilizada como apoio, sem substituir a autoria e a validação do projeto.

### Geração das imagens dos produtos

Foi utilizado o Gemini para gerar as imagens dos produtos da API. Prompt utilizado:

> Foto de produto de estúdio de uma vara de pesca de carbono 1,80m (duas partes), fundo limpo cinza-azulado suave, iluminação profissional, alta resolução, sem textos, rótulos ou marcas d'água, 1024x1024.

As imagens foram adaptadas e organizadas na pasta `public/img` e associadas aos produtos no arquivo `db.json`.

### Apoio técnico e deploy

Foi utilizado o Claude para auxiliar na publicação da API no Render e do front-end na Vercel, além de revisar tecnicamente o enunciado do trabalho, identificar erros críticos de código e estrutura e sugerir boas práticas de organização.

As sugestões foram analisadas, aplicadas quando adequadas e testadas no projeto. A validação final da aplicação, dos dados, das configurações e dos deploys foi realizada pelo autor.

## Capturas de tela

As capturas abaixo seguem a ordem do fluxo solicitado no enunciado.

### 1. Home com listagem e produto esgotado

![Home com listagem, produto esgotado e estoque baixo](docs/screenshots/01-home-catalogo.png)

### 2. Home em tela de celular

![Home em viewport de celular](docs/screenshots/02-home-mobile.png)

### 3. Detalhes de um produto

![Detalhes de um produto](docs/screenshots/03-detalhes-produto.png)

### 4. Cadastro preenchido corretamente

![Formulário de cadastro preenchido](docs/screenshots/06-cadastro-preenchido.png)

### 5. Cadastro com erros de validação

![Mensagens de validação do cadastro](docs/screenshots/07-cadastro-erros.png)

### 6. Edição de produto existente

![Formulário de edição de produto](docs/screenshots/07-edicao-produto.png)

### 7. Confirmação de exclusão

![Modal de confirmação de exclusão](docs/screenshots/08-confirmacao-exclusao.png)

### 8. Carrinho com itens

![Carrinho com item e total da compra](docs/screenshots/09-carrinho.png)

### 9. Carrinho com estoque máximo atingido

![Mensagem de estoque máximo atingido](docs/screenshots/10-carrinho-estoque-maximo.png)

### 10. Estado de erro da API

![Mensagem exibida quando a API está indisponível](docs/screenshots/11-api-erro.png)

### 11. Página 404

![Página 404 para rota inexistente](docs/screenshots/12-rota-404.png)

### 12. Login e cabeçalho com usuário logado

![Tela de login](docs/screenshots/05-login.png)

### Evidências adicionais

![Compra finalizada](docs/screenshots/10-confirmacao-pedido.png)

![Tema escuro](docs/screenshots/11-tema-escuro.png)

![API publicada no Render](docs/screenshots/12-api-render.png)

![Front-end publicado na Vercel](docs/screenshots/13-deploy-vercel.png)

## Observações

- O arquivo `.env` deve conter a URL correta da API em cada ambiente.
- Não coloque chaves privadas ou senhas reais em arquivos versionados.
- A senha presente em `db.json` é apenas um dado de teste acadêmico.
- O projeto foi validado com `npm run build`.

## Autor

Ulisses Fernandes Guimarães
