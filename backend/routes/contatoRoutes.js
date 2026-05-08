import express from 'express';
import ContatoController from '../controllers/contatoController.js';
const router = express.Router();
const controller = new ContatoController();
router.get('/contatos', controller.listar);
router.post('/contatos', controller.criar);
router.put('/contatos/:id', controller.editar);
router.delete('/contatos/:id', controller.excluir);
export default router;