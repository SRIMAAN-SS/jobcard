import React, { useState, useEffect } from 'react';
import axios from 'axios';
import JobCardModal from './JobCardModal';
import JobCardDetails from './JobCardDetails';
import './ServiceAdvisorDashboard.css';

const ServiceAdvisorDashboard = () => {
  const [jobCards, setJobCards] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobCards();
    fetchTechnicians();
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

  const fetchTechnicians = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users/technicians');
      setTechnicians(response.data);
    } catch (error) {
      console.error('Error fetching technicians:', error);
    }
  };

  const handleCreateJobCard = async (jobCardData) => {
    try {
      await axios.post('http://localhost:5000/api/jobcards', jobCardData);
      fetchJobCards();
      setShowModal(false);
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating job card');
    }
  };

  const handleAssignTechnician = async (jobCardId, technicianId) => {
    try {
      await axios.post(`http://localhost:5000/api/jobcards/${jobCardId}/assign-technician`, {
        technicianId
      });
      fetchJobCards();
    } catch (error) {
      alert(error.response?.data?.message || 'Error assigning technician');
    }
  };

  const handleMarkDone = async (jobCardId) => {
    try {
      await axios.post(`http://localhost:5000/api/jobcards/${jobCardId}/mark-done`);
      fetchJobCards();
      setSelectedCard(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Error marking as done');
    }
  };

  const getStatusBadgeClass = (status) => {
    return `status-badge status-${status.toLowerCase().replace(' ', '-')}`;
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="service-advisor-dashboard">
      <div className="dashboard-header">
        <h2>My Job Cards</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Create New Job Card
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Job Card #</th>
            <th>Vehicle</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Technician</th>
            <th>Created</th>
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
              <td>{card.technician?.name || 'Not Assigned'}</td>
              <td>{new Date(card.createdAt).toLocaleDateString()}</td>
              <td>
                <div className="actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setSelectedCard(card)}
                  >
                    View
                  </button>
                  {!card.technician && card.status === 'Created' && (
                    <select
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAssignTechnician(card._id, e.target.value);
                        }
                      }}
                      defaultValue=""
                    >
                      <option value="">Assign Technician</option>
                      {technicians.map((tech) => (
                        <option key={tech._id} value={tech._id}>
                          {tech.name}
                        </option>
                      ))}
                    </select>
                  )}
                  {card.status === 'Completed' && (
                    <button
                      className="btn btn-success"
                      onClick={() => handleMarkDone(card._id)}
                    >
                      Mark Done
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <JobCardModal
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateJobCard}
        />
      )}

      {selectedCard && (
        <JobCardDetails
          jobCard={selectedCard}
          onClose={() => setSelectedCard(null)}
          role="Service Advisor"
        />
      )}
    </div>
  );
};

export default ServiceAdvisorDashboard;

