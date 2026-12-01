
# Web1 Store

Este projeto é uma API de produtos desenvolvida durante as aulas de Informática para a Internet.

A API permite cadastrar, consultar, atualizar e excluir produtos, além de realizar buscas por nome e categoria.

## Tecnologias utilizadas

- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JavaScript

## Como executar o projeto

Primeiro, instale as dependências:

```bash
npm install
```

Configure o arquivo `.env` com a conexão do banco de dados.

Depois, inicie o servidor:

```bash
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

## Rotas disponíveis

| Método | Rota | O que faz |
|---|---|---|
| GET | /produtos | Mostra todos os produtos |
| GET | /produtos/:id | Busca um produto pelo ID |
| POST | /produtos | Cadastra um produto |
| PUT | /produtos/:id | Atualiza todos os dados |
| PATCH | /produtos/:id | Atualiza apenas alguns dados |
| DELETE | /produtos/:id | Exclui um produto |

## Como fazer buscas

Também é possível pesquisar os produtos usando filtros.

**Por categoria:**
`/produtos?categoria=informatica`

**Pelo nome:**
`/produtos?busca=mouse`

**Usando os dois filtros:**
`/produtos?categoria=informatica&busca=mouse`

## Respostas da API

A API utiliza os seguintes códigos:

- 200 – Operação realizada.
- 201 – Produto cadastrado.
- 204 – Produto excluído.
- 400 – ID inválido.
- 404 – Produto não encontrado.
- 422 – Dados enviados incorretamente.


