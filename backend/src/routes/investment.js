const express = require('express');
const auth = require('../middleware/auth');
const { InvestmentSetting } = require('../models');

const router = express.Router();

// Rota para criar/atualizar configurações de investimento
router.post('/settings', auth, async (req, res) => {
  try {
    const {
      initial_amount,
      exchange_rate,
      entry_fee,
      exit_fee,
      profit_rate,
      daily_withdrawal_rate,
      operations_per_day
    } = req.body;
    
    // Verificar se já existe configuração para o usuário
    let settings = await InvestmentSetting.findOne({
      where: { user_id: req.userId }
    });
    
    if (settings) {
      // Atualizar configuração existente
      settings.initial_amount = initial_amount || settings.initial_amount;
      settings.exchange_rate = exchange_rate || settings.exchange_rate;
      settings.entry_fee = entry_fee !== undefined ? entry_fee : settings.entry_fee;
      settings.exit_fee = exit_fee !== undefined ? exit_fee : settings.exit_fee;
      settings.profit_rate = profit_rate !== undefined ? profit_rate : settings.profit_rate;
      settings.daily_withdrawal_rate = daily_withdrawal_rate !== undefined ? daily_withdrawal_rate : settings.daily_withdrawal_rate;
      settings.operations_per_day = operations_per_day || settings.operations_per_day;
      
      await settings.save();
    } else {
      // Criar nova configuração
      settings = await InvestmentSetting.create({
        user_id: req.userId,
        initial_amount,
        exchange_rate,
        entry_fee: entry_fee !== undefined ? entry_fee : 0.001,
        exit_fee: exit_fee !== undefined ? exit_fee : 0.001,
        profit_rate: profit_rate !== undefined ? profit_rate : 0.008,
        daily_withdrawal_rate: daily_withdrawal_rate !== undefined ? daily_withdrawal_rate : 0.002,
        operations_per_day: operations_per_day || 3
      });
    }
    
    res.json({
      message: 'Configurações de investimento salvas com sucesso.',
      settings
    });
  } catch (error) {
    console.error('Erro ao salvar configurações:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para obter configurações de investimento
router.get('/settings', auth, async (req, res) => {
  try {
    const settings = await InvestmentSetting.findOne({
      where: { user_id: req.userId }
    });
    
    if (!settings) {
      return res.status(404).json({ message: 'Configurações não encontradas.' });
    }
    
    res.json(settings);
  } catch (error) {
    console.error('Erro ao buscar configurações:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para calcular simulação rápida
router.post('/quick-simulation', auth, async (req, res) => {
  try {
    const { initial_amount, exchange_rate } = req.body;
    
    // Importar serviço de cálculo
    const { calculateSimulation } = require('../services/investmentService');
    
    // Configurações para a simulação
    const settings = {
      exchange_rate: exchange_rate || 1.05,
      entry_fee: 0.001,
      exit_fee: 0.001,
      profit_rate: 0.008,
      daily_withdrawal_rate: 0.002,
      operations_per_day: 3
    };
    
    // Calcular simulação
    const simulation = calculateSimulation(initial_amount, settings);
    
    res.json(simulation);
  } catch (error) {
    console.error('Erro ao calcular simulação:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

module.exports = router; 