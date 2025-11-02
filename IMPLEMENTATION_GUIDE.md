# Patient Management System - Workflow Implementation Guide

## Current Status ✅

### Backend (Your Work)
- ✅ All models created (Patient, Doctor, Medicine, Prescription, VisitHistory)
- ✅ All CRUD APIs implemented
- ✅ Authentication & authorization working
- ✅ Prescription schema updated to match frontend needs
- ✅ New prescription endpoints added

### Frontend Structure (Team Lead)
- ✅ OPD Counter Dashboard - Complete patient registration & billing
- ✅ Admin Dashboard - Complete CRUD for all entities
- ✅ Basic routing and authentication
- ✅ UI components library

## What You Need To Complete 🚧

### 1. **Doctor Dashboard Prescription Flow**
**File:** `client/src/pages/Dashboard.jsx`

**Current Issues:**
- ✅ **FIXED**: API calls now use doctor-specific endpoints
- ✅ **FIXED**: Medicine structure matches backend schema
- ✅ **FIXED**: Error handling improved

**What's Working:**
- Prescription creation form
- Medicine management (add/remove medicines)
- Visit history display

### 2. **Patient-Doctor Assignment System**
**Status:** 🟡 Partially Complete

**What You Need:**
```javascript
// Create new API endpoints in backend:
// POST /api/visits/assign - Assign patient to doctor
// GET /api/visits/doctor/:doctorId - Get assigned patients
// GET /api/visits/patient/:patientId - Get patient's visit history
```

**Implementation Steps:**
1. Create Visit controller & routes
2. Update OPD registration to assign patients to doctors
3. Update doctor dashboard to show assigned patients only

### 3. **Data Flow Integration**

#### Current Flow:
```
OPD Counter → Register Patient → Generate Barcode/ID
↓
[MISSING LINK] - Patient Assignment to Doctor
↓
Doctor Dashboard → View Assigned Patients → Create Prescriptions
```

#### What You Need to Fix:
1. **Patient Assignment Logic:**
   - When patient registers at OPD with a department
   - Automatically assign to available doctor in that department
   - Create visit record

2. **Doctor Dashboard Filter:**
   - Show only patients assigned to current doctor
   - Display based on visit status (Scheduled, In Progress, Completed)

### 4. **Database Integration Testing**

**Test Scenarios:**
1. Register patient at OPD Counter
2. Verify patient appears in doctor's assigned list
3. Create prescription for patient
4. Verify prescription appears in patient's history
5. Test admin dashboard CRUD operations

## Quick Implementation Plan 📋

### Day 1: Patient Assignment System
```bash
# 1. Create visit controller
touch server/src/controllers/visitController.js

# 2. Create visit routes  
touch server/src/routes/visitRoutes.js

# 3. Update app.js to include visit routes
```

### Day 2: Frontend Integration
```bash
# 1. Update OPD registration to call assignment API
# 2. Update doctor dashboard to use visit endpoints
# 3. Test complete flow
```

### Day 3: Testing & Bug Fixes
```bash
# 1. Test all user scenarios
# 2. Fix any data consistency issues
# 3. Add error handling
```

## Key Files You Need to Modify 📁

### Backend:
- `server/src/controllers/visitController.js` - NEW
- `server/src/routes/visitRoutes.js` - NEW  
- `server/src/app.js` - Add visit routes

### Frontend:
- `client/src/services/api.js` - Add visit APIs
- `client/src/pages/OPDCounterDashboard.jsx` - Add assignment call
- `client/src/pages/Dashboard.jsx` - Use visit endpoints

## API Endpoints You Need to Create 🔗

```javascript
// Visit Management
POST   /api/visits/assign          // Assign patient to doctor
GET    /api/visits/doctor/:id      // Get doctor's assigned patients  
GET    /api/visits/patient/:id     // Get patient's visit history
PUT    /api/visits/:id/status      // Update visit status
```

## Testing Checklist ✅

- [ ] OPD registration creates patient in database
- [ ] Patient gets assigned to doctor based on department
- [ ] Doctor can see assigned patients in dashboard
- [ ] Doctor can create prescriptions for assigned patients
- [ ] Prescription appears in patient's visit history
- [ ] Admin can manage all entities via dashboard
- [ ] Authentication works across all pages

## Troubleshooting 🔧

### Common Issues:
1. **CORS errors** - Check backend CORS configuration
2. **Authentication failures** - Verify JWT token handling
3. **Data not appearing** - Check API response structure
4. **Database connection** - Verify MongoDB connection string

### Debug Commands:
```bash
# Check server logs
cd server && npm start

# Check API endpoints
curl http://localhost:5000/api/prescriptions

# Check database data
mongo
use your_database_name
db.prescriptions.find()
```
