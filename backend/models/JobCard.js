const mongoose = require('mongoose');

const jobCardSchema = new mongoose.Schema({
  jobCardNumber: {
    type: String,
    required: true,
    unique: true
  },
  vehicleType: {
    type: String,
    enum: ['2-wheeler', '4-wheeler'],
    required: true
  },
  vehicleNumber: {
    type: String,
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  customerPhone: {
    type: String,
    required: true
  },
  customerEmail: {
    type: String
  },
  serviceAdvisor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  technician: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['Created', 'In Progress', 'Critical Issue', 'Completed', 'Done'],
    default: 'Created'
  },
  services: [{
    serviceName: String,
    description: String,
    price: Number
  }],
  spareParts: [{
    partName: String,
    partNumber: String,
    quantity: Number,
    unitPrice: Number,
    totalPrice: Number
  }],
  customerReportedIssues: {
    type: String,
    required: true
  },
  criticalIssues: [{
    issue: String,
    reportedAt: Date,
    customerNotified: Boolean
  }],
  completionSummary: {
    workCompleted: String,
    nextServiceActions: String,
    preventionStrategies: String,
    completedAt: Date
  },
  billGenerated: {
    type: Boolean,
    default: false
  },
  totalAmount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

jobCardSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('JobCard', jobCardSchema);

