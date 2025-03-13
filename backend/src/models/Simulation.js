const { DataTypes } = require('sequelize');
const { sequelize } = require('./db');
const User = require('./User');
const InvestmentSetting = require('./InvestmentSetting');

const Simulation = sequelize.define('Simulation', {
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
  settings_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: InvestmentSetting,
      key: 'id'
    }
  },
  start_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  end_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'active'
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
  tableName: 'simulations',
  timestamps: false
});

// Definir relacionamentos
Simulation.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Simulation, { foreignKey: 'user_id' });

Simulation.belongsTo(InvestmentSetting, { foreignKey: 'settings_id' });
InvestmentSetting.hasMany(Simulation, { foreignKey: 'settings_id' });

module.exports = Simulation; 