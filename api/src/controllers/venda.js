const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ... métodos existentes ...

exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        const venda = await prisma.venda.findUnique({
            where: { id: parseInt(id) },
            include: { automovel: true, cliente: true, concessionaria: true }
        });
        venda ? res.json(venda) : res.status(404).json({ error: 'Venda não encontrada' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar venda' });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantidade } = req.body;
        const venda = await prisma.venda.update({
            where: { id: parseInt(id) },
            data: { quantidade: parseInt(quantidade) }
        });
        res.json(venda);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar venda' });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.venda.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Venda deletada com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar venda' });
    }
};

exports.getByCliente = async (req, res) => {
    try {
        const { clienteId } = req.params;
        const vendas = await prisma.venda.findMany({
            where: { id_cliente: parseInt(clienteId) },
            include: { automovel: true, concessionaria: true }
        });
        res.json(vendas);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar vendas do cliente' });
    }
};

exports.getByConcessionaria = async (req, res) => {
    try {
        const { concessionariaId } = req.params;
        const vendas = await prisma.venda.findMany({
            where: { id_concessionaria: parseInt(concessionariaId) },
            include: { automovel: true, cliente: true }
        });
        res.json(vendas);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar vendas da concessionária' });
    }
};