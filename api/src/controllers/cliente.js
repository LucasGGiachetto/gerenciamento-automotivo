const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ... métodos existentes ...

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome } = req.body;
        const cliente = await prisma.cliente.update({
            where: { id: parseInt(id) },
            data: { nome }
        });
        res.json(cliente);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar cliente' });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.cliente.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Cliente deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar cliente' });
    }
};