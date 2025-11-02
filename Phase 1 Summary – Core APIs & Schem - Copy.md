**Phase 1 Summary – Core APIs & Schema**

&nbsp;**1. Project Initialization & Structure**

* Initialized Node.js + Express.js backend.
* Created a clean and modular folder structure:

backend/
├── src/
│   ├── config/
│   │   └── db.js                  
│   ├── controllers/
│   │   ├── patient.controller.js
│   │   ├── doctor.controller.js
│   │   ├── medicine.controller.js
│   │   └── prescription.controller.js
│   ├── middlewares/
│   ├── models/
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   ├── Medicine.js
│   │   ├── Prescription.js
│   │   └── VisitHistory.js
│   ├── routes/
│   │   ├── patient.routes.js
│   │   ├── doctor.routes.js
│   │   ├── medicine.routes.js
│   │   └── prescription.routes.js
│   ├── utils/
│   ├── app.js                     
│   └── server.js                  
├── .env
├── .gitignore
├── package.json
└── README.md

**2. Database Configuration**

* Connected MongoDB using Mongoose through a central db.js file in the config/ directory.
* Configured .env for environment variables like database URI and port.

**3. Schema Design (Models)**

Implemented MongoDB schemas (using Mongoose) for:
* Patient
* Visit History
* Prescription
* Doctor 
* Medicine

**4. REST API Development**

Built and tested secure RESTful API endpoints:
* Register Patient: POST /api/patients/register-patient
* Search Patient by ID/Barcode: GET /api/patients/patient/:id
* Create Prescription: POST /api/prescriptions/prescription
* Get Prescription by ID: GET /api/prescriptions/prescription/:id
* CRUD APIs for Doctors:
&nbsp;	POST /api/doctors
&nbsp;	GET /api/doctors
&nbsp;	PUT /api/doctors/:id
&nbsp;	DELETE /api/doctors/:id
* CRUD APIs for Medicines:
&nbsp;	POST /api/medicines
&nbsp;	GET /api/medicines
&nbsp;	PUT /api/medicines/:id
&nbsp;	DELETE /api/medicines/:id

**Phase 1 backend is complete with:**
* Functional database schemas
* Working core APIs for patient, doctor, medicine, and prescriptions
* All endpoints tested and ready for integration