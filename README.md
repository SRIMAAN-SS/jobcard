# Job Card Management System

A unified, digital Job Card management system for both 2-wheeler and 4-wheeler service workshops built with the MERN stack.

## Features

### User Roles

1. **Service Advisor**
   - Create new Job Cards
   - Track job card progress
   - Assign technicians
   - Mark completed jobs as "Done"
   - Provide service explanations to customers

2. **Technician**
   - View assigned job cards
   - Update work-in-progress status
   - Report critical issues (notifies Service Advisor)
   - Provide completion summary with:
     - Work completed
     - Next service actions
     - Prevention strategies

3. **Cashier**
   - Review completed job cards (status: Done)
   - Generate bills for customers
   - View spare parts and services

4. **Workshop Manager**
   - Kanban board view of all job cards
   - Administrative access to all functionalities
   - Drag-and-drop status updates

### Key Features

- Role-based authentication and authorization
- Real-time inventory integration (3rd party API ready)
- Job card lifecycle management
- Critical issue reporting and notification
- Bill generation
- Kanban board for visual workflow management
- Support for both 2-wheeler and 4-wheeler vehicles

## Tech Stack

- **Frontend**: React, React Router, React Beautiful DnD
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobcard
JWT_SECRET=your_jwt_secret_key_here_change_this
INVENTORY_API_URL=http://localhost:5001/api/inventory
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Database Setup

Make sure MongoDB is running. If using MongoDB Atlas, update the `MONGODB_URI` in the `.env` file.

### Creating Demo Users

You can create demo users by making a POST request to `/api/auth/register` or use the following script:

```javascript
// Run this in MongoDB shell or create a seed script
// Users will be created on first login attempt if using the register endpoint
```

**Demo Credentials** (create these via the register endpoint):
- Service Advisor: `advisor@test.com` / `password123`
- Technician: `tech@test.com` / `password123`
- Cashier: `cashier@test.com` / `password123`
- Manager: `manager@test.com` / `password123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Job Cards
- `GET /api/jobcards` - Get all job cards (role-filtered)
- `GET /api/jobcards/:id` - Get single job card
- `POST /api/jobcards` - Create job card (Service Advisor/Manager)
- `PUT /api/jobcards/:id` - Update job card
- `POST /api/jobcards/:id/assign-technician` - Assign technician
- `POST /api/jobcards/:id/critical-issue` - Report critical issue (Technician)
- `POST /api/jobcards/:id/complete` - Complete work (Technician)
- `POST /api/jobcards/:id/mark-done` - Mark as done (Service Advisor/Manager)
- `POST /api/jobcards/:id/generate-bill` - Generate bill (Cashier)

### Inventory
- `GET /api/inventory/parts` - Get all parts
- `GET /api/inventory/parts/:partNumber` - Get part by number
- `POST /api/inventory/check-stock` - Check stock availability

### Users
- `GET /api/users` - Get all users (Manager only)
- `GET /api/users/technicians` - Get all technicians

## Inventory Integration

The system is ready to integrate with a 3rd party inventory system. Update the `INVENTORY_API_URL` in the `.env` file to point to your inventory API. The system currently uses mock data for demonstration purposes.

## Project Structure

```
jobcard/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── JobCard.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── jobcards.js
│   │   ├── inventory.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   └── Dashboard/
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Usage

1. Start MongoDB
2. Start the backend server (`npm run dev` in backend folder)
3. Start the frontend server (`npm start` in frontend folder)
4. Open `http://localhost:3000` in your browser
5. Login with demo credentials
6. Create job cards, assign technicians, and manage the workflow

## Notes

- The system uses JWT for authentication
- All API requests require authentication (except login/register)
- Role-based access control is enforced on both frontend and backend
- The inventory system uses mock data by default but can be connected to a real API

