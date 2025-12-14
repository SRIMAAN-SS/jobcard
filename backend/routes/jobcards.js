const express = require('express');
const JobCard = require('../models/JobCard');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Generate unique job card number
const generateJobCardNumber = () => {
  return 'JC' + Date.now().toString().slice(-8);
};

// Get all job cards (with role-based filtering)
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    
    // Filter by role
    if (req.user.role === 'Service Advisor') {
      query.serviceAdvisor = req.user._id;
    } else if (req.user.role === 'Technician') {
      query.technician = req.user._id;
    }
    // Cashier and Manager can see all

    const jobCards = await JobCard.find(query)
      .populate('serviceAdvisor', 'name email')
      .populate('technician', 'name email')
      .sort({ createdAt: -1 });

    res.json(jobCards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single job card
router.get('/:id', auth, async (req, res) => {
  try {
    const jobCard = await JobCard.findById(req.params.id)
      .populate('serviceAdvisor', 'name email')
      .populate('technician', 'name email');

    if (!jobCard) {
      return res.status(404).json({ message: 'Job card not found' });
    }

    res.json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create job card (Service Advisor only)
router.post('/', auth, authorize('Service Advisor', 'Workshop Manager'), async (req, res) => {
  try {
    const jobCardData = {
      ...req.body,
      jobCardNumber: generateJobCardNumber(),
      serviceAdvisor: req.user._id,
      status: 'Created'
    };

    const jobCard = new JobCard(jobCardData);
    await jobCard.save();
    await jobCard.populate('serviceAdvisor', 'name email');

    res.status(201).json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update job card
router.put('/:id', auth, async (req, res) => {
  try {
    const jobCard = await JobCard.findById(req.params.id);
    
    if (!jobCard) {
      return res.status(404).json({ message: 'Job card not found' });
    }

    // Role-based update restrictions
    if (req.user.role === 'Service Advisor' && jobCard.serviceAdvisor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (req.user.role === 'Technician' && jobCard.technician && jobCard.technician.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Update fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        jobCard[key] = req.body[key];
      }
    });

    await jobCard.save();
    await jobCard.populate('serviceAdvisor', 'name email');
    await jobCard.populate('technician', 'name email');

    res.json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Assign technician
router.post('/:id/assign-technician', auth, authorize('Service Advisor', 'Workshop Manager'), async (req, res) => {
  try {
    const { technicianId } = req.body;
    const jobCard = await JobCard.findById(req.params.id);
    
    if (!jobCard) {
      return res.status(404).json({ message: 'Job card not found' });
    }

    jobCard.technician = technicianId;
    jobCard.status = 'In Progress';
    await jobCard.save();
    await jobCard.populate('serviceAdvisor', 'name email');
    await jobCard.populate('technician', 'name email');

    res.json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Report critical issue (Technician)
router.post('/:id/critical-issue', auth, authorize('Technician'), async (req, res) => {
  try {
    const { issue } = req.body;
    const jobCard = await JobCard.findById(req.params.id);
    
    if (!jobCard) {
      return res.status(404).json({ message: 'Job card not found' });
    }

    jobCard.criticalIssues.push({
      issue,
      reportedAt: new Date(),
      customerNotified: false
    });
    jobCard.status = 'Critical Issue';
    await jobCard.save();
    await jobCard.populate('serviceAdvisor', 'name email');
    await jobCard.populate('technician', 'name email');

    res.json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Complete work (Technician)
router.post('/:id/complete', auth, authorize('Technician'), async (req, res) => {
  try {
    const { workCompleted, nextServiceActions, preventionStrategies } = req.body;
    const jobCard = await JobCard.findById(req.params.id);
    
    if (!jobCard) {
      return res.status(404).json({ message: 'Job card not found' });
    }

    jobCard.completionSummary = {
      workCompleted,
      nextServiceActions,
      preventionStrategies,
      completedAt: new Date()
    };
    jobCard.status = 'Completed';
    await jobCard.save();
    await jobCard.populate('serviceAdvisor', 'name email');
    await jobCard.populate('technician', 'name email');

    res.json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark as Done (Service Advisor)
router.post('/:id/mark-done', auth, authorize('Service Advisor', 'Workshop Manager'), async (req, res) => {
  try {
    const jobCard = await JobCard.findById(req.params.id);
    
    if (!jobCard) {
      return res.status(404).json({ message: 'Job card not found' });
    }

    jobCard.status = 'Done';
    await jobCard.save();
    await jobCard.populate('serviceAdvisor', 'name email');
    await jobCard.populate('technician', 'name email');

    res.json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generate bill (Cashier)
router.post('/:id/generate-bill', auth, authorize('Cashier'), async (req, res) => {
  try {
    const jobCard = await JobCard.findById(req.params.id);
    
    if (!jobCard) {
      return res.status(404).json({ message: 'Job card not found' });
    }

    if (jobCard.status !== 'Done') {
      return res.status(400).json({ message: 'Job card must be in Done status' });
    }

    // Calculate total
    let total = 0;
    jobCard.services.forEach(service => {
      total += service.price || 0;
    });
    jobCard.spareParts.forEach(part => {
      total += part.totalPrice || 0;
    });
    jobCard.totalAmount = total;
    jobCard.billGenerated = true;
    
    await jobCard.save();
    await jobCard.populate('serviceAdvisor', 'name email');
    await jobCard.populate('technician', 'name email');

    res.json(jobCard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

