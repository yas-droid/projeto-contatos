import ContatoService from '../services/contatoService.js';
const service = new ContatoService();
function validarContato(nome, email, telefone) {
 if (!nome || nome.trim() === '') {
 return 'O nome é obrigatório.';
 }
 if (!email || email.trim() === '') {
 return 'O email é obrigatório.';
 }
 if (!email.includes('@')) {
 return 'Informe um email válido.';
 }
 if (!telefone || telefone.trim() === '') {
 return 'O telefone é obrigatório.';
 }
 return null;
}
class ContatoController {
 async listar(req, res) {
 try {
 const contatos = await service.listar();
 res.json(contatos);
 } catch (erro) {
 res.status(500).json({ erro: 'Erro ao listar contatos.' });
 }
 }
 async criar(req, res) {
 try {
 const { nome, email, telefone } = req.body;
 const erroValidacao = validarContato(nome, email, telefone);
 if (erroValidacao) {
 return res.status(400).json({ erro: erroValidacao });
 }
 const novoContato = await service.criar(
 nome.trim(),
 email.trim(),
 telefone.trim()
 );
 res.status(201).json(novoContato);
 } catch (erro) {
 res.status(500).json({ erro: 'Erro ao cadastrar contato.' });
 }
 }
 async editar(req, res) {
 try {
 const { id } = req.params;
 const { nome, email, telefone } = req.body;
 const erroValidacao = validarContato(nome, email, telefone);
 if (erroValidacao) {
 return res.status(400).json({ erro: erroValidacao });
 }
 const atualizado = await service.editar(
 id,
 nome.trim(),
 email.trim(),
 telefone.trim()
 );
 if (!atualizado) {
 return res.status(404).json({ erro: 'Contato não encontrado.' });
 }
 res.json({ mensagem: 'Contato atualizado com sucesso.' });
 } catch (erro) {
 res.status(500).json({ erro: 'Erro ao editar contato.' });
 }
 }
 async excluir(req, res) {
 try {
 const { id } = req.params;
 const excluido = await service.excluir(id);
 if (!excluido) {
 return res.status(404).json({ erro: 'Contato não encontrado.' });
 }
 res.json({ mensagem: 'Contato excluído com sucesso.' });
 } catch (erro) {
 res.status(500).json({ erro: 'Erro ao excluir contato.' });
 }
 }
}
export default ContatoController;
