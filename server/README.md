Phase 1

server/
├── .env
├── .gitignore
├── node_modules/
├── package-lock.json
├── package.json
├── README.md
├── src/
│   ├── app.js
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── doctorController.js
│   │   ├── medicineController.js
│   │   ├── patientController.js
│   │   └── prescriptionController.js
│   ├── middlewares/ (empty)
│   ├── models/
│   │   ├── Doctor.js
│   │   ├── Medicine.js
│   │   ├── Patient.js
│   │   ├── Prescription.js
│   │   └── VisitHistory.js
│   ├── routes/
│   │   ├── doctorRoutes.js
│   │   ├── medicineRoutes.js
│   │   ├── patientRoutes.js
│   │   └── prescriptionRoutes.js
│   ├── server.js
│   └── utils/ (empty)
└── tests/






Phase 2

server/
├── src/
│   ├── config/
│   │   └── db.js                   # MongoDB connection setup
│   │
│   ├── controllers/
│   │   ├── patient.controller.js   # Patient-related logic
│   │   ├── doctor.controller.js    # Doctor-related logic
│   │   ├── medicine.controller.js  # Medicine-related logic
│   │   ├── prescription.controller.js # Prescription-related logic
│   │   └── auth.controller.js      # Authentication logic (login, etc.)
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js      # JWT verification middleware
│   │   ├── role.middleware.js      # Role-based access control (RBAC)
│   │   └── audit.middleware.js     # Optional: Middleware for audit logging
│   │
│   ├── models/
│   │   ├── Patient.js              # Patient schema
│   │   ├── Doctor.js               # Doctor schema
│   │   ├── Medicine.js             # Medicine schema
│   │   ├── Prescription.js         # Prescription schema
│   │   ├── VisitHistory.js         # Visit history schema
│   │   └── User.js                 # User schema (for authentication)
│   │
│   ├── routes/
│   │   ├── patient.routes.js       # Patient-related routes
│   │   ├── doctor.routes.js        # Doctor-related routes
│   │   ├── medicine.routes.js      # Medicine-related routes
│   │   ├── prescription.routes.js  # Prescription-related routes
│   │   └── auth.routes.js          # Authentication routes (login, etc.)
│   │
│   ├── scripts/
│   │   └── seed.js                 # Script for seeding test data
│   │
│   ├── utils/
│   │   └── helpers.js              # Optional: Utility/helper functions
│   │
│   ├── app.js                      # Express application setup
│   └── server.js                   # Server initialization
│
├── .env                            # Environment variables (e.g., DB URI, JWT secret)
├── .gitignore                      # Ignored files for Git
├── package.json                    # Node.js dependencies and scripts
├── package-lock.json               # Lock file for dependencies
├── README.md                       # Project documentation
└── PostmanCollection.json          # Exported Postman collection for API testing