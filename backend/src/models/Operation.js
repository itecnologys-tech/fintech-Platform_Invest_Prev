const { DataTypes } = require('sequelize');
const { sequelize } = require('./db');
const DailyOperation = require('./DailyOperation');

const Operation = sequelize.define('Operation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  daily_operation_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: DailyOperation,
      key: 'id'
    }
  },
  operation_number: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  initial_amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  entry_fee: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  invested_amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  profit: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  gross_amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  exit_fee: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  final_amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'operations',
  timestamps: false
});

// Definir relacionamento
Operation.belongsTo(DailyOperation, { foreignKey: 'daily_operation_id' });
DailyOperation.hasMany(Operation, { foreignKey: 'daily_operation_id' });

module.exports = Operation; 