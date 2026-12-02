const Database = require('better-sqlite3');

const db = new Database('livraria.db');

db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS livros (
    id TEXT PRIMARY KEY,
    titulo TEXT NOT NULL,
    autor TEXT NOT NULL,
    preco REAL NOT NULL
  );

  CREATE TABLE IF NOT EXISTS carrinho (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    livro_id TEXT NOT NULL UNIQUE,
    quantidade INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (livro_id) REFERENCES livros(id)
  );
`);

const inserir = db.prepare('INSERT OR IGNORE INTO livros (id, titulo, autor, preco) VALUES (?, ?, ?, ?)');

inserir.run('it-a-coisa', 'It: A Coisa', 'Stephen King', 89.90);
inserir.run('dracula', 'Drácula', 'Bram Stoker', 45.00);
inserir.run('chamado-cthulhu', 'O Chamado de Cthulhu', 'H.P. Lovecraft', 34.90);

const adicionarAoCarrinho = db.prepare(`
  INSERT INTO carrinho (livro_id, quantidade)
  VALUES (?, ?)
  ON CONFLICT(livro_id) DO UPDATE SET quantidade = quantidade + excluded.quantidade
`);

const listarCarrinho = db.prepare(`
  SELECT 
    c.livro_id AS livroId,
    l.titulo,
    l.preco,
    c.quantidade,
    ROUND(l.preco * c.quantidade, 2) AS subtotal
  FROM carrinho c
  JOIN livros l ON c.livro_id = l.id
`);

const removerDoCarrinho = db.prepare(`
  DELETE FROM carrinho WHERE livro_id = ?
`);

const limparCarrinho = db.prepare(`
  DELETE FROM carrinho
`);


db.adicionarAoCarrinho = adicionarAoCarrinho;
db.listarCarrinho = listarCarrinho;
db.removerDoCarrinho = removerDoCarrinho;
db.limparCarrinho = limparCarrinho;

console.log('Banco de dados livraria.db conectado e inicializado com carrinho e livros de terror!');

module.exports = db;
