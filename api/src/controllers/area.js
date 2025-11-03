const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ... métodos existentes ...

exports.create = async (req, res) => {
    try {
        const { descricao } = req.body;
        const area = await prisma.area.create({ data: { descricao } });
        res.status(201).json(area);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar área' });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { descricao } = req.body;
        const area = await prisma.area.update({
            where: { id: parseInt(id) },
            data: { descricao }
        });
        res.json(area);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar área' });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.area.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Área deletada com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar área' });
    }
};