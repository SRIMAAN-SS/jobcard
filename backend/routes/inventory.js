const express = require('express');
const axios = require('axios');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Mock inventory data (replace with actual API call)
const mockInventory = [
  { partNumber: 'PART001', partName: 'Engine Oil Filter', stock: 50, unitPrice: 250 },
  { partNumber: 'PART002', partName: 'Air Filter', stock: 30, unitPrice: 150 },
  { partNumber: 'PART003', partName: 'Brake Pad Set', stock: 20, unitPrice: 800 },
  { partNumber: 'PART004', partName: 'Spark Plug', stock: 100, unitPrice: 120 },
  { partNumber: 'PART005', partName: 'Battery', stock: 15, unitPrice: 3500 },
];

// Get all parts
router.get('/parts', auth, async (req, res) => {
  try {
    // In production, replace this with actual API call
    const inventoryApiUrl = process.env.INVENTORY_API_URL;
    
    if (inventoryApiUrl && inventoryApiUrl !== 'http://localhost:5001/api/inventory') {
      // Make actual API call
      const response = await axios.get(`${inventoryApiUrl}/parts`);
      return res.json(response.data);
    }
    
    // Return mock data for prototype
    res.json(mockInventory);
  } catch (error) {
    // Fallback to mock data if API fails
    res.json(mockInventory);
  }
});

// Get part by number
router.get('/parts/:partNumber', auth, async (req, res) => {
  try {
    const inventoryApiUrl = process.env.INVENTORY_API_URL;
    
    if (inventoryApiUrl && inventoryApiUrl !== 'http://localhost:5001/api/inventory') {
      const response = await axios.get(`${inventoryApiUrl}/parts/${req.params.partNumber}`);
      return res.json(response.data);
    }
    
    // Return mock data
    const part = mockInventory.find(p => p.partNumber === req.params.partNumber);
    if (!part) {
      return res.status(404).json({ message: 'Part not found' });
    }
    
    res.json(part);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Check stock availability
router.post('/check-stock', auth, async (req, res) => {
  try {
    const { partNumber, quantity } = req.body;
    
    const inventoryApiUrl = process.env.INVENTORY_API_URL;
    
    if (inventoryApiUrl && inventoryApiUrl !== 'http://localhost:5001/api/inventory') {
      const response = await axios.post(`${inventoryApiUrl}/check-stock`, {
        partNumber,
        quantity
      });
      return res.json(response.data);
    }
    
    // Mock check
    const part = mockInventory.find(p => p.partNumber === partNumber);
    if (!part) {
      return res.status(404).json({ message: 'Part not found' });
    }
    
    res.json({
      available: part.stock >= quantity,
      stock: part.stock,
      unitPrice: part.unitPrice
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

