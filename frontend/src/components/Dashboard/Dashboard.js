import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Navbar from './Navbar';
import ServiceAdvisorDashboard from './ServiceAdvisorDashboard';
import TechnicianDashboard from './TechnicianDashboard';
import CashierDashboard from './CashierDashboard';
import ManagerDashboard from './ManagerDashboard';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const getDashboardComponent = () => {
    switch (user?.role) {
      case 'Service Advisor':
        return <ServiceAdvisorDashboard />;
      case 'Technician':
        return <TechnicianDashboard />;
      case 'Cashier':
        return <CashierDashboard />;
      case 'Workshop Manager':
        return <ManagerDashboard />;
      default:
        return <div>Unknown role</div>;
    }
  };

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-content">
        {getDashboardComponent()}
      </div>
    </div>
  );
};

export default Dashboard;

