import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Setup = () => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    initial_amount: 2000,
    exchange_rate: 1.05,
    entry_fee: 0.001,
    exit_fee: 0.001,
    profit_rate: 0.008,
    daily_withdrawal_rate: 0.002,
    operations_per_day: 3
  });

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const response = await axios.get('http://localhost:3001/api/investment/settings', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data) {
          setSettings(response.data);
        }
      } catch (error) {
        console.error('Erro ao buscar configurações:', error);
        // Se for erro 404, não mostrar toast pois é esperado para novos usuários
        if (error.response?.status !== 404) {
          toast.error('Erro ao carregar configurações. Tente novamente.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Você precisa estar logado para salvar configurações.');
        return;
      }

      await axios.post('http://localhost:3001/api/investment/settings', settings, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success('Configurações salvas com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar configurações:', error);
      toast.error('Erro ao salvar configurações. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <div className="page-wrapper">
        {/* Header */}
        <header className="navbar navbar-expand-md navbar-light d-print-none">
          <div className="container-xl">
            <h1 className="navbar-brand navbar-brand-autodark d-none-navbar-horizontal pe-0 pe-md-3">
              <Link to="/">
                <img src="https://preview.tabler.io/static/logo.svg" width="110" height="32" alt="Tabler" className="navbar-brand-image" />
              </Link>
            </h1>
            <div className="navbar-nav flex-row order-md-last">
              <div className="nav-item dropdown">
                <a href="#" className="nav-link d-flex lh-1 text-reset p-0" data-bs-toggle="dropdown">
                  <div className="d-none d-xl-block ps-2">
                    <div>Usuário</div>
                    <div className="mt-1 small text-muted">Configurações</div>
                  </div>
                </a>
                <div className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                  <a href="#" className="dropdown-item" onClick={() => {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                  }}>Sair</a>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Navbar */}
        <div className="navbar-expand-md">
          <div className="collapse navbar-collapse" id="navbar-menu">
            <div className="navbar navbar-light">
              <div className="container-xl">
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <Link to="/" className="nav-link">
                      <span className="nav-link-icon d-md-none d-lg-inline-block">
                        <svg xmlns="http://www.w3.org/2000/svg" className="icon" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                          <path d="M5 12l-2 0l9 -9l9 9l-2 0"></path>
                          <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"></path>
                          <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"></path>
                        </svg>
                      </span>
                      <span className="nav-link-title">Dashboard</span>
                    </Link>
                  </li>
                  <li className="nav-item active">
                    <Link to="/setup" className="nav-link">
                      <span className="nav-link-icon d-md-none d-lg-inline-block">
                        <svg xmlns="http://www.w3.org/2000/svg" className="icon" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                          <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"></path>
                          <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"></path>
                        </svg>
                      </span>
                      <span className="nav-link-title">Configurações</span>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/reports" className="nav-link">
                      <span className="nav-link-icon d-md-none d-lg-inline-block">
                        <svg xmlns="http://www.w3.org/2000/svg" className="icon" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                          <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
                          <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"></path>
                          <path d="M9 17h6"></path>
                          <path d="M9 13h6"></path>
                        </svg>
                      </span>
                      <span className="nav-link-title">Relatórios</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <div className="page-body">
          <div className="container-xl">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Configurações de Investimento</h3>
              </div>
              <div className="card-body">
                {loading ? (
                  <div className="text-center p-4">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-3">Carregando configurações...</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Valor Inicial (EUR)</label>
                      <input
                        type="number"
                        className="form-control"
                        name="initial_amount"
                        value={settings.initial_amount}
                        onChange={handleChange}
                        step="0.01"
                        min="1"
                        required
                      />
                      <small className="form-hint">Valor inicial do investimento em Euros.</small>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">Taxa de Câmbio (EUR → USD)</label>
                      <input
                        type="number"
                        className="form-control"
                        name="exchange_rate"
                        value={settings.exchange_rate}
                        onChange={handleChange}
                        step="0.000001"
                        min="0.000001"
                        required
                      />
                      <small className="form-hint">Taxa de conversão de EUR para USD.</small>
                    </div>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Taxa de Entrada (%)</label>
                        <input
                          type="number"
                          className="form-control"
                          name="entry_fee"
                          value={settings.entry_fee}
                          onChange={handleChange}
                          step="0.0001"
                          min="0"
                          max="1"
                          required
                        />
                        <small className="form-hint">Taxa aplicada na entrada (padrão: 0.1%).</small>
                      </div>
                      
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Taxa de Saída (%)</label>
                        <input
                          type="number"
                          className="form-control"
                          name="exit_fee"
                          value={settings.exit_fee}
                          onChange={handleChange}
                          step="0.0001"
                          min="0"
                          max="1"
                          required
                        />
                        <small className="form-hint">Taxa aplicada na saída (padrão: 0.1%).</small>
                      </div>
                    </div>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Taxa de Lucro (%)</label>
                        <input
                          type="number"
                          className="form-control"
                          name="profit_rate"
                          value={settings.profit_rate}
                          onChange={handleChange}
                          step="0.0001"
                          min="0"
                          max="1"
                          required
                        />
                        <small className="form-hint">Taxa de lucro por operação (padrão: 0.8%).</small>
                      </div>
                      
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Taxa de Remuneração Diária (%)</label>
                        <input
                          type="number"
                          className="form-control"
                          name="daily_withdrawal_rate"
                          value={settings.daily_withdrawal_rate}
                          onChange={handleChange}
                          step="0.0001"
                          min="0"
                          max="1"
                          required
                        />
                        <small className="form-hint">Taxa de remuneração diária (padrão: 0.2%).</small>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">Operações por Dia</label>
                      <input
                        type="number"
                        className="form-control"
                        name="operations_per_day"
                        value={settings.operations_per_day}
                        onChange={handleChange}
                        min="1"
                        max="10"
                        required
                      />
                      <small className="form-hint">Número de operações por dia (padrão: 3).</small>
                    </div>
                    
                    <div className="form-footer">
                      <button type="submit" className="btn btn-primary" disabled={saving}>
                        {saving ? 'Salvando...' : 'Salvar Configurações'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer footer-transparent d-print-none">
          <div className="container-xl">
            <div className="row text-center align-items-center flex-row-reverse">
              <div className="col-12 col-lg-auto mt-3 mt-lg-0">
                <ul className="list-inline list-inline-dots mb-0">
                  <li className="list-inline-item">
                    Copyright © 2023 Plataforma de Investimentos
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Setup; 