import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [simulations, setSimulations] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  useEffect(() => {
    const fetchSimulations = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const response = await axios.get('http://localhost:3001/api/simulation', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setSimulations(response.data || []);
      } catch (error) {
        console.error('Erro ao buscar simulações:', error);
        toast.error('Erro ao carregar simulações. Tente novamente.');
      } finally {
        setLoading(false);
      }
    };

    fetchSimulations();
  }, []);

  // Função para formatar data
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  // Função para formatar valor monetário
  const formatCurrency = (value, currency = 'EUR') => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency
    }).format(value);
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
                    <div className="mt-1 small text-muted">Relatórios</div>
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
                  <li className="nav-item">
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
                  <li className="nav-item active">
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
                <h3 className="card-title">Relatórios de Simulações</h3>
                <div className="card-actions">
                  <div className="btn-group">
                    <button 
                      className={`btn ${selectedPeriod === 'daily' ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => setSelectedPeriod('daily')}
                    >
                      Diário
                    </button>
                    <button 
                      className={`btn ${selectedPeriod === 'weekly' ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => setSelectedPeriod('weekly')}
                    >
                      Semanal
                    </button>
                    <button 
                      className={`btn ${selectedPeriod === 'monthly' ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => setSelectedPeriod('monthly')}
                    >
                      Mensal
                    </button>
                    <button 
                      className={`btn ${selectedPeriod === 'yearly' ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => setSelectedPeriod('yearly')}
                    >
                      Anual
                    </button>
                  </div>
                </div>
              </div>
              <div className="card-body">
                {loading ? (
                  <div className="text-center p-4">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-3">Carregando relatórios...</p>
                  </div>
                ) : simulations.length === 0 ? (
                  <div className="empty">
                    <div className="empty-img">
                      <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-chart-bar" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path d="M3 12m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
                        <path d="M9 8m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
                        <path d="M15 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
                      </svg>
                    </div>
                    <p className="empty-title">Nenhuma simulação encontrada</p>
                    <p className="empty-subtitle text-muted">
                      Você ainda não possui simulações. Crie uma nova simulação para visualizar relatórios.
                    </p>
                    <div className="empty-action">
                      <Link to="/setup" className="btn btn-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" className="icon" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                          <path d="M12 5l0 14"></path>
                          <path d="M5 12l14 0"></path>
                        </svg>
                        Configurar Investimento
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-vcenter card-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Data de Início</th>
                          <th>Data de Término</th>
                          <th>Valor Inicial</th>
                          <th>Status</th>
                          <th>Ações</th>
                        </tr>
                      </thead>
                      <tbody>
                        {simulations.map((simulation) => (
                          <tr key={simulation.id}>
                            <td>{simulation.id}</td>
                            <td>{formatDate(simulation.start_date)}</td>
                            <td>{simulation.end_date ? formatDate(simulation.end_date) : '-'}</td>
                            <td>{simulation.InvestmentSetting ? formatCurrency(simulation.InvestmentSetting.initial_amount) : '-'}</td>
                            <td>
                              <span className={`badge bg-${simulation.status === 'active' ? 'success' : 'danger'}`}>
                                {simulation.status === 'active' ? 'Ativo' : 'Cancelado'}
                              </span>
                            </td>
                            <td>
                              <Link to={`/simulation/${simulation.id}`} className="btn btn-sm btn-primary">
                                Ver Detalhes
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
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

export default Reports; 