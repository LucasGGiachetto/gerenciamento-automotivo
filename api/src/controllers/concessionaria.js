const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAll = async (req, res) => {
    try {
        const concessionarias = await prisma.concessionaria.findMany();
        res.json(concessionarias);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar concessionárias' });
    }
};

exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        const concessionaria = await prisma.concessionaria.findUnique({
            where: { id: parseInt(id) }
        });
        concessionaria ? res.json(concessionaria) : res.status(404).json({ error: 'Concessionária não encontrada' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar concessionária' });
    }
};