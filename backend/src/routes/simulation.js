const express = require('express');
const auth = require('../middleware/auth');
const { Simulation, InvestmentSetting, DailyOperation, Operation } = require('../models');
const { calculateSimulation } = require('../services/investmentService');

const router = express.Router();

// Rota para criar uma nova simulação
router.post('/', auth, async (req, res) => {
  try {
    const { settings_id } = req.body;
    
    // Verificar se as configurações existem
    const settings = await InvestmentSetting.findOne({
      where: { id: settings_id, user_id: req.userId }
    });
    
    if (!settings) {
      return res.status(404).json({ message: 'Configurações não encontradas.' });
    }
    
    // Criar simulação
    const simulation = await Simulation.create({
      user_id: req.userId,
      settings_id,
      status: 'active'
    });
    
    // Calcular simulação
    const simulationData = calculateSimulation(settings.initial_amount, {
      exchange_rate: settings.exchange_rate,
      entry_fee: settings.entry_fee,
      exit_fee: settings.exit_fee,
      profit_rate: settings.profit_rate,
      daily_withdrawal_rate: settings.daily_withdrawal_rate,
      operations_per_day: settings.operations_per_day
    });
    
    // Salvar resultados da simulação no banco de dados
    let dayNumber = 1;
    
    // Para cada mês
    for (const month of simulationData.months) {
      // Para cada dia
      for (const day of month.days) {
        // Criar operação diária
        const dailyOperation = await DailyOperation.create({
          simulation_id: simulation.id,
          day_number: dayNumber,
          date: new Date(simulation.start_date.getTime() + (dayNumber - 1) * 24 * 60 * 60 * 1000),
          initial_amount_usd: day.initialAmount,
          final_amount_usd: day.finalAmount,
          initial_amount_eur: day.initialAmount / settings.exchange_rate,
          final_amount_eur: day.finalAmount / settings.exchange_rate,
          total_profit: day.totalProfit,
          total_fees: day.totalFees,
          daily_withdrawal: day.dailyWithdrawal
        });
        
        // Criar operações individuais
        for (const op of day.operations) {
          await Operation.create({
            daily_operation_id: dailyOperation.id,
            operation_number: op.operation_number,
            initial_amount: op.initialAmount,
            entry_fee: op.entryFee,
            invested_amount: op.investedAmount,
            profit: op.profit,
            gross_amount: op.grossAmount,
            exit_fee: op.exitFee,
            final_amount: op.finalAmount
          });
        }
        
        dayNumber++;
      }
    }
    
    // Atualizar simulação com data de término
    simulation.end_date = new Date(simulation.start_date.getTime() + (dayNumber - 1) * 24 * 60 * 60 * 1000);
    await simulation.save();
    
    res.status(201).json({
      message: 'Simulação criada com sucesso.',
      simulation: {
        id: simulation.id,
        start_date: simulation.start_date,
        end_date: simulation.end_date,
        status: simulation.status,
        summary: {
          initialAmountEUR: simulationData.initialAmountEUR,
          finalAmountEUR: simulationData.finalAmountEUR,
          totalProfit: simulationData.totalProfit,
          totalProfitPercentage: simulationData.totalProfitPercentage
        }
      }
    });
  } catch (error) {
    console.error('Erro ao criar simulação:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para listar simulações do usuário
router.get('/', auth, async (req, res) => {
  try {
    const simulations = await Simulation.findAll({
      where: { user_id: req.userId },
      include: [
        {
          model: InvestmentSetting,
          attributes: ['initial_amount', 'exchange_rate']
        }
      ],
      order: [['created_at', 'DESC']]
    });
    
    res.json(simulations);
  } catch (error) {
    console.error('Erro ao listar simulações:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para obter detalhes de uma simulação
router.get('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const simulation = await Simulation.findOne({
      where: { id, user_id: req.userId },
      include: [
        {
          model: InvestmentSetting,
          attributes: ['initial_amount', 'exchange_rate', 'entry_fee', 'exit_fee', 'profit_rate', 'daily_withdrawal_rate', 'operations_per_day']
        }
      ]
    });
    
    if (!simulation) {
      return res.status(404).json({ message: 'Simulação não encontrada.' });
    }
    
    // Buscar operações diárias
    const dailyOperations = await DailyOperation.findAll({
      where: { simulation_id: id },
      order: [['day_number', 'ASC']],
      limit: 30 // Limitar para não sobrecarregar a resposta
    });
    
    res.json({
      simulation,
      dailyOperations
    });
  } catch (error) {
    console.error('Erro ao buscar simulação:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para obter detalhes de um dia específico
router.get('/:id/day/:dayNumber', auth, async (req, res) => {
  try {
    const { id, dayNumber } = req.params;
    
    // Verificar se a simulação pertence ao usuário
    const simulation = await Simulation.findOne({
      where: { id, user_id: req.userId }
    });
    
    if (!simulation) {
      return res.status(404).json({ message: 'Simulação não encontrada.' });
    }
    
    // Buscar operação diária
    const dailyOperation = await DailyOperation.findOne({
      where: { simulation_id: id, day_number: dayNumber }
    });
    
    if (!dailyOperation) {
      return res.status(404).json({ message: 'Dia não encontrado.' });
    }
    
    // Buscar operações individuais
    const operations = await Operation.findAll({
      where: { daily_operation_id: dailyOperation.id },
      order: [['operation_number', 'ASC']]
    });
    
    res.json({
      dailyOperation,
      operations
    });
  } catch (error) {
    console.error('Erro ao buscar dia:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para cancelar uma simulação
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const simulation = await Simulation.findOne({
      where: { id, user_id: req.userId }
    });
    
    if (!simulation) {
      return res.status(404).json({ message: 'Simulação não encontrada.' });
    }
    
    simulation.status = 'cancelled';
    await simulation.save();
    
    res.json({
      message: 'Simulação cancelada com sucesso.',
      simulation
    });
  } catch (error) {
    console.error('Erro ao cancelar simulação:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

module.exports = router; 