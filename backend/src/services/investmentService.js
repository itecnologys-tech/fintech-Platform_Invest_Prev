/**
 * Serviço para cálculos de investimento
 * 
 * Regras de negócio:
 * 1. Taxa de entrada: 0.1% do valor inicial
 * 2. Lucro: 0.8% sobre o valor investido (após taxa de entrada)
 * 3. Taxa de saída: 0.1% do valor com lucro
 * 4. Remuneração diária: 0.2% do total transacionado no dia
 * 5. 3 operações por dia durante 24 meses (30 dias por mês)
 */

// Função para calcular uma operação individual
const calculateOperation = (initialAmount, settings) => {
  // Valores padrão se não forem fornecidos
  const entryFeeRate = settings?.entry_fee || 0.001; // 0.1%
  const exitFeeRate = settings?.exit_fee || 0.001; // 0.1%
  const profitRate = settings?.profit_rate || 0.008; // 0.8%
  
  // Cálculo da taxa de entrada
  const entryFee = initialAmount * entryFeeRate;
  
  // Valor investido (após taxa de entrada)
  const investedAmount = initialAmount - entryFee;
  
  // Cálculo do lucro
  const profit = investedAmount * profitRate;
  
  // Valor bruto (investido + lucro)
  const grossAmount = investedAmount + profit;
  
  // Cálculo da taxa de saída
  const exitFee = grossAmount * exitFeeRate;
  
  // Valor final (após taxa de saída)
  const finalAmount = grossAmount - exitFee;
  
  // Total de taxas
  const totalFees = entryFee + exitFee;
  
  return {
    initialAmount,
    entryFee,
    investedAmount,
    profit,
    grossAmount,
    exitFee,
    finalAmount,
    totalFees
  };
};

// Função para calcular um dia de operações
const calculateDailyOperations = (initialAmount, settings) => {
  const operationsPerDay = settings?.operations_per_day || 3;
  const dailyWithdrawalRate = settings?.daily_withdrawal_rate || 0.002; // 0.2%
  
  let currentAmount = initialAmount;
  let totalTransacted = 0;
  let totalProfit = 0;
  let totalFees = 0;
  const operations = [];
  
  // Realizar operações do dia
  for (let i = 0; i < operationsPerDay; i++) {
    const operation = calculateOperation(currentAmount, settings);
    
    // Adicionar à lista de operações
    operations.push({
      operation_number: i + 1,
      ...operation
    });
    
    // Atualizar valores para a próxima operação
    currentAmount = operation.finalAmount;
    totalTransacted += operation.initialAmount;
    totalProfit += operation.profit;
    totalFees += operation.totalFees;
  }
  
  // Calcular remuneração diária
  const dailyWithdrawal = totalTransacted * dailyWithdrawalRate;
  
  // Valor final do dia (após remuneração)
  const finalAmount = currentAmount - dailyWithdrawal;
  
  return {
    initialAmount,
    finalAmount,
    totalTransacted,
    totalProfit,
    totalFees,
    dailyWithdrawal,
    operations
  };
};

// Função para calcular uma simulação completa
const calculateSimulation = (initialAmountEUR, settings) => {
  const exchangeRate = settings?.exchange_rate || 1.05; // Taxa EUR para USD
  const monthsToSimulate = 24;
  const daysPerMonth = 30;
  
  // Converter EUR para USD
  let initialAmountUSD = initialAmountEUR * exchangeRate;
  
  const simulation = {
    initialAmountEUR,
    initialAmountUSD,
    exchangeRate,
    months: []
  };
  
  // Simular meses
  for (let month = 1; month <= monthsToSimulate; month++) {
    const monthData = {
      month,
      initialAmountUSD,
      days: []
    };
    
    // Simular dias do mês
    for (let day = 1; day <= daysPerMonth; day++) {
      const dayResult = calculateDailyOperations(initialAmountUSD, settings);
      
      // Adicionar resultado do dia
      monthData.days.push({
        day,
        ...dayResult
      });
      
      // Atualizar valor inicial para o próximo dia
      initialAmountUSD = dayResult.finalAmount;
    }
    
    // Calcular valores finais do mês
    monthData.finalAmountUSD = initialAmountUSD;
    monthData.finalAmountEUR = initialAmountUSD / exchangeRate;
    monthData.monthlyProfit = monthData.finalAmountUSD - monthData.initialAmountUSD;
    monthData.monthlyProfitPercentage = (monthData.monthlyProfit / monthData.initialAmountUSD) * 100;
    
    simulation.months.push(monthData);
  }
  
  // Calcular valores finais da simulação
  simulation.finalAmountUSD = initialAmountUSD;
  simulation.finalAmountEUR = initialAmountUSD / exchangeRate;
  simulation.totalProfit = simulation.finalAmountUSD - simulation.initialAmountUSD;
  simulation.totalProfitPercentage = (simulation.totalProfit / simulation.initialAmountUSD) * 100;
  
  return simulation;
};

module.exports = {
  calculateOperation,
  calculateDailyOperations,
  calculateSimulation
}; 