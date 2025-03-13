const { DataTypes } = require('sequelize');
const { sequelize } = require('./db');
const User = require('./User');

const InvestmentSetting = sequelize.define('InvestmentSetting', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  },
  initial_amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  exchange_rate: {
    type: DataTypes.DECIMAL(10, 6),
    allowNull: false
  },
  entry_fee: {
    type: DataTypes.DECIMAL(5, 4),
    defaultValue: 0.001 // 0.1%
  },
  exit_fee: {
    type: DataTypes.DECIMAL(5, 4),
    defaultValue: 0.001 // 0.1%
  },
  profit_rate: {
    type: DataTypes.DECIMAL(5, 4),
    defaultValue: 0.008 // 0.8%
  },
  daily_withdrawal_rate: {
    type: DataTypes.DECIMAL(5, 4),
    defaultValue: 0.002 // 0.2%
  },
  operations_per_day: {
    type: DataTypes.INTEGER,
    defaultValue: 3
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'investment_settings',
  timestamps: false
});

// Definir relacionamento
InvestmentSetting.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(InvestmentSetting, { foreignKey: 'user_id' });

module.exports = InvestmentSetting; 