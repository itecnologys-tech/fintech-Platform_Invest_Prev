const express = require('express');
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');
const { User } = require('../models');

const router = express.Router();

// Rota para obter informações do usuário atual
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password', 'reset_token', 'reset_token_expiry', 'verification_token'] }
    });
    
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para atualizar informações do usuário
router.put('/update', auth, async (req, res) => {
  try {
    const { name } = req.body;
    
    const user = await User.findByPk(req.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    
    // Atualizar campos
    if (name) user.name = name;
    
    await user.save();
    
    res.json({
      message: 'Informações atualizadas com sucesso.',
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para alterar senha
router.put('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    const user = await User.findByPk(req.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    
    // Verificar senha atual
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Senha atual incorreta.' });
    }
    
    // Gerar hash da nova senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    
    // Atualizar senha
    user.password = hashedPassword;
    await user.save();
    
    res.json({ message: 'Senha alterada com sucesso.' });
  } catch (error) {
    console.error('Erro ao alterar senha:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

module.exports = router; 