import React, { useState, useEffect } from 'react';
import axios from 'axios';
import JobCardDetails from './JobCardDetails';
import './TechnicianDashboard.css';

const TechnicianDashboard = () => {
  const [jobCards, setJobCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showCriticalModal, setShowCriticalModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [criticalIssue, setCriticalIssue] = useState('');
  const [completionData, setCompletionData] = useState({
    workCompleted: '',
    nextServiceActions: '',
    preventionStrategies: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobCards();
  }, []);

  const fetchJobCards = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/jobcards');
      setJobCards(response.data);
    } catch (error) {
      console.error('Error fetching job cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReportCriticalIssue = async () => {
    try {
      await axios.post(
        `http://localhost:5000/api/jobcards/${selectedCard._id}/critical-issue`,
        { issue: criticalIssue }
      );
      fetchJobCards();
      setShowCriticalModal(false);
      setCriticalIssue('');
      setSelectedCard(null);
      alert('Critical issue reported. Service Advisor has been notified.');
    } catch (error) {
      alert(error.response?.data?.message || 'Error reporting critical issue');
    }
  };

  const handleCompleteWork = async () => {
    try {
      await axios.post(
        `http://localhost:5000/api/jobcards/${selectedCard._id}/complete`,
        completionData
      );
      fetchJobCards();
      setShowCompleteModal(false);
      setCompletionData({
        workCompleted: '',
        nextServiceActions: '',
        preventionStrategies: ''
      });
      setSelectedCard(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Error completing work');
    }
  };

  const handleUpdateStatus = async (status) => {
    try {
      await axios.put(`http://localhost:5000/api/jobcards/${selectedCard._id}`, {
        status
      });
      fetchJobCards();
      setSelectedCard(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating status');
    }
  };

  const getStatusBadgeClass = (status) => {
    return `status-badge status-${status.toLowerCase().replace(' ', '-')}`;
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="technician-dashboard">
      <div className="dashboard-header">
        <h2>My Assigned Job Cards</h2>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Job Card #</th>
            <th>Vehicle</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Issues</th>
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
              <td>{card.customerReportedIssues}</td>
              <td>
                <div className="actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setSelectedCard(card)}
                  >
                    View Details
                  </button>
                  {card.status === 'In Progress' && (
                    <>
                      <button
                        className="btn btn-danger"
                        onClick={() => {
                          setSelectedCard(card);
                          setShowCriticalModal(true);
                        }}
                      >
                        Report Critical Issue
                      </button>
                      <button
                        className="btn btn-success"
                        onClick={() => {
                          setSelectedCard(card);
                          setShowCompleteModal(true);
                        }}
                      >
                        Complete Work
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedCard && !showCriticalModal && !showCompleteModal && (
        <JobCardDetails
          jobCard={selectedCard}
          onClose={() => setSelectedCard(null)}
          role="Technician"
        />
      )}

      {showCriticalModal && selectedCard && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Report Critical Issue</h2>
              <button className="close-btn" onClick={() => {
                setShowCriticalModal(false);
                setSelectedCard(null);
              }}>×</button>
            </div>
            <div className="form-group">
              <label>Critical Issue Description</label>
              <textarea
                value={criticalIssue}
                onChange={(e) => setCriticalIssue(e.target.value)}
                placeholder="Describe the critical issue that requires customer authorization..."
                required
              />
            </div>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleReportCriticalIssue}>
                Report Issue
              </button>
              <button className="btn btn-secondary" onClick={() => {
                setShowCriticalModal(false);
                setCriticalIssue('');
              }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showCompleteModal && selectedCard && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Complete Work</h2>
              <button className="close-btn" onClick={() => {
                setShowCompleteModal(false);
                setSelectedCard(null);
              }}>×</button>
            </div>
            <div className="form-group">
              <label>Work Completed</label>
              <textarea
                value={completionData.workCompleted}
                onChange={(e) => setCompletionData({
                  ...completionData,
                  workCompleted: e.target.value
                })}
                placeholder="Describe all work completed..."
                required
              />
            </div>
            <div className="form-group">
              <label>Next Service Actions</label>
              <textarea
                value={completionData.nextServiceActions}
                onChange={(e) => setCompletionData({
                  ...completionData,
                  nextServiceActions: e.target.value
                })}
                placeholder="Actions/maintenance needed for next service..."
                required
              />
            </div>
            <div className="form-group">
              <label>Prevention Strategies</label>
              <textarea
                value={completionData.preventionStrategies}
                onChange={(e) => setCompletionData({
                  ...completionData,
                  preventionStrategies: e.target.value
                })}
                placeholder="Strategies to prevent recurrence of reported issues..."
                required
              />
            </div>
            <div className="modal-actions">
              <button className="btn btn-success" onClick={handleCompleteWork}>
                Complete Work
              </button>
              <button className="btn btn-secondary" onClick={() => {
                setShowCompleteModal(false);
                setCompletionData({
                  workCompleted: '',
                  nextServiceActions: '',
                  preventionStrategies: ''
                });
              }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TechnicianDashboard;

