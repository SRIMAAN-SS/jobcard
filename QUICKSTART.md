# Quick Start Guide

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 2: Setup Environment

1. Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobcard
JWT_SECRET=your_secret_key_here_change_this_in_production
INVENTORY_API_URL=http://localhost:5001/api/inventory
```

2. Make sure MongoDB is running on your system.

## Step 3: Seed Demo Users

Run the seed script to create demo users:
```bash
cd backend
npm run seed
```

This creates:
- Service Advisor: `advisor@test.com` / `password123`
- Technician: `tech@test.com` / `password123`
- Cashier: `cashier@test.com` / `password123`
- Manager: `manager@test.com` / `password123`

## Step 4: Start the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend runs on http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```
Frontend runs on http://localhost:3000

## Step 5: Login and Test

1. Open http://localhost:3000
2. Login with any demo credentials
3. Start creating job cards!

## Workflow Example

1. **Service Advisor** logs in and creates a new job card
2. **Service Advisor** assigns a technician to the job card
3. **Technician** logs in, views assigned job cards, and updates status
4. **Technician** can report critical issues or complete work
5. **Service Advisor** marks completed work as "Done"
6. **Cashier** reviews and generates bills for "Done" job cards
7. **Manager** can view all job cards in Kanban board and manage everything

## Troubleshooting

- **MongoDB connection error**: Make sure MongoDB is running
- **Port already in use**: Change PORT in `.env` file
- **CORS errors**: Check that backend is running on port 5000
- **Authentication errors**: Make sure JWT_SECRET is set in `.env`

