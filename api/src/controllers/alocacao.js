const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ... métodos existentes ...

exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        const alocacao = await prisma.alocacao.findUnique({
            where: { id: parseInt(id) },
            include: { area: true, automovel: true, concessionaria: true }
        });
        alocacao ? res.json(alocacao) : res.status(404).json({ error: 'Alocação não encontrada' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar alocação' });
    }
};

exports.create = async (req, res) => {
    try {
        const { id_area, id_automovel, id_concessionaria, quantidade } = req.body;
        const alocacao = await prisma.alocacao.create({
            data: {
                id_area: parseInt(id_area),
                id_automovel: parseInt(id_automovel),
                id_concessionaria: parseInt(id_concessionaria),
                quantidade: parseInt(quantidade)
            }
        });
        res.status(201).json(alocacao);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar alocação' });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantidade } = req.body;
        const alocacao = await prisma.alocacao.update({
            where: { id: parseInt(id) },
            data: { quantidade: parseInt(quantidade) }
        });
        res.json(alocacao);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar alocação' });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.alocacao.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Alocação deletada com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar alocação' });
    }
};

exports.getByConcessionaria = async (req, res) => {
    try {
        const { concessionariaId } = req.params;
        const alocacoes = await prisma.alocacao.findMany({
            where: { id_concessionaria: parseInt(concessionariaId) },
            include: { area: true, automovel: true }
        });
        res.json(alocacoes);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar alocações da concessionária' });
    }
};

exports.getPatioByArea = async (req, res) => {
    try {
        const { areaId } = req.params;
        const alocacoes = await prisma.alocacao.findMany({
            where: { id_area: parseInt(areaId) },
            include: { automovel: true, concessionaria: true }
        });
        res.json(alocacoes);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar detalhes da área' });
    }
};