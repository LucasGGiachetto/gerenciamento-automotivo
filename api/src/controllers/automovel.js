const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ... métodos existentes ...

exports.create = async (req, res) => {
    try {
        const { modelo, preco } = req.body;
        const automovel = await prisma.automovel.create({ data: { modelo, preco: parseFloat(preco) } });
        res.status(201).json(automovel);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar automóvel' });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { modelo, preco } = req.body;
        const automovel = await prisma.automovel.update({
            where: { id: parseInt(id) },
            data: { modelo, preco: parseFloat(preco) }
        });
        res.json(automovel);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar automóvel' });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.automovel.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Automóvel deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar automóvel' });
    }
};

exports.getByModelo = async (req, res) => {
    try {
        const { modelo } = req.params;
        const automoveis = await prisma.automovel.findMany({
            where: { modelo: { contains: modelo, mode: 'insensitive' } }
        });
        res.json(automoveis);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar automóveis por modelo' });
    }
};