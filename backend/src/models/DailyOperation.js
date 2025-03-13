const { DataTypes } = require('sequelize');
const { sequelize } = require('./db');
const Simulation = require('./Simulation');

const DailyOperation = sequelize.define('DailyOperation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  simulation_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Simulation,
      key: 'id'
    }
  },
  day_number: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  initial_amount_usd: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  final_amount_usd: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  initial_amount_eur: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  final_amount_eur: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  total_profit: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  total_fees: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  daily_withdrawal: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'daily_operations',
  timestamps: false
});

// Definir relacionamento
DailyOperation.belongsTo(Simulation, { foreignKey: 'simulation_id' });
Simulation.hasMany(DailyOperation, { foreignKey: 'simulation_id' });

module.exports = DailyOperation; 