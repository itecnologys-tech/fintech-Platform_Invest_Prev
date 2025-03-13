const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { User } = require('../models');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../services/emailService');

const router = express.Router();

// Rota para registro de usuário
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Verificar se o email já está em uso
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Este email já está em uso.' });
    }
    
    // Gerar hash da senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Gerar token de verificação
    const verificationToken = crypto.randomBytes(32).toString('hex');
    
    // Criar usuário
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      verification_token: verificationToken
    });
    
    // Enviar email de verificação
    await sendVerificationEmail(email, verificationToken);
    
    res.status(201).json({ 
      message: 'Usuário registrado com sucesso. Verifique seu email para ativar sua conta.' 
    });
  } catch (error) {
    console.error('Erro no registro:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para verificação de email
router.get('/verify-email/:token', async (req, res) => {
  try {
    const { token } = req.params;
    
    // Buscar usuário pelo token de verificação
    const user = await User.findOne({ where: { verification_token: token } });
    
    if (!user) {
      return res.status(400).json({ message: 'Token de verificação inválido.' });
    }
    
    // Atualizar usuário
    user.email_verified = true;
    user.verification_token = null;
    await user.save();
    
    res.json({ message: 'Email verificado com sucesso. Você já pode fazer login.' });
  } catch (error) {
    console.error('Erro na verificação de email:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Buscar usuário pelo email
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }
    
    // Verificar se o email foi verificado
    if (!user.email_verified) {
      return res.status(401).json({ message: 'Por favor, verifique seu email antes de fazer login.' });
    }
    
    // Verificar senha
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }
    
    // Gerar token JWT
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET || 'investment_platform_secret_key',
      { expiresIn: '24h' }
    );
    
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para solicitar recuperação de senha
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    
    // Buscar usuário pelo email
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    
    // Gerar token de recuperação
    const resetToken = crypto.randomBytes(32).toString('hex');
    
    // Definir expiração (1 hora)
    const resetTokenExpiry = new Date();
    resetTokenExpiry.setHours(resetTokenExpiry.getHours() + 1);
    
    // Atualizar usuário
    user.reset_token = resetToken;
    user.reset_token_expiry = resetTokenExpiry;
    await user.save();
    
    // Enviar email de recuperação
    await sendPasswordResetEmail(email, resetToken);
    
    res.json({ message: 'Email de recuperação enviado. Verifique sua caixa de entrada.' });
  } catch (error) {
    console.error('Erro na recuperação de senha:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Rota para redefinir senha
router.post('/reset-password', async (req, res) => {
  try {
    const { token, password } = req.body;
    
    // Buscar usuário pelo token
    const user = await User.findOne({ 
      where: { 
        reset_token: token,
        reset_token_expiry: { $gt: new Date() }
      } 
    });
    
    if (!user) {
      return res.status(400).json({ message: 'Token inválido ou expirado.' });
    }
    
    // Gerar hash da nova senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Atualizar usuário
    user.password = hashedPassword;
    user.reset_token = null;
    user.reset_token_expiry = null;
    await user.save();
    
    res.json({ message: 'Senha redefinida com sucesso. Você já pode fazer login.' });
  } catch (error) {
    console.error('Erro na redefinição de senha:', error);
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

module.exports = router; 