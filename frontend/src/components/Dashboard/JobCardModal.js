import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './JobCardModal.css';

const JobCardModal = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    vehicleType: '2-wheeler',
    vehicleNumber: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    customerReportedIssues: '',
    services: [{ serviceName: '', description: '', price: 0 }],
    spareParts: []
  });
  const [inventoryParts, setInventoryParts] = useState([]);
  const [showInventory, setShowInventory] = useState(false);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/inventory/parts');
      setInventoryParts(response.data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleServiceChange = (index, field, value) => {
    const services = [...formData.services];
    services[index][field] = value;
    setFormData({ ...formData, services });
  };

  const addService = () => {
    setFormData({
      ...formData,
      services: [...formData.services, { serviceName: '', description: '', price: 0 }]
    });
  };

  const removeService = (index) => {
    const services = formData.services.filter((_, i) => i !== index);
    setFormData({ ...formData, services });
  };

  const addSparePart = (part) => {
    const existingPart = formData.spareParts.find(p => p.partNumber === part.partNumber);
    if (existingPart) {
      alert('Part already added');
      return;
    }
    setFormData({
      ...formData,
      spareParts: [...formData.spareParts, {
        partName: part.partName,
        partNumber: part.partNumber,
        quantity: 1,
        unitPrice: part.unitPrice,
        totalPrice: part.unitPrice
      }]
    });
    setShowInventory(false);
  };

  const updateSparePartQuantity = (index, quantity) => {
    const spareParts = [...formData.spareParts];
    spareParts[index].quantity = quantity;
    spareParts[index].totalPrice = spareParts[index].unitPrice * quantity;
    setFormData({ ...formData, spareParts });
  };

  const removeSparePart = (index) => {
    const spareParts = formData.spareParts.filter((_, i) => i !== index);
    setFormData({ ...formData, spareParts });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal">
      <div className="modal-content large-modal">
        <div className="modal-header">
          <h2>Create New Job Card</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Vehicle Type *</label>
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                required
              >
                <option value="2-wheeler">2-wheeler</option>
                <option value="4-wheeler">4-wheeler</option>
              </select>
            </div>
            <div className="form-group">
              <label>Vehicle Number *</label>
              <input
                type="text"
                name="vehicleNumber"
                value={formData.vehicleNumber}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Customer Name *</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Customer Phone *</label>
              <input
                type="tel"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Customer Email</label>
            <input
              type="email"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Customer Reported Issues *</label>
            <textarea
              name="customerReportedIssues"
              value={formData.customerReportedIssues}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-section">
            <h3>Services</h3>
            {formData.services.map((service, index) => (
              <div key={index} className="service-item">
                <div className="form-row">
                  <div className="form-group">
                    <label>Service Name</label>
                    <input
                      type="text"
                      value={service.serviceName}
                      onChange={(e) => handleServiceChange(index, 'serviceName', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input
                      type="number"
                      value={service.price}
                      onChange={(e) => handleServiceChange(index, 'price', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={service.description}
                    onChange={(e) => handleServiceChange(index, 'description', e.target.value)}
                  />
                </div>
                {formData.services.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeService(index)}
                  >
                    Remove Service
                  </button>
                )}
              </div>
            ))}
            <button type="button" className="btn btn-secondary" onClick={addService}>
              Add Service
            </button>
          </div>

          <div className="form-section">
            <div className="form-section-header">
              <h3>Spare Parts</h3>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowInventory(!showInventory)}
              >
                {showInventory ? 'Hide' : 'Browse'} Inventory
              </button>
            </div>

            {showInventory && (
              <div className="inventory-list">
                {inventoryParts.map((part) => (
                  <div key={part.partNumber} className="inventory-item">
                    <div>
                      <strong>{part.partName}</strong>
                      <p>Part #: {part.partNumber} | Stock: {part.stock} | Price: ₹{part.unitPrice}</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={() => addSparePart(part)}
                      disabled={part.stock === 0}
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            )}

            {formData.spareParts.map((part, index) => (
              <div key={index} className="spare-part-item">
                <div>
                  <strong>{part.partName}</strong>
                  <p>Part #: {part.partNumber}</p>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Quantity</label>
                    <input
                      type="number"
                      min="1"
                      value={part.quantity}
                      onChange={(e) => updateSparePartQuantity(index, parseInt(e.target.value) || 1)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Unit Price (₹)</label>
                    <input type="number" value={part.unitPrice} disabled />
                  </div>
                  <div className="form-group">
                    <label>Total (₹)</label>
                    <input type="number" value={part.totalPrice} disabled />
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => removeSparePart(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="modal-actions">
            <button type="submit" className="btn btn-primary">
              Create Job Card
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobCardModal;

