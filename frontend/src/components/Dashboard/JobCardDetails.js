import React from 'react';
import './JobCardDetails.css';

const JobCardDetails = ({ jobCard, onClose, role }) => {
  const getStatusBadgeClass = (status) => {
    return `status-badge status-${status.toLowerCase().replace(' ', '-')}`;
  };

  const calculateTotal = () => {
    let total = 0;
    jobCard.services?.forEach(service => {
      total += service.price || 0;
    });
    jobCard.spareParts?.forEach(part => {
      total += part.totalPrice || 0;
    });
    return total;
  };

  return (
    <div className="modal">
      <div className="modal-content large-modal">
        <div className="modal-header">
          <h2>Job Card Details - {jobCard.jobCardNumber}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="job-card-details">
          <div className="details-section">
            <h3>Vehicle Information</h3>
            <div className="details-grid">
              <div>
                <label>Vehicle Type:</label>
                <span>{jobCard.vehicleType}</span>
              </div>
              <div>
                <label>Vehicle Number:</label>
                <span>{jobCard.vehicleNumber}</span>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h3>Customer Information</h3>
            <div className="details-grid">
              <div>
                <label>Name:</label>
                <span>{jobCard.customerName}</span>
              </div>
              <div>
                <label>Phone:</label>
                <span>{jobCard.customerPhone}</span>
              </div>
              {jobCard.customerEmail && (
                <div>
                  <label>Email:</label>
                  <span>{jobCard.customerEmail}</span>
                </div>
              )}
            </div>
          </div>

          <div className="details-section">
            <h3>Job Card Status</h3>
            <div className="details-grid">
              <div>
                <label>Status:</label>
                <span className={getStatusBadgeClass(jobCard.status)}>
                  {jobCard.status}
                </span>
              </div>
              <div>
                <label>Service Advisor:</label>
                <span>{jobCard.serviceAdvisor?.name || 'N/A'}</span>
              </div>
              {jobCard.technician && (
                <div>
                  <label>Technician:</label>
                  <span>{jobCard.technician.name}</span>
                </div>
              )}
            </div>
          </div>

          <div className="details-section">
            <h3>Customer Reported Issues</h3>
            <p className="issue-text">{jobCard.customerReportedIssues}</p>
          </div>

          {jobCard.criticalIssues && jobCard.criticalIssues.length > 0 && (
            <div className="details-section critical-issues">
              <h3>Critical Issues</h3>
              {jobCard.criticalIssues.map((issue, index) => (
                <div key={index} className="critical-issue-item">
                  <p><strong>Issue:</strong> {issue.issue}</p>
                  <p><strong>Reported At:</strong> {new Date(issue.reportedAt).toLocaleString()}</p>
                  <p><strong>Customer Notified:</strong> {issue.customerNotified ? 'Yes' : 'No'}</p>
                </div>
              ))}
            </div>
          )}

          {jobCard.completionSummary && (
            <div className="details-section">
              <h3>Completion Summary</h3>
              <div className="completion-summary">
                <div>
                  <label>Work Completed:</label>
                  <p>{jobCard.completionSummary.workCompleted}</p>
                </div>
                <div>
                  <label>Next Service Actions:</label>
                  <p>{jobCard.completionSummary.nextServiceActions}</p>
                </div>
                <div>
                  <label>Prevention Strategies:</label>
                  <p>{jobCard.completionSummary.preventionStrategies}</p>
                </div>
                <div>
                  <label>Completed At:</label>
                  <p>{new Date(jobCard.completionSummary.completedAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}

          {jobCard.services && jobCard.services.length > 0 && (
            <div className="details-section">
              <h3>Services</h3>
              <table className="details-table">
                <thead>
                  <tr>
                    <th>Service Name</th>
                    <th>Description</th>
                    <th>Price (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {jobCard.services.map((service, index) => (
                    <tr key={index}>
                      <td>{service.serviceName}</td>
                      <td>{service.description}</td>
                      <td>₹{service.price || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {jobCard.spareParts && jobCard.spareParts.length > 0 && (
            <div className="details-section">
              <h3>Spare Parts</h3>
              <table className="details-table">
                <thead>
                  <tr>
                    <th>Part Name</th>
                    <th>Part Number</th>
                    <th>Quantity</th>
                    <th>Unit Price (₹)</th>
                    <th>Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {jobCard.spareParts.map((part, index) => (
                    <tr key={index}>
                      <td>{part.partName}</td>
                      <td>{part.partNumber}</td>
                      <td>{part.quantity}</td>
                      <td>₹{part.unitPrice || 0}</td>
                      <td>₹{part.totalPrice || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(jobCard.services?.length > 0 || jobCard.spareParts?.length > 0) && (
            <div className="details-section total-section">
              <h3>Total Amount: ₹{jobCard.totalAmount || calculateTotal()}</h3>
              {jobCard.billGenerated && (
                <p className="bill-generated">Bill Generated: Yes</p>
              )}
            </div>
          )}

          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCardDetails;

