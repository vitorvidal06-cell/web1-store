
import {
  buscarTodosProdutos,
  buscarPorId,
  cadastrarProduto,
  atualizarProduto,
  excluirProduto,
} from "../repositories/produtoRepository.js";

function formatarProduto(produto) {
  if (!produto) return produto;

  const { createdAt, updatedAt, ...dados } = produto;

  return {
    ...dados,
    preco: Number(produto.preco),
  };
}

async function buscarProdutos(req, res) {
  const { categoria, busca } = req.query;

  if (
    (categoria !== undefined && typeof categoria !== "string") ||
    (busca !== undefined && typeof busca !== "string")
  ) {
    return res.status(422).json({ erro: "Filtros inválidos." });
  }

  const produtos = await buscarTodosProdutos({
    ...(categoria?.trim() && { categoria: categoria.trim() }),
    ...(busca?.trim() && { busca: busca.trim() }),
  });

  return res.json(produtos.map(formatarProduto));
}

async function buscarProdutoPorId(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0)
    return res.status(400).json({ erro: "ID inválido." });

  const produto = await buscarPorId(id);

  if (!produto)
    return res.status(404).json({ erro: "Produto não encontrado." });

  return res.json(formatarProduto(produto));
}

async function salvarProduto(req, res) {
  const { nome, preco, categoria } = req.body || {};

  if (
    typeof nome !== "string" || !nome.trim() ||
    typeof preco !== "number" || !Number.isFinite(preco) || preco < 0 ||
    typeof categoria !== "string" || !categoria.trim()
  ) {
    return res.status(422).json({ erro: "Dados inválidos!" });
  }

  const produto = await cadastrarProduto({
    nome: nome.trim(),
    preco,
    categoria: categoria.trim(),
  });

  return res.status(201).json(formatarProduto(produto));
}

async function atualizarProdutoCompleto(req, res) {
  const id = Number(req.params.id);
  const { nome, preco, categoria } = req.body || {};

  if (!Number.isInteger(id) || id <= 0)
    return res.status(400).json({ erro: "ID inválido." });

  if (
    typeof nome !== "string" || !nome.trim() ||
    typeof preco !== "number" || !Number.isFinite(preco) || preco < 0 ||
    typeof categoria !== "string" || !categoria.trim()
  ) {
    return res.status(422).json({ erro: "Dados inválidos ou incompletos." });
  }

  if (!await buscarPorId(id))
    return res.status(404).json({ erro: "Produto não encontrado." });

  await atualizarProduto(id, {
    nome: nome.trim(),
    preco,
    categoria: categoria.trim(),
  });

  return res.json(formatarProduto(await buscarPorId(id)));
}

async function atualizarProdutoParcial(req, res) {
  const id = Number(req.params.id);
  const dados = req.body;
  const permitidos = ["nome", "preco", "categoria"];

  if (!Number.isInteger(id) || id <= 0)
    return res.status(400).json({ erro: "ID inválido." });

  if (
    !dados || typeof dados !== "object" ||
    Array.isArray(dados) || !Object.keys(dados).length ||
    Object.keys(dados).some(campo => !permitidos.includes(campo))
  ) {
    return res.status(422).json({ erro: "Corpo inválido ou campos não permitidos." });
  }

  if (
    (dados.nome !== undefined && (typeof dados.nome !== "string" || !dados.nome.trim())) ||
    (dados.preco !== undefined && (typeof dados.preco !== "number" || !Number.isFinite(dados.preco) || dados.preco < 0)) ||
    (dados.categoria !== undefined && (typeof dados.categoria !== "string" || !dados.categoria.trim()))
  ) {
    return res.status(422).json({ erro: "Dados inválidos." });
  }

  if (!await buscarPorId(id))
    return res.status(404).json({ erro: "Produto não encontrado." });

  const atualizacao = { ...dados };

  if (atualizacao.nome !== undefined) atualizacao.nome = atualizacao.nome.trim();
  if (atualizacao.categoria !== undefined) atualizacao.categoria = atualizacao.categoria.trim();

  await atualizarProduto(id, atualizacao);

  return res.json(formatarProduto(await buscarPorId(id)));
}

async function removerProduto(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0)
    return res.status(400).json({ erro: "ID inválido." });

  if (!await buscarPorId(id))
    return res.status(404).json({ erro: "Produto não encontrado." });

  await excluirProduto(id);

  return res.status(204).send();
}

export {
  buscarProdutos,
  buscarProdutoPorId,
  salvarProduto,
  atualizarProdutoCompleto,
  atualizarProdutoParcial,
  removerProduto,
};
