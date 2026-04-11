const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  nombre:         { type: String, required: true, trim: true },
  identificacion: { type: String, required: true, unique: true, trim: true },
  telefono:       { type: String, required: true, trim: true },
  correo:         { type: String, required: true, lowercase: true, trim: true },
  direccion:      { type: String, required: true, trim: true },
  estado:         { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Client', clientSchema);