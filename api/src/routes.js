const express = require('express');
const router = express.Router();

const concessionarias = require('../controllers/concessionarias');
const automoveis = require('../controllers/automoveis');
const areas = require('../controllers/areas');
const clientes = require('../controllers/clientes');
const alocacoes = require('../controllers/alocacoes');
const vendas = require('../controllers/vendas');

// Concessionárias
router.get('/concessionarias', concessionarias.getAll);
router.get('/concessionarias/:id', concessionarias.getById);
router.post('/concessionarias', concessionarias.create);
router.put('/concessionarias/:id', concessionarias.update);
router.delete('/concessionarias/:id', concessionarias.delete);

// Automóveis
router.get('/automoveis', automoveis.getAll);
router.get('/automoveis/:id', automoveis.getById);
router.post('/automoveis', automoveis.create);
router.put('/automoveis/:id', automoveis.update);
router.delete('/automoveis/:id', automoveis.delete);
router.get('/automoveis/modelo/:modelo', automoveis.getByModelo);

// Áreas
router.get('/areas', areas.getAll);
router.get('/areas/:id', areas.getById);
router.post('/areas', areas.create);
router.put('/areas/:id', areas.update);
router.delete('/areas/:id', areas.delete);
router.get('/areas/:id/automoveis', areas.getAutomoveisByArea);

// Clientes
router.get('/clientes', clientes.getAll);
router.get('/clientes/:id', clientes.getById);
router.post('/clientes', clientes.create);
router.put('/clientes/:id', clientes.update);
router.delete('/clientes/:id', clientes.delete);

// Alocações
router.get('/alocacoes', alocacoes.getAll);
router.get('/alocacoes/:id', alocacoes.getById);
router.post('/alocacoes', alocacoes.create);
router.put('/alocacoes/:id', alocacoes.update);
router.delete('/alocacoes/:id', alocacoes.delete);
router.get('/alocacoes/area/:areaId', alocacoes.getByArea);
router.get('/alocacoes/concessionaria/:concessionariaId', alocacoes.getByConcessionaria);
router.get('/patio', alocacoes.getPatioView);
router.get('/patio/area/:areaId', alocacoes.getPatioByArea);

// Vendas
router.get('/vendas', vendas.getAll);
router.get('/vendas/:id', vendas.getById);
router.post('/vendas', vendas.create);
router.put('/vendas/:id', vendas.update);
router.delete('/vendas/:id', vendas.delete);
router.get('/vendas/cliente/:clienteId', vendas.getByCliente);
router.get('/vendas/concessionaria/:concessionariaId', vendas.getByConcessionaria);

module.exports = router;