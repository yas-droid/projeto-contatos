import pool from '../database/conexao.js';
import Contato from '../models/Contato.js';
class ContatoService {
 async listar() {
 const [linhas] = await pool.execute(`
 SELECT id, nome, email, telefone
 FROM contatos
 ORDER BY id DESC
 `);
 return linhas;
 }
 async criar(nome, email, telefone) {
 const [resultado] = await pool.execute(
 `
 INSERT INTO contatos (nome, email, telefone)
 VALUES (?, ?, ?)
 `,
 [nome, email, telefone]
 );
 return new Contato(resultado.insertId, nome, email, telefone);
 }
 async editar(id, nome, email, telefone) {
 const [resultado] = await pool.execute(
 `
 UPDATE contatos
 SET nome = ?, email = ?, telefone = ?
 WHERE id = ?
 `,
 [nome, email, telefone, id]
 );
 return resultado.affectedRows > 0;
 }
 async excluir(id) {
 const [resultado] = await pool.execute(
 `
 DELETE FROM contatos
 WHERE id = ?
 `,
 [id]
 );
 return resultado.affectedRows > 0;
 }
}
export default ContatoService;