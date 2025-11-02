const mongoose = require("mongoose");

const MedicineSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  brand: { 
    type: String, 
    required: true 
  },
  stock: { 
    type: Number, 
    default: 0 
  },
  price: { 
    type: Number, 
    required: true, 
    min: 0 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

const Medicine = mongoose.model("Medicine", MedicineSchema);

module.exports = Medicine;