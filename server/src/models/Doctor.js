const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    trim: true 
  },
  specialization: { 
    type: String, 
    required: true 
  },
  contact: { 
    type: String, 
    required: true,
    validate: {
      validator: function (v) {
        return /^[0-9]{10}$/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    }
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

const Doctor = mongoose.model("Doctor", DoctorSchema);

module.exports = Doctor;