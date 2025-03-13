const bcrypt = require('bcryptjs');
const { User } = require('./src/models');
const { sequelize } = require('./src/models/db');

async function createAdminUser() {
  try {
    // Verificar se o usuário já existe
    const existingUser = await User.findOne({ where: { email: 'admin@example.com' } });
    
    if (existingUser) {
      console.log('Usuário administrador já existe!');
      return;
    }
    
    // Gerar hash da senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('abc@1234', salt);
    
    // Criar usuário administrador
    const adminUser = await User.create({
      name: 'Administrador',
      email: 'admin@example.com',
      password: hashedPassword,
      email_verified: true // Já verificado
    });
    
    console.log('Usuário administrador criado com sucesso!');
    console.log('Email: admin@example.com');
    console.log('Senha: abc@1234');
    
  } catch (error) {
    console.error('Erro ao criar usuário administrador:', error);
  } finally {
    // Fechar conexão com o banco de dados
    await sequelize.close();
  }
}

// Executar a função
createAdminUser(); 