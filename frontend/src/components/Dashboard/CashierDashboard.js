import React, { useState, useEffect } from 'react';
import axios from 'axios';
import JobCardDetails from './JobCardDetails';
import './CashierDashboard.css';

const CashierDashboard = () => {
  const [jobCards, setJobCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobCards();
  }, []);

  const fetchJobCards = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/jobcards');
      // Filter only Done status job cards
      const doneCards = response.data.filter(card => card.status === 'Done');
      setJobCards(doneCards);
    } catch (error) {
      console.error('Error fetching job cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateBill = async (jobCardId) => {
    try {
      await axios.post(`http://localhost:5000/api/jobcards/${jobCardId}/generate-bill`);
      fetchJobCards();
      setSelectedCard(null);
      alert('Bill generated successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error generating bill');
    }
  };

  const getStatusBadgeClass = (status) => {
    return `status-badge status-${status.toLowerCase().replace(' ', '-')}`;
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="cashier-dashboard">
      <div className="dashboard-header">
        <h2>Job Cards Ready for Billing</h2>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Job Card #</th>
            <th>Vehicle</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Total Amount</th>
            <th>Bill Generated</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobCards.map((card) => (
            <tr key={card._id}>
              <td>{card.jobCardNumber}</td>
              <td>{card.vehicleType} - {card.vehicleNumber}</td>
              <td>{card.customerName}</td>
              <td>
                <span className={getStatusBadgeClass(card.status)}>
                  {card.status}
                </span>
              </td>
              <td>₹{card.totalAmount || 0}</td>
              <td>{card.billGenerated ? 'Yes' : 'No'}</td>
              <td>
                <div className="actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setSelectedCard(card)}
                  >
                    Review
                  </button>
                  {!card.billGenerated && (
                    <button
                      className="btn btn-success"
                      onClick={() => handleGenerateBill(card._id)}
                    >
                      Generate Bill
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedCard && (
        <JobCardDetails
          jobCard={selectedCard}
          onClose={() => setSelectedCard(null)}
          role="Cashier"
        />
      )}
    </div>
  );
};

export default CashierDashboard;

