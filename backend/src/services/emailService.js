const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

// Configuração do transporter do Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'your-email@gmail.com',
    pass: process.env.SMTP_PASS || 'your-app-password'
  }
});

// Função para enviar email de verificação
const sendVerificationEmail = async (email, token) => {
  try {
    const verificationUrl = `http://localhost:3000/verify-email?token=${token}`;
    
    const mailOptions = {
      from: process.env.SMTP_USER || 'your-email@gmail.com',
      to: email,
      subject: 'Verificação de Email - Plataforma de Investimentos',
      html: `
        <h1>Bem-vindo à Plataforma de Investimentos!</h1>
        <p>Por favor, clique no link abaixo para verificar seu email:</p>
        <a href="${verificationUrl}">Verificar Email</a>
        <p>Este link expira em 24 horas.</p>
      `
    };
    
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de verificação:', error);
    return false;
  }
};

// Função para enviar email de recuperação de senha
const sendPasswordResetEmail = async (email, token) => {
  try {
    const resetUrl = `http://localhost:3000/reset-password?token=${token}`;
    
    const mailOptions = {
      from: process.env.SMTP_USER || 'your-email@gmail.com',
      to: email,
      subject: 'Recuperação de Senha - Plataforma de Investimentos',
      html: `
        <h1>Recuperação de Senha</h1>
        <p>Você solicitou a recuperação de senha. Clique no link abaixo para redefinir sua senha:</p>
        <a href="${resetUrl}">Redefinir Senha</a>
        <p>Este link expira em 1 hora.</p>
        <p>Se você não solicitou esta recuperação, ignore este email.</p>
      `
    };
    
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Erro ao enviar email de recuperação de senha:', error);
    return false;
  }
};

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail
}; 