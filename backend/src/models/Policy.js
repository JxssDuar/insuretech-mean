const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
  tipoSeguro:  { type: String, required: true, enum: ['vida', 'auto', 'salud', 'hogar', 'viaje'] },
  cobertura:   { type: String, required: true, trim: true },
  prima:       { type: Number, required: true, min: 0 },
  fechaInicio: { type: Date, required: true },
  fechaFin:    { type: Date, required: true },
  cliente:     { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  estado:      { type: String, enum: ['activa', 'vencida', 'cancelada'], default: 'activa' }
}, { timestamps: true });

module.exports = mongoose.model('Policy', policySchema);